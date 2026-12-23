-- Saathphere v1 base schema — multi-tenant model.
-- Plan: docs/superpowers/plans/2026-12-22-saathphere-v1-implementation.md Task 2.
-- RLS and storage policies land in Task 3 (002_rls.sql); this migration is
-- schema only so we can insert a test row and verify basic reachability.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ===========================================================================
-- weddings — one row per tenant. The source-of-truth for every per-wedding
-- config field. Everything else FKs back here with ON DELETE CASCADE, so
-- removing a wedding wipes all its data.
-- ===========================================================================
CREATE TABLE weddings (
  id                       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug                     TEXT UNIQUE NOT NULL,
  bride_name               TEXT NOT NULL,
  groom_name               TEXT NOT NULL,
  bride_side               TEXT,                             -- e.g. "Jabalpur, MP"
  groom_side               TEXT,                             -- e.g. "Faridabad, Haryana"
  main_event_start_date    DATE,
  main_event_end_date      DATE,
  reception_date           DATE,
  main_venue_name          TEXT,
  main_venue_address       TEXT,
  main_venue_map_url       TEXT,
  reception_venue_name     TEXT,
  reception_venue_address  TEXT,
  reception_venue_map_url  TEXT,
  check_in_date            DATE,
  check_in_time            TEXT,                             -- "12:00 PM"
  check_out_date           DATE,
  check_out_time           TEXT,                             -- "11:00 AM"
  owner_email              TEXT NOT NULL,
  owner_phone              TEXT,
  owner_user_id            UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  passcode_hash            TEXT,                             -- optional guest-portal guard
  theme                    TEXT NOT NULL DEFAULT 'crimson-gold'
                           CHECK (theme IN ('crimson-gold','teal-rose','forest-ivory','blush-navy')),
  ceremony_preset          TEXT NOT NULL DEFAULT 'hindu'
                           CHECK (ceremony_preset IN ('hindu','sikh','muslim','christian','interfaith','custom')),
  ceremonies_json          JSONB,                            -- editable event list override
  contacts_json            JSONB,                            -- [{label, number}, ...]
  plan                     TEXT NOT NULL DEFAULT 'pro' CHECK (plan IN ('pro')),
  razorpay_order_id        TEXT,
  razorpay_payment_id      TEXT,
  paid_at                  TIMESTAMPTZ,
  status                   TEXT NOT NULL DEFAULT 'draft'
                           CHECK (status IN ('draft','paid','published','archived')),
  created_at               TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at               TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX weddings_status_idx       ON weddings(status);
CREATE INDEX weddings_owner_email_idx  ON weddings(owner_email);
CREATE INDEX weddings_owner_user_idx   ON weddings(owner_user_id);

-- ===========================================================================
-- rsvps — guest RSVP submissions. One row per guest (or per couple when
-- spouse_name is set). Shape mirrors the frozen wedding app's rsvps table
-- so inherited RSVP code works unchanged after the Task-3 config refactor.
-- ===========================================================================
CREATE TABLE rsvps (
  id                     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id             UUID NOT NULL REFERENCES weddings(id) ON DELETE CASCADE,
  first_name             TEXT NOT NULL,
  last_name              TEXT,
  phone                  TEXT,
  side                   TEXT CHECK (side IN ('groom','bride')),
  rsvp                   TEXT NOT NULL CHECK (rsvp IN ('yes','no')),
  spouse_name            TEXT,
  kids_count             INT NOT NULL DEFAULT 0,
  wish_message           TEXT,   -- the [META]{json} envelope the invite writes
  arrival_date           DATE,
  arrival_time           TIME,
  traveling_from_outside BOOLEAN NOT NULL DEFAULT false,
  submitted_at           TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX rsvps_wedding_id_idx     ON rsvps(wedding_id);
CREATE INDEX rsvps_submitted_at_idx   ON rsvps(wedding_id, submitted_at DESC);

-- ===========================================================================
-- wishes — the public wishes wall. Also carries the Push-Cloud snapshot
-- sentinel row (first_name = '__PLANNER_SYNC_V3__') per the inherited
-- app's dual-use pattern.
-- ===========================================================================
CREATE TABLE wishes (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES weddings(id) ON DELETE CASCADE,
  first_name TEXT NOT NULL,
  message    TEXT NOT NULL,
  side       TEXT CHECK (side IN ('groom','bride')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX wishes_wedding_id_idx ON wishes(wedding_id, created_at DESC);

-- ===========================================================================
-- master_guests — owner-managed roster (parallel to rsvps). The Master
-- Triage table in the owner planner reads/writes here.
-- ===========================================================================
CREATE TABLE master_guests (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id            UUID NOT NULL REFERENCES weddings(id) ON DELETE CASCADE,
  name                  TEXT NOT NULL,
  side                  TEXT,
  bucket                TEXT,                      -- Family / Friends / Reception Only
  heads                 INT  NOT NULL DEFAULT 1,
  attending_main_event  BOOLEAN DEFAULT true,      -- was "attendingJabalpur" — generic now
  attending_reception   BOOLEAN DEFAULT false,
  travel_mode           TEXT,
  ticket_status         TEXT,
  flight_train_no       TEXT,
  arrival_date          DATE,
  arrival_time          TIME,
  travel_details        TEXT,
  cab_assigned          TEXT,
  room                  TEXT,
  status                TEXT,
  phone                 TEXT,
  city                  TEXT,
  notes                 TEXT,
  supabase_rsvp_id      UUID REFERENCES rsvps(id) ON DELETE SET NULL,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX master_guests_wedding_id_idx ON master_guests(wedding_id);

-- ===========================================================================
-- rooms — owner-managed room matrix (Vijan-Mahal-style).
-- ===========================================================================
CREATE TABLE rooms (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES weddings(id) ON DELETE CASCADE,
  type       TEXT,                                 -- Vijan Mahal Room / Suite / ...
  number     TEXT NOT NULL,                        -- "Room 203", "Suite A"
  check_in   TEXT,                                 -- "Fri Jan 22 · 12:00 PM"
  check_out  TEXT,                                 -- "Sun Jan 24 · 11:00 AM"
  guests     TEXT,                                 -- assigned guest names (free text)
  heads      INT NOT NULL DEFAULT 2,
  notes      TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX rooms_wedding_id_idx ON rooms(wedding_id);

-- ===========================================================================
-- updated_at touch trigger — only on tables that are frequently edited.
-- ===========================================================================
CREATE OR REPLACE FUNCTION touch_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER weddings_touch_updated_at
  BEFORE UPDATE ON weddings
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

CREATE TRIGGER master_guests_touch_updated_at
  BEFORE UPDATE ON master_guests
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();
