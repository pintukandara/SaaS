from unittest.mock import patch

from django.db import IntegrityError
from django.db.models.query import QuerySet
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from subscription.models import Organisation, OrganisationMember, Subscription, SubscriptionPlan
from users.models import CustomUser


class RegistrationSlugTests(APITestCase):
    url = reverse('register')

    def setUp(self):
        SubscriptionPlan.objects.create(name='free', display_name='Free', price=0)

    def register(self, name, number):
        return self.client.post(self.url, {
            'username': f'admin{number}',
            'email': f'admin{number}@example.com',
            'password': 'StrongPass123',
            'password2': 'StrongPass123',
            'organisation_name': name,
        })

    def test_colliding_names_create_complete_accounts_with_unique_slugs(self):
        for number, name in enumerate(('Review Team', 'Review-Team', 'Review Team!'), 1):
            response = self.register(name, number)
            self.assertEqual(response.status_code, status.HTTP_201_CREATED, response.data)
            user = CustomUser.objects.get(username=f'admin{number}')
            org = user.current_organisation
            expected = 'review-team' if number == 1 else f'review-team-{number}'
            self.assertEqual(org.slug, expected)
            self.assertTrue(OrganisationMember.objects.filter(organisation=org, user=user).exists())
            self.assertTrue(Subscription.objects.filter(organisation=org, status='active').exists())

    def test_non_ascii_and_punctuation_only_names_get_nonempty_unique_slugs(self):
        for number, name in enumerate(('团队', '!!!'), 1):
            response = self.register(name, number)
            self.assertEqual(response.status_code, status.HTTP_201_CREATED, response.data)
            org = CustomUser.objects.get(username=f'admin{number}').current_organisation
            self.assertEqual(org.slug, 'organisation' if number == 1 else 'organisation-2')

    def test_long_names_reserve_space_for_numeric_suffix(self):
        for number, name in enumerate(('A' * 255, 'A' * 254 + '!'), 1):
            response = self.register(name, number)
            self.assertEqual(response.status_code, status.HTTP_201_CREATED, response.data)
            slug = CustomUser.objects.get(username=f'admin{number}').current_organisation.slug
            self.assertEqual(slug, 'a' * 50 if number == 1 else 'a' * 48 + '-2')

    def test_suffix_can_grow_to_multiple_digits(self):
        for number in range(1, 11):
            response = self.register('A' * 245 + f'{number:010d}', number)
            self.assertEqual(response.status_code, status.HTTP_201_CREATED, response.data)
        slug = CustomUser.objects.get(username='admin10').current_organisation.slug
        self.assertEqual(slug, 'a' * 47 + '-10')

    def test_name_longer_than_database_limit_is_rejected_before_user_creation(self):
        response = self.register('A' * 256, 1)
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('organisation_name', response.data)
        self.assertFalse(CustomUser.objects.filter(username='admin1').exists())

    def test_duplicate_name_remains_a_validation_error(self):
        self.assertEqual(self.register('Review Team', 1).status_code, status.HTTP_201_CREATED)
        response = self.register('Review Team', 2)
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertFalse(CustomUser.objects.filter(username='admin2').exists())

    def test_collision_after_availability_check_is_retried(self):
        self.assertEqual(self.register('Review Team', 1).status_code, status.HTTP_201_CREATED)
        original_exists = QuerySet.exists
        hidden_collision = False

        def hide_first_slug_check(queryset):
            nonlocal hidden_collision
            slug_field = Organisation._meta.get_field('slug')
            if (queryset.model is Organisation and not hidden_collision
                    and any(getattr(getattr(child, 'lhs', None), 'target', None) is slug_field
                            for child in queryset.query.where.children)):
                hidden_collision = True
                return False
            return original_exists(queryset)

        # A stale availability result forces a real database unique-constraint failure.
        with patch.object(QuerySet, 'exists', hide_first_slug_check):
            response = self.register('Review-Team', 2)
        self.assertTrue(hidden_collision)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED, response.data)
        self.assertEqual(CustomUser.objects.get(username='admin2').current_organisation.slug,
                         'review-team-2')

    def test_unrelated_database_failure_rolls_back_registration(self):
        with patch.object(Organisation, '_save_table', side_effect=IntegrityError('unrelated failure')):
            with self.assertRaises(IntegrityError):
                self.register('Review Team', 1)
        self.assertFalse(CustomUser.objects.filter(username='admin1').exists())
        self.assertFalse(Organisation.objects.exists())
        self.assertFalse(OrganisationMember.objects.exists())

    def test_late_membership_failure_rolls_back_user_and_organisation(self):
        with patch('users.serializers.OrganisationMember.objects.create',
                   side_effect=IntegrityError('membership failure')):
            with self.assertRaises(IntegrityError):
                self.register('Review Team', 1)
        self.assertFalse(CustomUser.objects.filter(username='admin1').exists())
        self.assertFalse(Organisation.objects.exists())

    def test_direct_organisation_creation_uses_same_collision_handling(self):
        owner = CustomUser.objects.create_user(username='owner', password='StrongPass123')
        first = Organisation.objects.create(name='Review Team', owner=owner, email='owner@example.com')
        second = Organisation.objects.create(name='Review-Team', owner=owner, email='owner@example.com')
        self.assertEqual(first.slug, 'review-team')
        self.assertEqual(second.slug, 'review-team-2')
        second.name = 'Renamed Team'
        second.save()
        second.refresh_from_db()
        self.assertEqual(second.slug, 'review-team-2')

    def test_explicit_slug_is_preserved(self):
        owner = CustomUser.objects.create_user(username='owner', password='StrongPass123')
        org = Organisation.objects.create(name='Review Team', slug='custom-slug',
                                          owner=owner, email='owner@example.com')
        self.assertEqual(org.slug, 'custom-slug')
