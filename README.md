# Employee Task Management and Collaboration SaaS

A web application for organisations to manage departments, teams, projects, and employee tasks. The repository contains a React frontend and a Django REST API, with code for user roles, invitations, task comments and attachments, subscription plans, billing, and usage tracking.

The frontend currently uses **Prodly**, while the backend uses **TaskFlow**. The final project name is awaiting confirmation.

We are using this project to learn by building together. Our current focus is the login page, whose UI is unfinished. The tutor asks the learner to attempt each small task first, then reviews it and explains the reasoning behind changes.

## Project and learning notes

- [PROJECT.md](PROJECT.md): What we are building, architecture, stack, tutoring agreement, and pending decisions. Read this before continuing work.
- [Learnings.md](Learnings.md): Exercises, attempts, intuition, implementation logic, key concepts, problems, and verification.

## Current codebase

| Area | Existing code |
| --- | --- |
| Users | Registration, JWT login endpoints, profile, admin/manager/employee roles |
| Organisation structure | Organisations, departments, teams, and memberships |
| Work management | Projects, tasks, assignments, status, priority, comments, and attachments |
| Subscriptions | Plans, invitations, usage tracking, and Razorpay integration code |
| Frontend | Landing page, unfinished login UI, registration, dashboards, resource and subscription pages |
| Background work | Celery configuration and task modules, Redis connection settings |

This describes code that exists. It does not establish that every feature is complete, configured, or tested.

## Stack and structure

The frontend uses JavaScript/JSX, React 19, Vite 7, Tailwind CSS 4, React Router, Axios, Lucide React, and Recharts. The backend declares Django 6.0.2, Django REST Framework, Simple JWT, Celery, and database drivers. MySQL is the default database configuration; `DATABASE_URL` can override it.

```text
Frontend/                       React application and package.json
Backend/employee_tasks_saas/     Django project, apps, manage.py, requirements.txt
Dockerfile                      Backend container definition
docker-compose.yml              MySQL and backend services
PROJECT.md                      Project context and working agreement
Learnings.md                    Learning journal
```

The browser calls Django through the shared client in `Frontend/src/api/axios.js`. Django routes requests to feature apps and uses models to access the configured database. See [PROJECT.md](PROJECT.md) for architecture details and sources.

## Local development entry points

These commands are entry points from the current repository, not a verified environment setup. Database access, required environment values, and external services must be configured before running the backend. Do not put real credentials in these documents.

### Frontend

From the repository root:

```bash
cd Frontend
npm install
npm run dev
```

The default Vite development address is `http://localhost:5173`. The API client defaults to `http://127.0.0.1:8000/api`; set `VITE_API_URL` to override it.

Other declared scripts are `npm run build`, `npm run lint`, and `npm run preview`.

### Backend

From the repository root, after selecting a suitable Python environment:

```bash
cd Backend/employee_tasks_saas
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

The activation command above is for bash. Backend settings require `SECRET_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET` without defaults. Database settings use `DATABASE_URL` or `DB_*` variables. Review `Backend/employee_tasks_saas/employee_tasks_saas/settings.py` and confirm the intended local configuration before proceeding.

Once configured and connected to the database:

```bash
python manage.py migrate
python manage.py runserver
```

The default Django development address is `http://127.0.0.1:8000`. Configured routes include `/admin/`, `/api/auth/login/`, `/api/auth/me/`, `/api/schema/`, and `/api/docs/`.

Registration creates the user, organisation, membership, and optional free subscription in one transaction. Automatically generated organisation slugs are unique, use numeric suffixes on collision, and fit the 50-character slug field. Names that produce an empty ASCII slug use `organisation` as the base. Organisation names are limited to 255 characters.

With the required backend environment configured, run the slug regressions from `Backend/employee_tasks_saas` against an isolated SQLite database:

```bash
DATABASE_URL=sqlite:///:memory: DB_SSL_MODE= python manage.py test users.tests.test_registration_slugs
```

The slug tests pass, and the frontend production build passes. Known login feedback/refresh issues and frontend lint errors remain; the development branch is work in progress.

### Docker status

Docker Compose defines MySQL with host port `3307` and the backend with host port `8000`. The root Dockerfile expects a root `requirements.txt`, but the file is under `Backend/employee_tasks_saas/`. This mismatch needs resolution before presenting Docker startup as a working setup. Compose does not define frontend, Redis, or Celery worker services.

No dependencies were installed and no services or tests were run during this documentation setup. Pending environment and project decisions are tracked in [PROJECT.md](PROJECT.md).
