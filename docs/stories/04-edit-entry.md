## Title

Edit an entry

## Value proposition

As a trans person
I want to correct or extend an existing entry
So that my record stays accurate when details, dates or feelings change

## Description

- "Edit" button on the entry detail view opens the same form as story 02, prefilled.
- Same fields and validation as story 02.
- "Save" updates the entry; the date of the last change is stored.

## Acceptance criteria

- [ ] Given I open "Edit", then all fields contain the current values.
- [ ] Given I change a value and click "Save", then the detail view shows the new value and the alert "Entry updated."
- [ ] Given I empty the title or text and click "Save", then I see "Please fill in title and text." and the stored entry is unchanged.
- [ ] Given the update fails, then I see "Could not update your entry. Please try again." and my changes stay in the form.
- [ ] Given I click "Cancel", then the stored entry is unchanged.

## Tasks

- [ ] Backend: `PUT /api/entries/:id` (owner only, same validation)
- [ ] Frontend: reuse the entry form in edit mode, revalidate SWR cache after save
- [ ] Tests: prefilled values, successful update, validation, server error, cancel
