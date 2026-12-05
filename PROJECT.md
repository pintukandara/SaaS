# Project context and working agreement

Last reviewed: 2026-12-05. Current runtime checks, limitations, and pending fixes are recorded under Current progress and in Learnings.md.

## What we are building

An employee task management and collaboration SaaS application. Existing code covers organisations, departments, teams, projects, tasks, user roles, invitations, subscriptions, billing, and usage tracking.

The frontend displays **Prodly**. The backend identifies itself as **TaskFlow**. The final project name is awaiting the user's answer.

We are building and learning together. The current task is checking organisation slugs and pushing the current changes to the `development` branch. Other confirmed login review findings remain pending.

## How we work together

These are the user's instructions for this project:

1. Act as a tutor. Before implementing each new task, ask the user to attempt a small, clearly defined part first. Wait for their attempt or an explicit request for help.
2. Explain the exercise's purpose and expected behavior without immediately supplying the finished solution. Ask for their code, reasoning, or the point where they got stuck.
3. Review the attempt, explain what works, and give focused hints. When implementation help is requested, build together in small steps and explain every change.
4. Explain the logic, intuition, and key concepts behind everything we build, connected to the actual code and behavior.
5. Update `Learnings.md` after each exercise or meaningful change with the attempt, reasoning, concepts, problems, resolution, verification, and open questions. Do not mark a concept as understood without evidence from the user.
6. Update this file when scope, architecture, stack, or decisions change. Keep `README.md` current with the project description and relevant setup information.
7. Do not invent requirements, design preferences, past decisions, errors, or reasons for the user's difficulties. Inspect available evidence first. If something remains unclear or unknown, ask the user before making a dependent decision or implementing it.
8. Record unanswered questions as pending. Silence is not a decision.

Creating these documentation files was explicitly requested. This setup step does not authorize independently completing the login page.

## Current architecture

The frontend and backend are separate applications in one repository.

```text
Browser
  -> React pages and components (Frontend/src)
  -> shared Axios client (Frontend/src/api/axios.js)
  -> Django REST API (Backend/employee_tasks_saas)
  -> Django models and configured database

Django background tasks -> Celery -> configured broker (Redis by default)
```

- **Frontend:** `src/main.jsx` mounts `App.jsx`. React Router defines public and protected routes. `UserProvider` and `UsageProvider` supply shared state.
- **API:** Root Django URLs mount authentication at `/api/auth/`, resource routes at `/api/`, and subscriptions at `/api/subscription/`. API schema and documentation routes exist.
- **Backend modules:** Django apps divide responsibilities into `users`, `teams`, `projects`, `tasks`, `subscription`, and `notifications`.
- **Organisation context:** Users have a `current_organisation`. The code includes organisation relationships, queryset filters, memberships, and permission checks. Middleware attaches organisation context for authenticated Django requests. Tenant isolation has not been audited in this step.
- **Database:** Settings parse a supplied valid `DATABASE_URL`, otherwise use `DB_*` settings with MySQL defaults. The active database has not been checked.
- **Background jobs:** Celery configuration and task modules exist. Redis is the default broker and result backend. Running services have not been checked.
- **Containers:** Docker Compose defines MySQL and backend services. It does not define frontend, Redis, or Celery worker services.

## Tech stack found in the repository

Versions below describe dependency declarations, not a verified installed environment.

| Area | Technology | Source |
| --- | --- | --- |
| Frontend | JavaScript/JSX, React `^19.2.0` | `Frontend/package.json`, `Frontend/src/` |
| Build | Vite `^7.2.4` | Frontend package and Vite config |
| Styling | Tailwind CSS `^4.3.2`, Vite integration | Frontend package and Vite config |
| Routing | React Router DOM `^7.13.0` | Frontend package, `src/App.jsx` |
| HTTP | Axios `^1.13.4` | Frontend package, `src/api/axios.js` |
| Icons and charts | Lucide React, Recharts | Frontend package |
| Backend | Python, Django `6.0.2`, Django REST Framework `3.14.0` | Backend requirements |
| Authentication | Simple JWT `5.5.1` | Backend requirements, settings, `users/urls.py` |
| Database | MySQL default; configurable connection | Backend settings, Compose |
| Background work | Celery `5.6.2`, Redis configuration | Backend requirements and settings |
| Integrations | Razorpay, optional Cloudinary storage, drf-spectacular | Backend requirements and settings |
| Development and serving | ESLint, Docker Compose, Gunicorn, WhiteNoise | Frontend package, Dockerfile, backend settings |

