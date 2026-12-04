## Title

See all entries in a timeline overview

## Value proposition

As a trans person
I want to see all my entries in one chronological overview
So that I can quickly find events and keep track of my progress

## Description

- Overview is the start page after sign in.
- Entries are sorted by date, newest first.
- Each row shows: date, category label, title and the first 100 characters of the text.
- Clicking a row opens the full entry.
- Button "New entry" leads to story 02.

## Acceptance criteria

- [ ] Given I have entries, then they are listed newest first by their date.
- [ ] Given I have no entries, then I see "No entries yet. Write your first one." and a "New entry" button.
- [ ] Given entries are loading, then I see "Loading entries…".
- [ ] Given loading fails, then I see "Could not load your entries." and a "Retry" button.
- [ ] Given I click an entry, then I see its full title, text, category, date and mood.
- [ ] Given I only see my own entries, never those of other users.

## Tasks

- [ ] Backend: `GET /api/entries`, `GET /api/entries/:id` (owner only)
- [ ] Frontend: overview page and detail view with SWR, routes in `src/App.tsx`
- [ ] Tests: sorting, empty state, loading, error and retry, detail view
