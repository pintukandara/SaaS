# Learning journal

This file records our actual work and explanations. [PROJECT.md](PROJECT.md) holds architecture, scope, and the working agreement; [README.md](README.md) introduces the application. Use this filename consistently for learning notes.

## Our learning process

1. The tutor introduces one small exercise, its purpose, and its expected result.
2. The user attempts it first and shares code, reasoning, or where they got stuck.
3. We review the attempt, use hints, and work through the solution when help is requested.
4. We explain the logic and intuition behind each change and check its behavior.
5. We record the evidence here. Reading an explanation alone does not establish understanding.

## 2026-12-02 — Set up project context and our learning workflow

### Task and user attempt

The user reported trying to build the login page and being unable to complete it. They requested a tutoring workflow and documentation before continuing. The exact difficulty and details of their attempt are pending their answer.

For this setup step, the user explicitly requested the documentation. No login exercise has been assigned or completed during this step.

### What we did

- Inspected the README, dependency declarations, routing, login component, authentication helpers, backend settings, URLs, and model structure.
- Created `PROJECT.md` with project context, architecture, stack, login baseline, unknowns, and the user's tutoring instructions.
- Created this journal and updated the README with a source-based description and links to the notes.
- Asked about the project name and the user's login-page difficulty.

### Intuition and logic

We need a shared starting point before changing code. Project notes explain what exists and what we have agreed to build. Learning notes explain why we made changes, what the user tried, and how we resolved problems. Keeping these purposes separate makes both kinds of information easier to find later.

Inspecting the source matters because descriptions can become outdated. The frontend and backend currently use different names. That discrepancy tells us to ask the user; it does not tell us which name they want.

### Key concepts introduced

| Concept | Meaning in this project |
| --- | --- |
| Frontend | React code that renders pages and handles browser interactions. |
| Backend | Django code that handles API requests, authentication, permissions, and stored data. |
| API | The HTTP interface the frontend uses to communicate with the backend. |
| Component | A React function describing part of the interface; `Login` is an example. |
| State | Data React keeps between renders. Login already declares credentials, loading, and error state. |
| Event handler | A function connected to an interaction such as typing or submitting. Declaring it alone does not connect it to the UI. |
| Dependency declaration | A package and version requested by the project; not proof it is installed or working. |
| Fact versus decision | Inspected code can establish a fact. An unresolved product decision needs the user's answer. |

These concepts have been introduced; the user's understanding has not yet been checked.

### Problems and open questions

| Observation | Evidence | Resolution or status |
| --- | --- | --- |
| The user could not finish the login page. | User's report. | Asked what they tried and where they got stuck. Cause unknown. |
| Login logic exists but the form UI is unfinished. | `Frontend/src/pages/Login.jsx` has handlers but no rendered inputs or submit button. | Recorded as the baseline; implementation awaits our next learning step. |
| Product names differ. | Frontend `Brand.jsx` says Prodly; backend settings and root response say TaskFlow. | Asked the user; pending decision. |
| Docker instructions have a file-path discrepancy. | Root Dockerfile expects a root requirements file; the file is under the backend directory. | Documented; setup unchanged. |

The missing login inputs are a code observation, not a diagnosis of why the user got stuck.

### Verification and outcome

Documentation was checked against the inspected repository files and reviewed for pending decisions and relative links. No application tests, login requests, database checks, or Docker builds were run for this documentation-only task. Runtime behavior remains unverified.

The next login exercise awaits the user's explanation of their difficulty. We will ask them to attempt a small part before implementing it.

## 2026-12-03 — Save progress for tomorrow

The user asked to save progress and continue tomorrow (2026-12-04). Project documentation and the tutoring agreement are saved. No new exercise or implementation was performed. Next session starts with the user's login-page difficulty, followed by a small task for them to attempt first.

## 2026-12-05 — Login page desktop frame

- **Goal and exercise:** Build the outer two-panel frame before arranging its contents: full viewport minimum height, 55% left panel, and 45% right panel.
- **User attempt:** The user added `min-h-screen` to the outer flex container, replaced the left panel's maximum width with `w-[55%]`, and added `w-[45%]` to the right panel. They used `bg-gray-200` on the left and `bg-white` on the right.
- **Review and intuition:** The requested layout classes are present. Flex arranges the panels horizontally by default; percentage widths request their shares of the parent; `min-h-screen` sets a minimum height while allowing taller content. The left background is slightly darker than the suggested `bg-gray-100`; this does not prevent the layout exercise.
- **Reference recovered:** Read the earlier layout discussion and viewed its saved PNG mockup. It specifies a 55% preview panel and 45% form panel on desktop, a centered form about 380–400px wide, and logo plus form on mobile with the preview hidden.
- **Verification:** Inspected `Frontend/src/pages/Login.jsx`. No browser rendering or runtime checks performed. Narrow-screen behavior and content overflow remain unchecked.
- **Understanding check:** The user's edit demonstrates applying the layout classes; their explanation of flex alignment is still pending.
- **Next exercise:** Replace the right-panel placeholder with a centered, width-limited block containing “Welcome back” and “Sign in to your workspace.” Leave the inputs for the next step.

## 2026-12-05 — Centering the welcome block

- **Exercise and user attempt:** The user replaced the right placeholder with a `max-w-[400px]` wrapper containing a heading and subtitle. They reported trying `align-center`, `items-center`, and justify properties without getting the desired alignment.
- **Observed source:** At review time, the right panel had `bg-white w-[45%]`; it did not have `flex` or alignment utilities. The reported earlier combinations are not present, so their exact behavior cannot be diagnosed from this source.
- **Explanation and help:** Explain that an outer flex container arranges its direct children only. The right panel must itself become a flex container to position its inner welcome block. In default row direction, `justify-center` centers along the horizontal main axis and `items-center` along the vertical cross axis. `align-center` is not a standard Tailwind utility. Text alignment is independent of positioning the block.
- **Suggested code for the user to apply:** Right panel `bg-white w-[45%] flex items-center justify-center px-8`; inner wrapper `w-full max-w-[400px] text-left`. The width fills the available padded space up to 400px. The outer frame's default stretch alignment gives the right panel its height, with `min-h-screen` on the frame.
- **Verification and understanding:** Source inspected only; no login code changed by the tutor and no browser check performed. When asked which axis `justify-center` controls with `flex-col`, the user correctly answered “vertically.” This checks that specific axis relationship; applying the suggested centering edit and checking its browser appearance remain pending.
- **Follow-up attempt:** The user added `flex items-center,justify-center px-8` to the right panel and `text-left` to the inner wrapper. The comma joins the alignment utilities into one unrecognized class. Explain that HTML class names are separated by whitespace; ask them to change it to `items-center justify-center`. The wrapper still has only `max-w-[400px]`, so suggest adding `w-full` for the intended form width. Source checked; correction and browser appearance remain pending.
- **Correction reviewed:** On the next attempt, source shows `flex items-center justify-center px-8` on the right panel and `w-full max-w-[400px] text-left` on the inner wrapper. Both requested corrections are present. Browser appearance has not been independently checked.
- **Next exercise offered:** Add a form below the subtitle containing only a visible Username label and a text input. Associate the label with the input using matching `htmlFor` and `id`, and give the input full width, a border, and internal padding. State binding, password, and submission remain for later steps.