Backend requirements are in `Backend/employee_tasks_saas/requirements.txt`. The Dockerfile selects Python 3.14; the local Python version is unverified. Configuration does not establish that external services are connected.

## Repository map

```text
Frontend/src/
  api/                  Shared Axios client
  components/           UI components grouped by feature
  context/              User and usage state
  pages/                Login, registration, dashboards, resource pages
  utils/                Authentication helpers
  App.jsx               Routes and providers
Backend/employee_tasks_saas/
  employee_tasks_saas/   Settings, root URLs, Celery, WSGI and ASGI
  users/                Users, registration, profile, invitations
  teams/                Departments, teams, membership
  projects/             Projects and project membership
  tasks/                Tasks, comments, attachments
  subscription/         Organisations, plans, usage, billing code
  notifications/        Notification app files
  manage.py
  requirements.txt
PROJECT.md              Project context, decisions, tutoring agreement
Learnings.md             Learning journal
README.md               Project description and entry point
```

## Login baseline

Sources: `Frontend/src/pages/Login.jsx`, `Frontend/src/api/axios.js`, `Frontend/src/utils/auth.js`, and backend `users/urls.py`.

- `Login.jsx` contains username/password state, a change handler, and a submit handler with loading and error state.
- Login renders state-bound credential inputs, a submit button with loading feedback, and a top-right Back to home link. The completed left preview is in `components/LoginPreview.jsx`, hidden below 1024px. Right-panel error display, password toggle, and Create account link remain pending.
- The submit handler posts to `/auth/login/` through Axios. The default API base is `http://127.0.0.1:8000/api`, overridden by `VITE_API_URL`.
- The backend maps `/api/auth/login/` to Simple JWT's `TokenObtainPairView`.
- On a successful response, the handler stores access and refresh tokens, awaits profile loading into user context, and navigates to `/dashboard` only on success. Axios contains token attachment and refresh handling. The submit handler clears credential state in finally after each attempt.
- The frontend route helper checks token presence; the backend performs API authentication.
- The user reports successful login after adding profile loading and guarded navigation. Production build and responsive browser rendering have been checked; the tutor has not submitted credentials during visual verification.

## Pending questions and decisions

| Question | Status |
| --- | --- |
| Should the project be called Prodly, TaskFlow, or remain unnamed for now? | Asked; awaiting answer |
| What did the user try on the login page, and where did they get stuck? | Identified the two-column layout and alignment as the difficulty; worked through flex layout, state binding, async profile loading, and UI exercises together. |
| What login design and behavior have we agreed on? | Earlier discussion and saved mockup recovered on 2026-12-05: 55% preview / 45% form on desktop, centered form about 380–400px wide, pale grey left panel and white right panel, purple sign-in button; mobile shows logo and form with the preview hidden. User agreed to continue from this reference. |
| What environment and services are running? | Frontend on localhost:5173 and API on 127.0.0.1:8000 responded during review. Existing myenv has Django 6.0.2. Isolated tests used in-memory SQLite; live database and background services were not audited. |

## Known setup discrepancy

The root Dockerfile copies `requirements.txt` from the repository root, but that file currently exists under `Backend/employee_tasks_saas/`. Docker has not been run or repaired in this task. Confirm the intended setup with the user before addressing it as a separate exercise.

## Resume note — 2026-12-03

The user asked to save progress and continue tomorrow (2026-12-04). Documentation setup is complete; login implementation is paused at the user's request. On return, read this file and `Learnings.md`, check the current login source for any new user edits, and ask where they got stuck. Then offer one small exercise for them to attempt first. Project naming and login design questions remain pending. No login code was changed during documentation setup or this save step.

## Current progress — 2026-12-05

Active work: user requested a slug check followed by pushing current changes to `development`. Reproduced the remaining slug-collision HTTP 500, then moved automatic slug allocation into Organisation.save so registration and direct organisation creation share the fix. Generated slugs use numeric suffixes, fit the field's 50-character limit, and fall back to `organisation` for names with no ASCII slug characters. Each insert attempt has a savepoint; a database slug collision is retried after rollback, while unrelated integrity errors propagate. Registration retains the user's atomic decorator and now validates the organisation name's 255-character limit before creating a user. Existing explicit slugs and slugs on rename are preserved. No schema migration is required.

