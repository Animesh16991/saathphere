-- Task 6 — TEST-mode shortcut: let the wizard INSERT a wedding row directly
-- from the browser with the anon key. Task 8 will DROP this and move the
-- insert server-side via a Netlify Function using the service_role key,
-- behind the Razorpay webhook.
--
-- Risk window (today → Task 8): someone with the anon key can create free
-- wedding rows at will. Mitigated by:
--   * low discoverability (saathphere.com not advertised yet)
--   * weddings.status check constraint — can't set bogus statuses
--   * no external links except what the owner emails to guests
-- Accepted for the 1-2 week demo window before Task 8 ships.
CREATE POLICY "anon can insert wedding (TASK-6 TEST ONLY)"
  ON weddings FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