## 2026-12-05 — Username field structure

- **Exercise and attempt:** The user added a form below the welcome subtitle with a visible Username label and a text input. The label has `htmlFor='username'`; the input has `id='username'`, full width, a border, padding, and a placeholder.
- **Review:** The label association and requested structure are correct in source. The placeholder says “Please Enter your name”; suggest “Enter your username” to match the authentication field. No browser check performed.
- **Concept introduced:** `id` associates the input with its label; `name` is the key read by the existing `handleChange`; `value` and `onChange` connect an input to React state. Currently the username input is not connected to `formData`.
- **Next exercise:** Have the user add `name="username"`, bind `value` to the username property of `formData`, and connect `onChange` to the existing `handleChange` function. Explain the sequence: typing triggers the handler, which updates state, and React renders the updated value. User application and understanding remain pending.
- **Verification:** Source inspected only. No login code changed by the tutor; no login request or runtime checks performed.

## 2026-12-05 — Explaining input state binding

- **User feedback:** The user said they did not understand the username state-binding exercise and requested help. Applying the attributes and understanding the flow are still pending.
- **Explanation provided:** The browser can display typed text without updating React state. The existing request submits `formData`, so the input needs to update that state. Show the username input with `name="username"`, `value={formData.username}`, and `onChange={handleChange}`; explain each attribute using the existing handler's `e.target.name` and `e.target.value`.
- **Concrete example:** Typing `sam` produces the name `username` and current value `sam`; the handler updates the username key while preserving the other fields with the object spread. React renders the updated username through the value prop. Explain that `onChange={handleChange}` passes the function for React to call when typing occurs.
- **Understanding check:** When asked which attribute connects typing to `handleChange`, the user correctly answered `onChange`. This confirms that specific connection; their application of the three input attributes and understanding of the full state-update flow remain pending.
- **Verification:** Explanation and code example only; no application code edited or runtime checks performed.

## 2026-12-05 — Username binding reviewed; password exercise

- **User attempt and review:** The username input now has `name='username'`, `value={formData.username}`, and `onChange={handleChange}`. All three match the existing state and handler. The placeholder now refers to username. Source reviewed; typing and state updates have not been independently checked in a browser.
- **Reasoning:** The handler reads the input's name and updates the corresponding state key. This lets both credential fields share the same handler.
- **Next exercise:** Ask the user to add a Password label and input below Username inside the same form. Adapt the username pattern with a matching password `htmlFor`/`id`, `type="password"`, `name="password"`, a value bound to `formData.password`, and the same `handleChange`. Add space between field groups. Explain that password type hides the displayed characters while the name chooses the state field. No application code changed by the tutor.
- **Understanding and verification:** The user has applied username binding correctly in source. Applying the same idea to the password field is the next understanding check. Login submission and runtime verification remain pending.

## 2026-12-05 — Password attempt reviewed

- **User attempt:** Added a Password label and input inside the same form. The input uses `type="password"`, `name='password'`, `value={formData.password}`, and `onChange={handleChange}`. The user has correctly adapted the shared handler pattern in source.
- **Issues observed:** The label uses `htmlFor="Password"` while the input uses `id='password'`; these are case-sensitive and do not match. The password input lacks the username input's `w-full`. Neither field group has its own wrapper or explicit spacing.
- **Focused exercise:** Correct the label to `htmlFor="password"`, add `w-full` to the password input, and wrap each label/input pair in a separate div. Add `space-y-5` to the form to space the groups and `block mb-2` to each label to position it above its input with a gap. Explain that `space-y-5` spaces direct children, which should be the field groups.
- **Verification:** Source inspection only; label focus, visual spacing, typing, and login submission have not been checked in a browser. No application code changed by the tutor. Review these refinements before moving to the submit button.

## 2026-12-05 — Field refinements reviewed; submit exercise

- **User attempt and review:** Both field groups now have separate div wrappers; the form has `space-y-5`; both labels have `block mb-2`; the password label's `htmlFor="password"` matches its input ID; both inputs have `w-full`. The requested corrections are present in source. Browser focus behavior and appearance have not been independently checked.
- **Next exercise:** Replace the form's empty `action` attribute with `onSubmit={handleSubmit}` and add a Sign in button inside the form after the password group, using `type="submit"`. Ask the user to style it full width with a purple background, white text, and vertical padding.
- **Reasoning:** A submit button triggers the form's submit event. Connecting the handler to the form supports both button clicks and Enter from an input. The existing `e.preventDefault()` stops the browser's default form navigation, allowing the existing Axios request to handle submission.
- **Verification and remaining work:** Source inspection only; no application code changed by the tutor, requests sent, or runtime checks performed. Loading and error feedback should follow submission wiring before treating the login flow as complete.

## 2026-12-05 — Login submission and first dashboard debugging exercise

