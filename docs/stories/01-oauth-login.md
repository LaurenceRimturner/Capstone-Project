## Title

Sign in with OAuth

## Value proposition

As a user
I want to sign in with an existing account (OAuth)
So that my diary is private, tied to me and available on every device without a new password

## Description

- Landing page shows one button: "Sign in with <Provider>".
- After a successful sign in the user is back in the app (the entry overview comes with story 03).
- A "Sign out" button is available when signed in.
- From the OAuth provider the subject ID, name, email and avatar are stored. Legal name, pronouns and gender are never requested or stored.
- The app is a single page for now: signed-out users only see the sign-in page. Routes and the ownership check (403) come with story 03.

## Acceptance criteria

- [ ] Given I am signed out, when I open the app, then I only see the sign-in page.
- [ ] Given I am on the sign-in page, when I click "Sign in with <Provider>" and approve, then I am signed in and back in the app.
- [ ] Given I cancel or the provider returns an error, when I return to the app, then I see the alert "Sign in failed. Please try again." and stay on the sign-in page.
- [ ] Given I am signed in, when I click "Sign out", then my session ends and I see the sign-in page.

## Tasks

- [ ] Choose OAuth provider and register the app
- [ ] Backend: OAuth callback, session/JWT handling, protected-route middleware
- [ ] MongoDB: `users` collection (OAuth subject ID, name, email, avatar)
- [ ] Frontend: sign-in page, sign-out button in `src/App.tsx`
- [ ] Tests: sign-in page when signed out, error alert, sign-out