Verification: 62 relevant backend tests pass in isolated in-memory SQLite, including 11 new regression tests. A broader run of 73 tests (before adding the eleventh regression) had four subscription-view failures; all four reproduce against the original HEAD exported into `/tmp`. The migration dry-run also flags an existing Subscription.end_date change on both current code and original HEAD; no migration was generated. Frontend production build passes. Focused frontend lint still reports the existing two errors and one warning in Login/UserContext; these and the other frontend review findings remain pending. The ESLint launcher lacks executable permission locally, so lint was invoked through Node. True parallel database contention was not exercised; the race regression simulates stale availability and triggers an actual unique-constraint failure. No live database was used. GitHub has `main` at the local HEAD and no existing `development` branch; the requested push will create it. Push outcome is reported in the final chat response.

Previous review: browser review at 1440/768/390px had 21 passing grouped cases and 5 failures covering invisible login errors, null-token refresh after invalid credentials, blank login submission, and a missing Create account link. The original registration regression produced HTTP 500 and a partial user before the user's atomic decorator was added. Live read/invalid-request probes passed; no live accounts were created. See Learnings.md for earlier evidence and artifacts. The current development push does not establish that the remaining login flow is finished. Continue learner-first work for subsequent exercises.

Completed UI context: left preview is in `Frontend/src/components/LoginPreview.jsx`, with three columns, four sample cards, and derived counts. It hides below 1024px. Login has its top-right Back to home link, state-bound fields, awaited profile loading, conditional navigation, loading button feedback, and credential reset after every attempt. Retain the user's 20px subtitle and 16px labels. Error display, password visibility, and Create account navigation remain incomplete. Earlier progress is recorded below.

Login tutoring resumed. The user identified the two-column layout as their difficulty and completed the desktop frame exercise: outer `flex min-h-screen`, left `w-[55%]`, right `w-[45%]`. The right panel now has `flex items-center justify-center px-8`, containing a welcome heading and subtitle in a `w-full max-w-[400px] text-left` wrapper. The user corrected comma-separated class names after feedback and correctly identified that `justify-center` works vertically with `flex-col`. Source reviewed; browser appearance remains unchecked. The left panel uses `bg-gray-200`, and the right uses `bg-white`. The next exercise is a form containing a labeled username input, before state binding or submission. Continue asking the user to attempt each small step first.

The labeled username input has since been added and reviewed in source: its `htmlFor` and `id` match, and it has full width, a border, and padding. Its state connection is now present and correct in source: `name='username'`, `value={formData.username}`, and `onChange={handleChange}`. The user correctly identified `onChange` as the attribute connecting typing to the handler. The current exercise is adapting this pattern to a labeled password input using the same handler. Browser behavior and submission wiring remain unchecked.

Both credential inputs are now present with correct state values, names, and shared handler. Label associations, full input widths, field wrappers, and spacing utilities have been corrected and reviewed in source. The current exercise is replacing the form's empty `action` with `onSubmit={handleSubmit}` and adding a styled Sign in button with `type="submit"`. Loading and error feedback should follow. Source reviewed only; runtime behavior remains unchecked.

Submission wiring and the Sign in button have since been reviewed in source. The user reports successful login followed by `/api/tasks/my_tasks/` returning 403. Current learning focus is tracing that request and reading its Network Response `detail`. The view requires authentication, task permission, and an active organisation subscription; missing organisation or active subscription are leading candidates pending response evidence. No backend fix has been made. Login feedback, remaining layout details, and mobile layout remain unfinished.

The user clarified that admin login initially shows the wrong dashboard and refresh corrects it. Source shows Login stores tokens but never updates UserContext; the provider's token check runs on mount only; Dashboard defaults an unknown role to EmployeeDashboard. Refresh mounts the provider again and loads `/auth/me/`. Current teaching focus is this user-state initialization bug; no fix implemented. The original 403 reason is still unconfirmed without its response detail. Explain and ask for a small user attempt before changing application code.

The user chose explicitly loading the profile after successful login rather than adding token state to trigger an effect. Current source still needs `fetchUser` exposed in the context value and used by Login. Before navigation is wired to its completion, make profile-loading failure observable to the caller. The user's `refreshUser` edit now returns the `fetchUser()` promise; this wrapper is optional and should only be removed after checking callers.

`fetchUser` is exposed in context and obtained by Login. Its success path returns true; its failure path clears tokens and user state, navigates to login, and returns false. Login now awaits it after storing tokens and navigates to dashboard only on true, setting a profile-loading error on false. These user edits were reviewed in source, and `npm run build` passed. Next: user verifies a fresh admin login without refreshing. Original 403 permission details remain unknown. Visible error/loading feedback, unknown-role dashboard handling, remaining design details, and mobile layout remain unfinished.