- **User attempt and runtime report:** The form now has `onSubmit={handleSubmit}` and a styled Sign in button with `type='submit'`, verified in source. The user reports successfully logging in, followed by two `403 Forbidden` responses for `/api/tasks/my_tasks/`, Axios error logs, and an `installHook.js.map` source-map warning. This log shows one failed endpoint requested twice; other failures have not been provided.
- **Request trace:** `EmployeeDashboard.jsx:26` calls the shared Axios client; `api/axios.js:12` attaches the stored bearer token. `tasks/views.py:16` applies `IsAuthenticated`, `TaskPermission`, and `HasActiveSubscription` before the `my_tasks` action at line 115.
- **Evidence and hypothesis:** `TaskPermission.has_permission` allows authenticated GET requests. `HasActiveSubscription` rejects users without `current_organisation` or without an active subscription on that organisation. Its messages distinguish these conditions. The organisation's `active_subscription` property filters for `status='active'` and an unexpired end date. These checks are leading candidates, not a confirmed diagnosis; no response body or database state has been inspected.
- **Concepts explained:** Authentication establishes identity; authorization decides whether that identity can access a resource. Axios reports the backend's unsuccessful response. The dashboard catch log is where the error is reported, not necessarily where it originates. Vite connection messages are normal development status. Root Strict Mode in `main.jsx` reruns effects during development and likely explains the duplicate initial request; it does not cause a permission rejection. The source-map warning concerns developer source mapping and is separate from the HTTP rejection.
- **Next small exercise:** Open browser Developer Tools → Network, select the failed `my_tasks` request, inspect its Response, and share the `detail` text. Match it to the backend permission message before changing any logic.
- **Verification and remaining work:** Read local request, permission, model, settings, and submission code; consulted React Strict Mode and MDN HTTP 403 documentation. No application code changed, database accessed, or requests reproduced by the tutor. Loading/error UI and the rest of the login layout remain unfinished.

## 2026-12-05 — Why admin login initially shows the employee dashboard

- **New evidence:** The user says they used admin credentials and refreshing shows the correct dashboard. They requested an explanation before changes.
- **Source trace:** `UserContext.jsx` starts with `user=null`, checks for a stored token in its mount effect (`[]`), and sets loading false when none exists. The provider wraps all routes and remains mounted during navigation. `Login.jsx` stores tokens then navigates without fetching the profile or updating user context. `Dashboard.jsx` defaults to EmployeeDashboard when `user?.role` is undefined. On a browser refresh the provider mounts again, sees the saved token, fetches `/auth/me/`, and sets the actual user, enabling admin dashboard selection.
- **Diagnosis and limits:** The source establishes a missing user-context update after login and an unsafe employee fallback for an unknown role. This explains the wrong dashboard until refresh. It does not identify the backend condition causing the original task endpoint's 403; its Response detail is still needed. An admin role does not bypass the task view's active-subscription requirement.
- **Concepts explained:** Persisted tokens and React user state are distinct. Saving localStorage does not call the user-state setter or rerun a mount-only effect; client-side route navigation does not remount this provider. A browser refresh rebuilds the app from persisted storage.
- **Correct flow discussed:** Store tokens, load the current user's profile into context, and show the appropriate dashboard once identity is ready. A missing user should not be treated as an employee. This is an explanation, not an implemented fix; note that existing `refreshUser` does not return `fetchUser`'s promise and `fetchUser` catches errors, so simply awaiting `refreshUser` would not guarantee readiness or successful authentication.
- **Next understanding exercise:** Ask the user to find the function in UserContext that requests `/auth/me/` and calls `setUser`.
- **User answer:** The user correctly identified `fetchUser`. This confirms they located the profile-loading function; coordinating asynchronous login and profile loading remains to be practiced.
- **Next small implementation exercise:** Modify the context's exposed `refreshUser` wrapper so it returns the result of calling `fetchUser`. Explain that `fetchUser` is asynchronous and returns a promise, which lets a caller wait for completion. Review failure propagation before calling this wrapper from Login; returning the promise alone is not the complete fix.
- **Clarification requested:** The user did not understand the promise-return explanation and requested easier language. Explain using the observed order: tokens are saved, dashboard opens, profile is still missing. The desired order waits for the profile before showing the dashboard. Show `return fetchUser();` inside `refreshUser` and explain that it passes back a promise (a way to wait for the request), not the user profile itself. An eventual `await refreshUser()` can wait for completion only when this promise is returned. No code edits or evidence of understanding yet; failure handling still needs review before wiring Login.
- **Verification:** Inspected provider placement, login handler, dashboard role switch, Axios, and admin-dashboard requests. No application changes, browser reproduction, or backend state changes performed.

## 2026-12-05 — Is the refreshUser wrapper necessary?

- **User questions:** Asked whether `refreshUser` must be async and why Login cannot simply call `fetchUser`.
- **Explanation:** A normal function can return the promise from an async function, so a caller can await that returned promise without the wrapper itself being marked async. The existing wrapper adds no distinct behavior and is optional. `fetchUser` is declared inside UserProvider and is currently not included in the context value, so Login cannot access it directly through `useUser` yet. Exposing `fetchUser` through the provider value would allow Login to use it directly; the provider's mount effect can continue calling it as well.
- **Design rationale:** The shared profile-loading operation belongs in the provider that owns user state. A separate alias is useful only when it serves a purpose; this wrapper is not required for asynchronous behavior or context sharing.
- **Next exercise offered:** Add `fetchUser` to the provider's value object, making it accessible through `useUser`. Do not wire navigation yet: existing `fetchUser` catches errors without rethrowing, so completing its promise does not guarantee profile-loading success. Existing refreshUser consumers should be checked before removing that wrapper.
- **Verification and understanding:** Provider source inspected; no application code changed by the tutor. User application and understanding of promise propagation remain to be checked.

## 2026-12-05 — Effect timing and dependencies

- **User questions:** Asked why the existing mount effect does not load the profile after first login, and whether adding a dependency to its empty array could trigger it again.
- **Explanation:** The provider mounts when the login page first opens, before credentials are submitted. Without a token, it skips the profile request. Saving a token later and navigating routes does not remount this provider. A browser reload mounts it again and finds the stored token.
- **Dependency alternative:** An effect can depend on a token held in React state. Updating that state after login causes a render, allowing React to notice the changed dependency and rerun the effect. Merely putting a localStorage read in the array does not subscribe to storage changes or trigger a render. This alternative requires shared token state and coordination; it has not been implemented or chosen over directly loading the profile after login.
- **Current guidance:** Calling the shared profile-loading function after successful login is a smaller change for the existing design. The mount effect continues to restore a session when the app opens. No application code changed by the tutor; user understanding and the eventual fix remain pending.

## 2026-12-05 — Connecting credential verification to profile loading

