-- Task 6 · two-passcode UX. Owners now get both passcodes at signup:
--   • owner  → unlocks the full planner (passcode_hash — shipped in 003/wizard)
--   • viewer → unlocks the lightweight guest-side planner view (this col)
-- Owners share the viewer passcode with guests who want more than the invite,
-- but shouldn't see budget/vendors/tasks. tryUnlockPasscode in the planner
-- checks both; email-OTP in Task 9 will add a 3rd route for owners.
ALTER TABLE weddings ADD COLUMN viewer_passcode_hash TEXT;
