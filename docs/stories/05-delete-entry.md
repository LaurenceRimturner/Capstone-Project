## Title

Delete an entry

## Value proposition

As a trans person
I want to permanently delete an entry
So that I stay in control of my sensitive data

## Description

- "Delete" button on the entry detail view.
- A confirmation dialog prevents accidental deletion.
- Deletion is permanent; there is no trash bin in the MVP.

## Acceptance criteria

- [ ] Given I click "Delete", then a dialog asks "Delete this entry permanently? This cannot be undone." with "Delete" and "Cancel".
- [ ] Given I confirm, then the entry is removed, I return to the overview and see "Entry deleted."
- [ ] Given I click "Cancel", then the entry is kept.
- [ ] Given the deletion fails, then I see "Could not delete your entry. Please try again." and the entry is kept.
- [ ] Given I delete the last entry, then the overview shows the empty state from story 03.

## Tasks

- [ ] Backend: `DELETE /api/entries/:id` (owner only)
- [ ] Frontend: confirmation dialog (accessible, focus on "Cancel")
- [ ] Tests: confirm, cancel, server error, last entry