- **User decision and question:** Chose to call `fetchUser` after login, then asked why clicking Sign in does not already verify credentials and load that particular user's profile.
- **Observed code:** Login's submit handler posts credentials, saves access and refresh tokens, and immediately navigates. It has no `fetchUser` call and does not read user context. The provider still does not expose `fetchUser`; `refreshUser` now correctly returns `fetchUser()` in the user's edited source.
- **Explanation:** Credential verification already happens on Django through `/auth/login/`. The frontend continues after a successful response, but profile loading is a separate operation that must be explicitly called. The intended order is verify credentials, save tokens, await profile loading into context, then navigate. The shared Axios client sends the saved bearer token to `/auth/me/`, and the backend returns `request.user`, so no username parameter is needed to select the current user.
- **Next step and limits:** Expose `fetchUser` in the context value before using it from Login. Then address error propagation before awaiting it and navigating, because its current catch handles failures without rejecting the promise. No application code changed by the tutor or login reproduced. This explains the missing profile load; the original HTTP 403's permission message is still unconfirmed.

## 2026-12-05 — Profile loader exposed through context

- **User attempt and review:** Added `fetchUser` to the provider's `value` object. Verified in source; Login still has no context import or profile-loading call. The existing `refreshUser` correctly returns the profile loader's promise.
- **Concept:** Including a function in the context value shares the function reference with consumers; it does not execute it. A consumer obtains the function by calling the `useUser` hook inside its component.
- **Next exercise:** Import the named `useUser` hook into Login from `../context/UserContext`, then obtain `fetchUser` using the hook at the top level inside Login, before its event handlers. Do not wire the call until the profile loader's success/failure result is handled safely.
- **Verification:** Source reviewed only. No application edits by the tutor or browser tests performed. The original dashboard initialization bug is not fixed yet.

## 2026-12-05 — Login obtains the shared profile loader

- **User attempt and review:** Login now imports `useUser` from `../context/UserContext` and calls it at component top level to obtain `fetchUser`. Both are correct in source. The submit handler still saves tokens and navigates without loading the profile.
- **Next exercise:** Make `fetchUser` return an explicit success flag: `return true` immediately after setting the fetched user in its try block, and `return false` after the existing cleanup and navigation in its catch block. Also clear user state with `setUser(null)` inside the catch so a failed profile load cannot retain an old profile.
- **Reasoning:** Awaiting an async operation waits for completion. This function currently catches its errors, so completion alone does not indicate success. A returned boolean lets Login check whether loading succeeded before navigating. The existing finally still runs and clears context loading before the promise finishes.
- **Verification and next step:** Inspected both files; no application edits by the tutor or runtime checks performed. After reviewing the user's return values, wire a guarded profile-loading call between token storage and dashboard navigation, then add visible error/loading feedback and verify first login without a browser refresh.

## 2026-12-05 — Profile-loading result reviewed

- **User attempt:** `fetchUser` now returns `true` after `setUser(response.data)` and `false` after its existing catch cleanup/navigation. Both return locations are correct in source. The requested `setUser(null)` is still missing from catch.
- **Feedback:** Ask the user to add `setUser(null)` inside catch so a failed request also clears any existing profile state.
- **Next exercise:** In Login's successful-token branch, after storing both tokens, await `fetchUser` and store its boolean result. Replace unconditional dashboard navigation with a condition that navigates only on success. On false, set a clear profile-loading error message. Explain that this connects credential verification, profile loading, and role-based dashboard selection in sequence.
- **Verification:** Source inspected only. Login still has no profile-loader call, so the first-login dashboard bug is not fixed yet. Error state is not rendered yet; showing that message and disabling/changing the submit button during loading remain subsequent exercises. No application edits or runtime checks performed by the tutor.

## 2026-12-05 — Guarded login connection reviewed

- **User attempt:** Login now saves both tokens, awaits `fetchUser()`, stores its boolean result, and navigates to `/dashboard` only when true. On false it sets a profile-loading error. `fetchUser` now clears user state in catch as well as clearing tokens, navigating to login, and returning false.
- **Review:** The intended success/failure sequence is connected correctly in source. The user has applied a shared context function, awaiting its result, and conditional navigation. This should address the missing profile load before dashboard selection; actual first-login behavior remains to be verified in the browser.
- **Verification:** Ran `npm run build` in Frontend; Vite production build passed (1,816 modules transformed). No credentials used, requests reproduced, or backend data changed. Tutor changed documentation only, not application source.
- **Remaining observations:** Login sets error state but does not render it. The Sign in button does not use loading to disable submission or show progress. Dashboard still defaults unknown roles to EmployeeDashboard. Original task 403 reason remains unconfirmed; the profile initialization fix does not establish that API permission conditions are satisfied.
- **Next user verification:** Log out and sign in with admin credentials without refreshing, and confirm the admin dashboard appears directly. In Network, check successful login followed by `/auth/me/` and then admin-dashboard requests. If a task request still returns 403, inspect its Response detail. After this, continue with visible error and loading feedback, then remaining layout work.

## 2026-12-05 — Login working; resume UI exercises

- **User report:** Said the login is working fine and requested returning to the login UI. This is user-reported verification after the guarded profile-loading change; the tutor has not independently reproduced the browser flow.
- **Design context:** Continue the existing split-screen mockup and Tailwind stack. Applied the design-taste-frontend skill's component guidance and app-form typography/spacing principles; the established reference and tutoring agreement take precedence over generating a new design direction. Prodly's existing purple accent stays.
- **Source observations:** The welcome heading has no typography classes, while the input labels use `text-xl font-black`. The form has internal field spacing but no explicit gap from the introductory text. The desktop frame and 400px maximum form width are already in place. The left preview is still incomplete.
- **Next exercise:** Improve the right panel's text hierarchy only: a roughly 30–32px bold welcome heading, a 16px grey subtitle with a small gap above it, roughly 32px between the subtitle and form, and 14px medium-weight field labels retaining their block display and input spacing. Ask the user to choose/apply Tailwind classes before reviewing their attempt. Inputs, remaining links, mobile layout, and loading/error UI follow later.
- **Verification:** Inspected Login, global stylesheet, and Brand source. Read design skill and app-screen guidance. No application edits, browser screenshots, or new runtime tests performed during this UI planning step.

## 2026-12-05 — Right-panel typography attempt reviewed

