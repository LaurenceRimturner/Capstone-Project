## Title

Sign in with OAuth

## Value proposition

As a user
I want to sign in with an existing account (OAuth)
So that my diary is private, tied to me and available on every device without a new password

## Description

- Landing page shows one button: "Sign in with <Provider>".
- After a successful sign in the user lands on the entry overview (story 03).
- A "Sign out" button is available in the header on every page.
- Only the OAuth subject ID is stored. Real name, legal name and profile picture are not requested or stored.
- All diary routes are protected; entries are only readable by their owner.

## Acceptance criteria

- [ ] Given I am signed out, when I open any diary route, then I am redirected to the sign-in page.
- [ ] Given I am on the sign-in page, when I click "Sign in with <Provider>" and approve, then I am redirected to the entry overview.
- [ ] Given I cancel or the provider returns an error, when I return to the app, then I see the alert "Sign in failed. Please try again." and stay on the sign-in page.
- [ ] Given I am signed in, when I click "Sign out", then my session ends and I am redirected to the sign-in page.
- [ ] Given I am signed in as user A, when I request entries of user B via the API, then the API responds with 403 and no data.

## Tasks

- [ ] Choose OAuth provider and register the app
- [ ] Backend: OAuth callback, session/JWT handling, protected-route middleware
- [ ] MongoDB: `users` collection (OAuth subject ID only)
- [ ] Frontend: sign-in page, protected routes in `src/App.tsx`, sign-out button
- [ ] Tests: redirect when signed out, error alert, sign-out, 403 for foreign data
