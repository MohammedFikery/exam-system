# Exam System

Exam System is an Angular application in an Nx workspace. Users can create and manage an account, browse diplomas and their exams, take a timed quiz, and review the result returned by the API.

## Run locally

Use Node.js and npm. The npm version declared for the workspace is in [package.json](package.json).

```sh
npm ci --legacy-peer-deps
npx nx serve exam-app --open
```

The install flag accommodates peer-dependency resolution in the existing lockfile. Omit `--open` to start the development server without opening a browser.

The application uses the API base URL in [environment.ts](apps/exam-app/src/environments/environment.ts). API request and response shapes are documented in [openapi.json](openapi.json). Registration, password reset, and changing the account email require access to the address used in the flow.

```sh
npx nx build exam-app
npx nx build exam-app --configuration development
npx nx lint exam-app
```

The production build is written to `dist/apps/exam-app/browser`.

## What has been implemented

### Authentication and account access

- Sign in with a username and password. The app restores the session from browser storage, checks token validity, synchronizes session changes between tabs, and clears the session on logout.
- Protect dashboard routes with an auth guard. After signing in, the user can return to the originally requested in-app route.
- Register in four steps: submit an email address, verify the emailed OTP, enter personal details, and create a password. The OTP screen supports resending the code. Registration state carries the information between steps.
- Reset a forgotten password through an email request, a confirmation screen, and a reset form that reads the token from the link.
- Share form inputs, validation feedback, buttons, and the password visibility toggle across the authentication screens. Password and confirmation fields can be toggled independently.
- Registration and email changes share a six-digit OTP input and a resend countdown. The personal details and profile forms display the Egyptian flag next to the phone prefix.

### Account settings

- Open **Account Settings** from the dashboard and switch between the **Profile** and **Change Password** tabs.
- Load the profile from the API and edit the first name, last name, and Egyptian mobile number. The username is read-only, and the email has a dedicated change flow. Saved profile data updates the active session.
- Change the email in a two-step dialog. Enter the new address, then verify the code sent to it. The dialog supports editing the address and resending the code.
- Change the password by supplying the current password and entering and confirming a new password.
- Confirm account deletion in a dialog. A successful deletion clears the session and returns the user to sign-in. The settings layout also provides a logout action.

### Dashboard and exam discovery

- The dashboard provides the sidebar, user menu, breadcrumb, and page header. Diploma and exam lists scroll within the space below the header and breadcrumb.
- Diploma cards display the title, description, and image from the API. Selecting a diploma opens its exam list.
- Exam cards display the API image, title, description, question count, and duration. Long descriptions use an inline **See More** control after the ellipsis. **START** opens the selected exam.
- Both lists request additional pages when needed to fill the available space or when the user reaches the bottom. **Scroll to view more** appears when results remain. **End of list** marks the final page. Failed pages can be retried without advancing the page number.

### Quiz and results

- The quiz loads and validates the selected exam, then fetches its questions. Users can move between questions and review or change selections before submitting.
- The progress bar follows the current question. The circular countdown is based on the configured exam duration and automatically submits the attempt when time expires.
- Submissions send the exam ID, start time, and selected answers to the API. The result view displays the returned score breakdown and answer feedback. **Restart** starts a fresh attempt, and **Explore** returns to the exam list.
- Failed quiz loads and submissions expose retry actions. In-flight guards prevent repeated requests from navigation, repeated clicks, or the countdown.

## How the code is organized

| Area                                                           | Responsibility                                                                      |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| [features/auth](apps/exam-app/src/app/features/auth)           | Authentication routes, layouts, forms, registration steps, and API contracts        |
| [features/dashboard](apps/exam-app/src/app/features/dashboard) | Dashboard layout, diploma and exam browsing, quiz, results, account settings, and API contracts |
| [core](apps/exam-app/src/app/core)                             | Route guard, HTTP interceptors, endpoint constants, API services, and session state |
| [shared](apps/exam-app/src/app/shared)                         | Reusable form controls, OTP input and resend, dialogs, navigation, and infinite scroll |
| [theme.css](apps/exam-app/src/theme.css)                       | Shared Tailwind theme tokens                                                        |

The root router lazy-loads the auth and dashboard features. Services use typed contracts and the shared endpoint definitions in [api-endpoints.ts](apps/exam-app/src/app/core/constants/api-endpoints.ts). The auth interceptor attaches the bearer token to protected requests to the configured API.

The loading interceptor owns the global spinner and keeps it visible while requests are active. The error interceptor displays HTTP error notifications and forwards the original error with `throwError`. Components handle recovery actions such as retry or inline form feedback, pass unexpected runtime errors to Angular's `ErrorHandler`, and release request guards with `finalize()`.

## Routes to review

| Route                                                    | What to review                                                   |
| -------------------------------------------------------- | ---------------------------------------------------------------- |
| `/auth/login`                                            | Sign in and return to the dashboard or requested protected route |
| `/auth/register`                                         | Email verification, personal details, and password creation      |
| `/auth/forgot-password`                                  | Password-reset email request and confirmation                    |
| `/auth/reset-password?token=<token>`                     | Reset form from a valid email link                               |
| `/dashboard/diplomas`                                    | Diploma cards, pagination, and navigation into a diploma         |
| `/dashboard/diplomas/:diplomaId/exams`                   | Exam cards, description expansion, pagination, and quiz launch   |
| `/dashboard/diplomas/:diplomaId/exams/:examId/questions` | Timed quiz, submission, results, and retry                       |
| `/dashboard/account-settings`                            | View and edit the profile, change email, or delete the account   |
| `/dashboard/account-settings/change-password`            | Change the password while signed in                               |