- **User attempt:** Welcome heading uses `text-[31px] font-bold mb-2`; subtitle uses `text-[20px] text-gray-700 mb-8`; both labels use `font-medium text-[16px] block mb-2`.
- **Feedback:** The heading size/weight and spacing classes meet the exercise. Putting `mb-8` on the subtitle creates the intended gap before the form, just as a top margin on the form would. Two sizes differ from the exercise: subtitle is 20px rather than 16px, and labels are 16px rather than 14px. Ask the user to use `text-base` for the subtitle and `text-sm` for both labels to match the reference scale.
- **Concept:** Tailwind's default `text-base` is 16px and `text-sm` is 14px at the default root size. Arbitrary sizes like 31px are valid; standard scale utilities help keep repeated text styles consistent.
- **Verification and next step:** Source reviewed only; no browser appearance checked or application code changed by the tutor. Review size corrections before moving to consistent input borders, padding, height, and focus styling.
- **User clarification:** The 20px subtitle and 16px labels were intentional. Keep these sizes as the user's design choice; the earlier suggested scale was a reference, not a correctness requirement. No size corrections are pending. Next exercise is consistent styling for both inputs: a 48px height, matching thin grey borders, roughly 8px corners, equal horizontal padding, and a visible purple focus indicator.

## 2026-12-05 — Input consistency and focus outline reviewed

- **User attempt:** Both inputs now share a 48px height, 8px corners, `border-2 border-gray-500`, `px-2 py-2`, and `focus:outline-2 outline-purple-600 outline-offset-1`. State connections and label IDs remain intact in source.
- **Learning discussion:** Explained focus as the input ready for typing, triggered by clicking or keyboard Tab. Explained outline thickness, colour, and offset. The user noticed the gap from an outline offset; advised offset zero for a flush outline.
- **Current feedback:** Matching input styles are present. The actual source uses `outline-offset-1`, which leaves a 1px gap; note this and suggest `focus:outline-offset-0` if they want the gap gone. Colour and offset utilities without `focus:` are valid; the width utility controls the focused appearance. No browser screenshot or keyboard interaction independently checked.
- **Next exercise:** Style the Sign in button to match the inputs' height and corners, disable it while existing loading state is true, and switch its label between “Sign in” and “Signing in…”. Explain that this provides feedback during the request and prevents repeated button clicks. Visible error feedback remains a later exercise.
- **Verification:** Source reviewed only. Tutor changed documentation, not application code. Full visual inspection remains pending as the learner continues the UI.

## 2026-12-05 — Button styling attempt reviewed

- **User attempt:** The saved button now uses `h-[48px] rounded-[8px]`, matching the inputs, and retains full width, purple fill, and white text.
- **Remaining exercise:** The button still has no `disabled` attribute and its child is static “Sign in”, so loading feedback has not yet been applied. Point out these exact observations without assuming why the changes are missing.
- **Focused hints:** Add `disabled={loading}` to the opening button tag. Replace static text with a JavaScript conditional inside JSX braces, using `loading` as the condition, “Signing in…” as the true branch, and “Sign in” as the false branch. Explain that braces evaluate JavaScript instead of displaying it as text.
- **Verification:** Source inspection only; no application changes or browser checks performed by the tutor. Continue this exercise before moving on.

## 2026-12-05 — Button loading feedback implemented on request

- **Authorization and change:** The user explicitly asked the tutor to make the two remaining button changes. Updated only the Sign in button in Login: added `disabled={loading}` and replaced its static text with `{loading ? 'Signing in…' : 'Sign in'}`. Kept its existing appearance and submit type.
- **Logic:** The existing submit handler sets loading true before the request, so the button becomes disabled and displays “Signing in…”. Its finally block resets loading, allowing the button to return to its normal state if Login remains mounted. This reduces repeated submissions through the button while providing progress feedback.
- **Verification:** `npm run build` in Frontend passed (Vite, 1,816 modules transformed). No new tests added for this small UI state binding. Browser appearance and behavior under a slow request have not been independently checked.
- **Understanding and next step:** Prior hints were provided and the user requested implementation help. Applying and explaining the conditional expression independently has not yet been checked. Visible error feedback and the remaining mockup elements are still pending; continue learner-first exercises unless the user requests direct implementation again.

## 2026-12-05 — Investigating inputs restored after reload

- **User report:** Username/password input values remain or reappear after reloading or reopening Login. Asked how to fix it.
- **Source evidence:** Login initializes both credential fields to empty strings and controls them through React state. Its only storage writes are access/refresh tokens; no credential persistence was found in the inspected login/context code. Neither input nor form currently declares an autocomplete attribute.
- **Working hypothesis and limits:** Browser form restoration or password-manager autofill is a leading candidate. This is not confirmed by source inspection. A fresh component mount starts with empty React state, but the browser may subsequently populate the fields.
- **Diagnostic exercise:** Test Login in a private window with password-manager/autofill assistance disabled, then actually reload it. Ask whether the fields remain empty there before choosing an app change.
- **Possible fix and limitation explained:** If autofill is confirmed, controlling it belongs to the browser/password manager. The JSX form attribute `autoComplete="off"` is a browser hint, not a guarantee; browsers may ignore it on login forms. Do not mislabel the current-password field as new-password or use timing tricks to fight autofill.
- **Verification:** Inspected current source and consulted MDN's form-autocompletion guide. No browser reproduction or application changes performed. The restoration mechanism and preferred fix remain pending the user's diagnostic result.

## 2026-12-05 — Clarified: clear credentials after each submission

- **User clarification:** Wants both inputs emptied when a login attempt completes, on success or failure. The preceding autofill investigation addressed a different interpretation; it is not the current requested task.
- **Focused guidance:** Add `setFormData({ username: '', password: '' })` to Login's existing submit-handler finally block alongside `setLoading(false)`. Finally runs after try/catch, including unsuccessful credentials and a false profile-loading result. Since the inputs are controlled by formData, resetting those fields empties them when the form remains mounted. Successful navigation may already unmount Login.
- **Learning point:** Use the state setter to clear controlled inputs. A DOM form reset alone does not reset their React state. Preserve the existing error state so the failure message can remain available for the later error-display exercise.
- **Status:** Provided the small reset example for the user to apply; no application changes or runtime verification performed by the tutor.

## 2026-12-05 — Credential reset reviewed; move to left panel

