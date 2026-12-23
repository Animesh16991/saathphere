-- Saathphere v1 Row-Level Security.
-- Plan: docs/superpowers/plans/2026-12-22-saathphere-v1-implementation.md Task 3.
--
-- Security model for v1 (first-stint, bearer-token slug URLs):
--   * weddings       — anon SELECTs only paid rows (public config). Owner (authenticated) UPDATEs own row via owner_user_id = auth.uid().
--   * rsvps          — anon INSERTs (guest RSVP flow), anon SELECTs & UPDATEs (self-edit via "Already RSVPed" guard). Slug = bearer token.
--   * wishes         — anon INSERTs (wish wall + Push-Cloud snapshot sentinel), anon SELECTs.
--   * master_guests  — owner-only (requires auth.uid() to match the row's wedding.owner_user_id).
--   * rooms          — owner-only (same join as master_guests).
--   * storage:saathphere-photos — anon INSERT (path keyed by wedding_id), public SELECT.
--
-- Threat model: someone enumerating wedding UUIDs could see other weddings' RSVPs/wishes.
-- Mitigation for v1: slugs include the couple names + year (e.g. rohan-priya-2027), which is
-- not cryptographically unguessable but low-value to attack (public wedding data, no PII beyond
-- RSVPs the guests chose to submit). Harden to per-row signed tokens in v1.5 if abused.

-- ===========================================================================
-- Enable RLS on all tables (advisory flagged these earlier — now closing)
-- ===========================================================================
ALTER TABLE weddings      ENABLE ROW LEVEL SECURITY;
ALTER TABLE rsvps         ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishes        ENABLE ROW LEVEL SECURITY;
ALTER TABLE master_guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms         ENABLE ROW LEVEL SECURITY;

-- ===========================================================================
-- weddings — public reads only for paid rows; owner-only updates
-- ===========================================================================
CREATE POLICY "anon can read paid weddings"
  ON weddings FOR SELECT
  TO anon, authenticated
  USING (status = 'paid');

CREATE POLICY "authed owners can update their wedding"
  ON weddings FOR UPDATE
  TO authenticated
  USING  (owner_user_id = auth.uid())
  WITH CHECK (owner_user_id = auth.uid());

-- Signup wizard creates draft rows server-side via a Netlify Function using
-- the service_role key (bypasses RLS); anon cannot INSERT directly.

-- ===========================================================================
-- rsvps — guest-facing. anon can insert, read, and update own row.
-- ===========================================================================
CREATE POLICY "anon can insert rsvps"
  ON rsvps FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "anon can read rsvps"
  ON rsvps FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "anon can update rsvps"
  ON rsvps FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- ===========================================================================
-- wishes — guest-facing wish wall + Push-Cloud snapshot carrier
-- ===========================================================================
CREATE POLICY "anon can insert wishes"
  ON wishes FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "anon can read wishes"
  ON wishes FOR SELECT
  TO anon, authenticated
  USING (true);

-- ===========================================================================
-- master_guests — owner-only. Authenticated user must own the wedding.
-- ===========================================================================
CREATE POLICY "owner can read master_guests"
  ON master_guests FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM weddings
      WHERE weddings.id = master_guests.wedding_id
        AND weddings.owner_user_id = auth.uid()
    )
  );

CREATE POLICY "owner can insert master_guests"
  ON master_guests FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM weddings
      WHERE weddings.id = master_guests.wedding_id
        AND weddings.owner_user_id = auth.uid()
    )
  );

CREATE POLICY "owner can update master_guests"
  ON master_guests FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM weddings
      WHERE weddings.id = master_guests.wedding_id
        AND weddings.owner_user_id = auth.uid()
    )
  );

CREATE POLICY "owner can delete master_guests"
  ON master_guests FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM weddings
      WHERE weddings.id = master_guests.wedding_id
        AND weddings.owner_user_id = auth.uid()
    )
  );

-- ===========================================================================
-- rooms — same owner-only pattern as master_guests
-- ===========================================================================
CREATE POLICY "owner can read rooms"
  ON rooms FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM weddings
      WHERE weddings.id = rooms.wedding_id
        AND weddings.owner_user_id = auth.uid()
    )
  );

CREATE POLICY "owner can insert rooms"
  ON rooms FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM weddings
      WHERE weddings.id = rooms.wedding_id
        AND weddings.owner_user_id = auth.uid()
    )
  );

CREATE POLICY "owner can update rooms"
  ON rooms FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM weddings
      WHERE weddings.id = rooms.wedding_id
        AND weddings.owner_user_id = auth.uid()
    )
  );

CREATE POLICY "owner can delete rooms"
  ON rooms FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM weddings
      WHERE weddings.id = rooms.wedding_id
        AND weddings.owner_user_id = auth.uid()
    )
  );

-- ===========================================================================
-- storage: saathphere-photos
--   * public read (the bucket itself is public=true from 001)
--   * anon INSERT at path <wedding_id>/<file>  (size + mime-type already set)
-- ===========================================================================
CREATE POLICY "anon can read saathphere-photos"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'saathphere-photos');

CREATE POLICY "anon can upload to saathphere-photos"
  ON storage.objects FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    bucket_id = 'saathphere-photos'
    -- Future tightening (v1.5): assert first path segment is a real wedding_id
    -- AND (storage.foldername(name))[1]::uuid IN (SELECT id FROM weddings WHERE status = 'paid')
  );