- **User attempt and review:** Login's finally block now resets both username and password to empty strings and clears loading. The reset is in the correct location in source. No browser submission independently checked after this edit.
- **User request:** Continue and complete the left part of the login page. Follow the tutoring agreement with one small exercise at a time, using the established mockup.
- **Current left panel:** Logo wrapper has its own padding and a large bottom margin; heading and subtitle repeat horizontal padding; the board has none. The panel's main contents have no shared wrapper for distributing vertical space. The example board remains incomplete, with one partial column and “second”/“third” placeholders.
- **First exercise:** Put shared horizontal/vertical padding on the left panel, remove duplicated padding from the logo wrapper/heading/subtitle and the logo wrapper's fixed `mb-20`, then wrap the heading, subtitle, and existing board together below the logo. Use the panel's remaining height to vertically center this group with a `flex-1 flex flex-col justify-center` wrapper. Keep board internals for the next exercise.
- **Reasoning:** Parent padding aligns every child to one left edge. A separate growing content wrapper lets the logo remain at the top while the main content is centered within the remaining space. Next exercises will complete the board's three columns and task cards.
- **Verification:** Inspected current Login source. No application code changed by the tutor, browser screenshots taken, or new tests run in this step.

## 2026-12-05 — Left-panel frame implemented on request

- **Authorization and starting point:** The user explicitly asked the tutor to make the layout changes and explain the important concepts. On inspection, the user had already added `px-10 py-8` to the left panel and removed duplicated child padding and the logo's large bottom margin.
- **Implementation:** Preserved that work, removed the empty logo-wrapper class attribute, and grouped the heading, subtitle, and existing board in a new `flex-1 flex flex-col justify-center py-10` div below the logo. Added `mt-3` before the subtitle and `mt-8` before the board. Reindented the moved JSX; board contents and login behavior were kept as they were.
- **Concepts:** Parent padding gives children consistent inset edges. The panel's flex column has two direct children: logo and content wrapper. `flex-1` lets the content wrapper take remaining vertical space. Its own flex column and `justify-center` center its children vertically within that space. `py-10` provides top/bottom breathing room, while individual margins control gaps within the group. Minimum page height permits growth when content needs more room.
- **Verification:** Production build passed. The browser inspector was blocked by sandbox permissions, then ran with user-approved escalation. Viewed the 1440×900 screenshot at `/tmp/prodly-login-left-layout/desktop-fold.jpg`: logo remains at the top and main content is centered below it; no horizontal overflow or browser console errors were reported.
- **Inspector limits:** This scoped desktop check is not a full design pass. The report flags purple, retained intentionally as the established Prodly brand/reference exception. It also warns about existing multiple h1 elements and the 48px promotional heading under app-title rules; heading semantics and unfinished board contents remain later work. Mobile/tablet were not inspected in this step.
- **Remaining work:** Finish the example board's three columns and task cards; then remaining links, error feedback, mobile behavior, and full visual verification. The user requested implementation help for this layout step; continue the learning workflow for subsequent tasks.

## 2026-12-05 — Complete left-side login UI

- **Authorization and scope:** The user explicitly requested completing the whole left side. Implemented it directly using the existing mockup, Tailwind, design-taste-frontend, and vercel-react-best-practices guidance. No dependencies added.
- **Files and result:** Added `Frontend/src/components/LoginPreview.jsx` and mounted it from Login. Completed the shared logo, two-line headline, corrected sentence spacing, light grey background, and white Website launch example board with To do, In progress, and Done columns. Cards include assignee initials and status dots. Preview headings use h2–h4, leaving Welcome Back as the page's single h1. Removed unused Login imports and trailing whitespace.
- **Sample content:** To do: Write homepage copy (JD), Set up workspace (MK). In progress: Build login page (AS). Done: Review navigation (TL). Explicitly labeled Example project; local sample data makes no API requests. Counts use task-array lengths (2, 1, 1).
- **Important concepts:** The separate component keeps preview markup away from login behavior. A module-level array holds static sample data; `map` creates repeated columns/cards and stable IDs provide React keys. `grid-cols-3` gives equal-width columns. Flex aligns headers/card details and centers the overall preview below the logo. Parent padding shares edges; `min-w-0` allows children to fit the available width. Counts are calculated directly, without extra state/effects.
- **Responsive behavior:** Below 1024px the example preview hides, the form uses the available width, and the shared logo appears above it. Desktop keeps the 55%/45% split. Task typography becomes smaller at narrower desktop widths to avoid excessive wrapping. The user's right-panel subtitle/label sizes and existing login logic are preserved.
- **Verification:** Production build passed. ESLint on the new component passed via Node's CLI entry; the installed eslint shim lacks executable permissions. Diff whitespace check passed. Final production browser inspection at 1440, 1024, 768, and 390px reports no horizontal overflow, console errors, or headings over two lines. Viewed all four final screenshots. Inspector reports 0 failures/0 warnings with the established-brand purple and promotional-title allowances. Static design lint's only findings are established purple brand/focus classes, retained deliberately. No credentials submitted during visual verification.
- **Visual review:** Used the existing reference rather than drawing a new direction. The board supplies the product visual; login supplies the working interaction. First screenshots showed a three-line task title at 1024px; reduced sample-card type at that breakpoint and rechecked. Final composition has aligned margins, clear type hierarchy, three legible board columns, and a focused mobile form. Design 8, usability 8, creativity 6, content 8 → 7.6/10; the familiar concept follows the requested reference. No external imagery or invented proof used.
- **Artifacts and cleanup:** Final screenshots/report: `/tmp/prodly-login-complete-left/`. Stopped the temporary production preview on port 4174 after verification.
- **Remaining scope:** Left UI complete for this request. Right-panel error display, password toggle, account/home links remain separate pending work. Continue the learning workflow unless direct implementation is requested again.

## 2026-12-05 — Add the top-right Back to home link

- **User request and authorization:** Asked to fix the missing back link in the right panel. Added the link directly as requested.
- **Implementation:** Login now imports React Router's `Link` and Lucide's `ArrowLeft`. The link targets `/`, reads “Back to home”, and sits in the top-right corner of the form panel. It has hover and keyboard focus styling and a minimum 44px height.
- **Important concepts:** `relative` on the panel gives the `absolute` link its positioning reference. Top/right offsets place it independently of the centered form, so adding navigation does not shift the form. Responsive offsets use 24px on narrow screens and 32px from the small breakpoint upward. `Link` uses the existing router; the decorative arrow is hidden from assistive technology because the text names the destination.
- **Verification:** Production build and diff whitespace check passed. Used a temporary browser-check script to inspect 1440×900, 390×844, and 320×568 layouts, verify the link remains within its panel with no horizontal overflow, and navigate to `/` by mouse on desktop and Enter on mobile. All checks passed with no browser console errors. Viewed screenshots at all three widths, including the keyboard focus outline. No credentials submitted.
- **Artifacts:** `/tmp/prodly-login-back-link-1440.jpg`, `/tmp/prodly-login-back-link-390.jpg`, and `/tmp/prodly-login-back-link-320.jpg`. Verification used the existing Vite server and started no persistent server.
- **Remaining work:** Visible error feedback, password toggle, and Create account link remain separate pending work. No independent user understanding check performed for positioning yet.

## 2026-12-05 — Functional review before a future GitHub push

- **User request and scope:** Check landing, registration, and login before pushing to GitHub. Performed a review; did not change application code, stage, commit, or push. Existing working-tree changes and deletions predate this review and require commit-scope review later.
- **Build and lint:** Production build passed. Focused ESLint over these pages, landing components, preview, and UserContext found two errors and one warning: Login's unused `error` value, UserContext's component/hook export combination, and a missing effect dependency. Other reviewed page/component files passed. Adding fetchUser blindly to the effect dependency array would cause repeated requests because its function identity changes; a future fix must account for stability.
- **Browser verification:** Tested production routes `/`, `/register`, and `/login` at 1440, 768, and 390px; viewed all nine screenshots and found no horizontal overflow. Used isolated API responses for positive signup/login and induced failures, without creating accounts in the running application's database. Final harness: 26 grouped cases, 21 passing, 5 failing. Passing cases cover anchors, registration calls to action, sample task filters/details, team disclosures, mobile menu/Escape/focus return, pricing success/error/retry/empty states, modal open/close/Back/backdrop, required registration fields, password mismatch/toggle, field errors, loading/duplicate-click protection, success-to-login navigation, fresh admin routing, and dashboard reload. Mobile registration submit is reachable by scrolling; background focus is blocked by the native modal. The keyboard check accounts for Chrome cycling through browser chrome between the last/first dialog controls.
- **Live API probes:** From the existing frontend origin, plans returned 200, nonexistent credentials returned 401, and an incomplete multipart signup returned 400 with required-field errors. These requests created no accounts. No real successful account was created or logged into in the live database.
- **Isolated backend verification:** Found the existing `myenv` (Django 6.0.2). Ran RegisterViewTests, LoginViewTests, and UserDetailViewTests plus one collision regression against an in-memory SQLite test database with temporary test-only settings. Twelve existing tests passed. The extra case failed: distinct names `Review Team` and `Review-Team` produce the same unique organisation slug; the second registration returns 500 and leaves `review_second` without an organisation. The test database was destroyed afterward; no live data changed.
- **Confirmed findings, in priority order:**
  1. **High — partial registration on slug collision:** `users/serializers.py:114` creates the user before creating the organisation, generates no collision-safe slug, and has no transaction wrapping both. Fix with collision handling and atomic account/workspace creation. In-memory reproduction: status 500, partial user left true.
  2. **Medium — invalid login attempts refresh a nonexistent token:** `api/axios.js:31` treats login's 401 like an expired authenticated request, submits `refresh: null`, then reloads Login. Refresh logic needs to distinguish authentication endpoints and require a refresh token. Reproduced in browser with an isolated 401; live invalid credentials also return 401 as expected.
  3. **Medium — login errors invisible:** Login sets `error` after invalid credentials or failed profile loading but never renders it. Two failing browser cases share this cause. Token cleanup and the navigation guard themselves work on profile failure.
  4. **Lower — empty login submissions:** Both credential inputs lack `required`; submitting an empty form sends a request. Backend rejects it, but the UI gives no explanation because of the preceding error-display issue.
  5. **Incomplete reference feature — Create account link:** Login has no direct `/register` link from the agreed mockup. The registration modal's link to Login works. Password visibility on Login is also still unfinished; it was not counted as a browser-case failure.
- **Intuition:** Positive credentials are only one branch. A useful pre-push review checks validation, errors, cleanup, navigation, and partial failures. A successful build verifies bundling, not these behaviors. Isolated fixtures test UI branches; an isolated database tests real server logic without touching working data. A database transaction must make related account/workspace creation succeed or fail together.
- **Harness corrections and limits:** Fixed test-selector quoting, keyboard focus setup, and missing fields in the isolated usage fixture before interpreting failures. Re-ran affected cases; these harness issues are not application findings. The temporary preview stopped once, so the affected checks were rerun after restarting it. SQLite reproduces the slug-uniqueness defect; this review did not exercise the live database's entire signup path or concurrent registrations.
- **Artifacts:** Browser results/screenshots and backend observations are in `/tmp/prodly-public-pages-review/`. Temporary browser/backend scripts/settings live under `/tmp`, not in the repository. No new persistent application tests were added during this review.
- **Outcome and next work:** Not ready to call the three-page flow fully verified or push as finished. Address the registration collision and login error/refresh issues first, then validation, the missing link, and focused lint failures. Follow the tutoring agreement for fixes unless the user explicitly requests direct implementation. This review does not authorize a GitHub push.

## 2026-12-05 — Start fixing review findings one at a time

- **User request:** Agreed to fix the findings one by one. Continue the established tutoring workflow; direct implementation of all fixes has not been requested in this turn.
- **First issue:** Registration can leave a partial user when organisation creation fails because different names can share a unique slug. Current source still creates the user before the organisation with no atomic transaction or slug collision handling.
- **First small exercise offered:** Protect the whole RegisterSerializer.create method with Django's atomic transaction support. Ask the user to import transaction from django.db and apply its atomic decorator to that method. Explain that all related database writes should succeed together or roll back when an exception escapes the operation.
- **Scope and next step:** This first change addresses partial account creation; it does not resolve the collision's HTTP 500. After reviewing the user's attempt, address collision-safe slugs and clean errors, then rerun the isolated regression. Do not imply that merely checking slug availability eliminates concurrent collisions.
- **Verification:** Re-read the serializer and unique slug field. No application changes or new test execution performed for this exercise introduction. User attempt and understanding remain pending.

## 2026-12-05 — Review first transaction attempt

- **User attempt:** Added `from django.db import transaction` to the serializer imports. `RegisterSerializer.create` still has no decorator in the saved source.
- **Feedback and explanation:** The import is correct. It makes transaction support available, but does not apply it. Show `@transaction.atomic` immediately above this create method at the same indentation as its def line. Applying the decorator wraps the method's related database writes in an atomic transaction.
- **Verification:** Inspected source only. Did not rerun the existing collision regression because no transaction behavior has changed yet. Rollback verification awaits the decorator; collision handling remains a subsequent step. No application code changed by the tutor.

## 2026-12-05 — Atomic method verified; class-decorator understanding checked

- **User attempt:** Correctly placed `@transaction.atomic` immediately above RegisterSerializer.create, with the correct transaction import.
- **User's learning claim:** Said that applying the decorator to a class does not make every method atomic and asked for verification/correction and logging. This is correct for Django's transaction.atomic. Qualify the general statement: class decorators can be written to alter methods, but decorating a class does not automatically decorate every method.
- **Concrete verification of the concept:** Ran a small example with the installed Django version and isolated in-memory settings. Applying transaction.atomic directly to an example class yielded constructor_inside_transaction=true, later_method_inside_transaction=false, and decorated_name_is_still_a_class=false. It wrapped construction, not future method calls, and replaced the class reference with a callable wrapper. This is not the appropriate pattern for a serializer class.
- **Method scope explained:** Decorating create starts a transaction for that call, including database writes made by helper functions it invokes on that connection. An exception escaping the atomic boundary triggers rollback. It does not independently decorate sibling methods.
- **Rollback verification:** Added a focused rollback check to the temporary review harness and ran the 12 existing auth/profile tests plus two regression checks in an in-memory SQLite test database. Thirteen passed, including forced organisation-creation failure rollback. The slug-collision test still fails with HTTP 500, but partial_user_left is now false. The transaction part is working; the complete registration defect is not fixed yet. Test database destroyed, no live data changed.
- **Next exercise:** Keep the atomic decorator. In create, check whether the proposed slug already exists and generate a suffixed candidate (-2, -3, etc.) until available. Hint: Organisation.objects.filter(slug=slug).exists(). Review length/empty-slug behavior and clean handling of concurrent collisions before calling the complete fix ready.
- **Status:** User demonstrated correct placement and made a correct, qualified inference about this decorator. Recorded that specific understanding; no claim of general decorator mastery. Tutor changed documentation and temporary verification code only, not application source.

## 2026-12-05 — Slug checks before the requested development push

- **User request:** Check slug issues first, then push the current changes to `development`. This follows the user's completed atomic-transaction exercise. The current push includes existing frontend, cleanup, and documentation changes as well as the slug correction.
- **Evidence before fixing:** Re-ran the earlier isolated 14-test review: 13 passed, and registration with different names sharing one slug still returned 500. The atomic decorator prevented the partial user. Added regression tests before changing production code; six of the first ten tests failed or errored, reproducing collisions, empty slugs, oversized slugs, and missing name-length validation.
- **Changes:** Organisation.save now owns automatic slug allocation. Registration no longer supplies its own raw slug. The model tries the base slug, then `-2`, `-3`, etc., truncating the base to reserve suffix space within the 50-character field. Names containing no ASCII slug characters use `organisation` as the base. Registration rejects names over the model's 255-character limit before writing an account. Explicit slugs and existing slugs on rename are preserved.
- **Reasoning:** Availability checks can become stale between reading and inserting. Each insert therefore runs in a nested atomic block, which supplies a savepoint inside registration's outer transaction. Catching IntegrityError outside that block allows the failed attempt to roll back before checking for a competing slug and retrying. If no matching slug exists, the error is unrelated and is re-raised; the enclosing transaction rolls back registration. This retains the user's correct outer atomic decorator.
- **Regression coverage:** Eleven persisted tests cover complete colliding registrations and subscriptions/memberships, empty ASCII output, 50-character truncation, suffix growth to `-10`, 255-character name validation, duplicate-name validation, a stale availability result followed by a real unique-constraint failure, unrelated integrity errors, late membership failure rollback, direct organisation creation, rename stability, and explicit slug preservation.
- **Verification:** 62 focused backend tests passed in in-memory SQLite. A broader run of 73 tests, before adding the eleventh regression, had 69 passes and four subscription-view failures. Exported original HEAD into `/tmp/prodly-slug-baseline` and reproduced all four failures there: three current-subscription GET cases return 405, and an obsolete upgrade test expects 500 but receives 200. These are outside the slug change. The frontend production build passed. Focused lint has the previously documented two errors/one warning in Login and UserContext. `npm run lint` could not launch the local non-executable ESLint shim; running ESLint through Node produced those findings. Removed one trailing space flagged by the diff check. No live database writes or external account creation occurred.
- **Limits and learning status:** The collision race is simulated; true simultaneous requests against MySQL/PostgreSQL were not tested. This fixes future automatically generated slugs and does not repair historical stored values. No new learner explanation or understanding check was supplied; do not infer understanding of suffix allocation or savepoints. Remaining login feedback, refresh, validation, navigation, and lint exercises are still pending.
- **Migration check:** `makemigrations --check --dry-run` flags a Subscription.end_date alteration on both the current source and original HEAD. This is existing model/migration drift, separate from slug allocation. No migration was generated or applied.
- **Git destination:** Remote inspection found only `main`, at the local starting HEAD. The user explicitly authorized pushing to `development`, so the push will create that remote branch and set its upstream. Final commit and remote verification are reported in the chat after the push.

## Template for future entries

Copy this after a real exercise or meaningful change. Record actual evidence; use “pending” or “not checked” where appropriate.

### YYYY-MM-DD — Task

- **Goal:** What we wanted to achieve and why.
- **Exercise offered first:** The small task given to the user.
- **User attempt:** What they tried, their reasoning, and where they got stuck.
- **Hints and feedback:** Guidance given before implementation help.
- **Change and files:** What we changed together and where.
- **Intuition:** The plain-language idea behind the approach.
- **Logic:** How data and events move through the solution, step by step.
- **Key concepts:** Ideas needed to understand the work, tied to the actual code.
- **Problems faced:** Actual errors or obstacles, evidence, and confirmed causes; distinguish guesses.
- **Resolution:** What solved the problem and why, or what is still pending.
- **Verification:** Checks performed, their results, and what remains unverified.
- **Understanding check:** Ask the user to explain or apply the idea; record their response without assuming mastery.
- **Open questions and next exercise:** Decisions needed and the next small step.
