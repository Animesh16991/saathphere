# Saathphere v1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the single-use wedding planner at `C:\Users\anime\Desktop\wedding\` into a multi-tenant SaaS (`saathphere.com`) that any NRI couple can self-serve: sign up, pay ₹2,999, and get their own branded wedding site + guest portal + owner dashboard — live by mid-March 2027.

**Architecture:** Vanilla HTML/CSS/JS front-end copied from the existing wedding app and refactored to read tenant config from Supabase by URL slug. New Supabase project owns a `weddings` table that drives all other data. New signup wizard, landing page, email-OTP owner login, and Razorpay payment flow sit **in front** of the existing app. Everything deploys to Netlify as a single project.

**Tech Stack:** HTML + CSS + vanilla JS (matches existing wedding app) · Supabase (Postgres + Auth + Storage + RLS) · Razorpay Orders API + webhooks · Resend transactional email · Netlify Functions (Node 20) · Netlify Hosting.

**Spec:** [`../specs/2026-12-22-saathphere-v1-design.md`](../specs/2026-12-22-saathphere-v1-design.md)

## Global Constraints

- **Realistic build pause Jan 21–28** because Animesh will be at his own wedding (not a code risk — the two apps are 100% independent). All Saathphere work still happens in `C:\Users\anime\Desktop\saathphere\` only; `C:\Users\anime\Desktop\wedding\` is a separate Netlify project + separate Supabase + different codebase.
- **Single Pro tier only in v1:** `₹2,999` (display `~$35` for non-India IPs, billed in INR).
- **Razorpay stays in TEST mode** until brother's Pvt Ltd is registered (Feb 2027). Tasks requiring live keys are tagged `[FEB-BLOCKED]` and sequenced accordingly.
- **No unit tests in v1** (per spec Section 13). Each task ends with a **manual verification step** instead — a shell command, a curl, or a browser-click sequence with expected result.
- **Caps enforced in schema:** `max_guests=300`, `max_events=8`, `max_photos_mb=500`, one wedding per owner account.
- **No hardcoded tenant data.** Every string that said "Mitali", "Animesh", "Vijan Mahal", "Jabalpur", "Faridabad", "Om Sweets", or any of their dates must become a `config.*` lookup.
- **Guest view ≤ 30s stale.** All owner edits land in guest view within 30 seconds via the existing 30-s polling pattern.
- **Attribution on commits:** every commit ends with `Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>`.

## Review Focus

Likely sharp-edge inputs or failure modes the plan's per-task verification does not cover; these get pinned to the owning task's manual verification step.

1. **Slug collision mid-payment race:** two buyers claim the same slug within seconds; Task 7's verification must try the duplicate-slug case and expect a 409 + auto-suffix fallback. → pinned to Task 7.
2. **International card charged more by issuer FX than displayed `~$35`:** buyer disputes. Task 7 verification must include the INR-note copy ("billed in INR, your bank adds FX") and Task 14's landing-page copy must match. → pinned to Task 14.
3. **Owner loses email access post-signup:** Task 9's verification must cover the dual-channel OTP (email AND WhatsApp fall-back) + manual-reset escape hatch. → pinned to Task 9.
4. **Photo album abused with large files or non-media uploads:** Task 3's schema + storage policy must reject >10 MB and non-image/video content-types, verified with a curl POST of a 20 MB file. → pinned to Task 3.
5. **Guest hits an invite URL for a slug that doesn't exist or was deleted:** Task 3's loader must render a graceful 404 page, not a JS error or blank screen. → pinned to Task 3.

---

# Week 0 — Dec 22 · Setup (already done ✓)

Repo scaffolded, design doc committed, GitHub pushed. Baseline commit: `2aa69ff`.

---

# Week 1 — Dec 22 to Dec 29 · Foundation + multi-tenant plumbing

## Task 1: Copy wedding codebase + set up Netlify project

**Files:**
- Create: `src/index.html`, `src/js/app.js`, `src/css/theme.css`, `src/assets/*` (copied from `C:\Users\anime\Desktop\wedding\`)
- Create: `netlify.toml` at repo root
- Create: `.gitignore` at repo root

**Interfaces:**
- Produces: a working copy of the existing wedding app at `src/`, still hardcoded to Mitali-Animesh for now.

- [x] **Step 1:** Copied full wedding deploy bundle (`data/invites/save-the-date/deploy/*`) into `saathphere/src/` — gives us the invite at root + planner at `/planner/` working day one. 10 MB, removed the embedded `.zip` artifact.
- [x] **Step 2:** `netlify.toml` written at repo root: `publish = "src"`, `functions = "netlify/functions"`, `/:slug/` and `/:slug/planner/` redirects (dormant until Task 3), `[functions]` esbuild bundler, security headers (X-Frame-Options, Referrer-Policy, Permissions-Policy), `immutable` cache on `/assets/*`.
- [x] **Step 3:** `.gitignore` written: `.env*`, `node_modules/`, `*.zip`, `.netlify/`, IDE + OS noise, `.superpowers/` for executor ledger scratchpad.
- [x] **Step 4:** Netlify project `saathphere` created, linked to `Animesh16991/saathphere`, production branch `v1-implementation` (will flip to `main` once v1 ready — ledgered ruling). Project visibility flipped to Public to disable Netlify's default basic-auth gate.
- [x] **Step 5: Verified** — `https://saathphere.netlify.app/` HTTP 200 + title "Mitali & Animesh — Wedding Invitation". `https://saathphere.netlify.app/planner/` HTTP 200 (passcode gate renders). Multi-tenant slug routes (`/:slug/`) stay dormant because config loader doesn't exist yet (ships Task 3).
- [x] **Step 6: Commit** — `2f35dad` on branch `v1-implementation`, pushed to GitHub.

---

## Task 2: Create new Supabase project + schema migration

**Files:**
- Create: `supabase/migrations/001_schema.sql`

**Interfaces:**
- Produces: new Supabase project (separate from the frozen wedding project `mihauijfzmvasqwhmdmm`). Tables: `weddings`, `rsvps`, `wishes`, `master_guests`, `rooms`. Storage bucket `saathphere-photos`. Foreign keys all cascade on `wedding_id` delete.

- [ ] **Step 1:** Create a new Supabase project named `saathphere-prod` in `us-west-1`. Record the project URL + anon key in a local `.env` file (git-ignored).
- [ ] **Step 2:** Write `supabase/migrations/001_schema.sql` with these tables (full column lists in spec Section 9):
  - `weddings(id UUID PK, slug text UNIQUE, bride_name, groom_name, bride_side, groom_side, main_event_start_date, main_event_end_date, reception_date, main_venue_name, main_venue_address, main_venue_map_url, reception_venue_name, reception_venue_address, reception_venue_map_url, check_in_date, check_in_time, check_out_date, check_out_time, owner_email, owner_phone, owner_user_id UUID references auth.users, passcode_hash, theme, ceremony_preset, ceremonies_json jsonb, contacts_json jsonb, plan text default 'pro', razorpay_order_id, razorpay_payment_id, paid_at timestamptz, status text default 'draft', created_at timestamptz default now(), updated_at timestamptz default now())`
  - `rsvps(id UUID PK, wedding_id UUID FK cascade, …same columns as current rsvps table)`
  - `wishes(id UUID PK, wedding_id UUID FK cascade, …same columns)`
  - `master_guests(id UUID PK, wedding_id UUID FK cascade, name, side, bucket, heads, attendingJabalpur bool, attendingReception bool, travelMode, ticketStatus, flightTrainNo, arrivalDate, arrivalTime, travelDetails, cabAssigned, room, status, phone, city, notes, supabaseId text, created_at)`
  - `rooms(id UUID PK, wedding_id UUID FK cascade, type, number, check_in, check_out, guests, heads, notes)`
- [ ] **Step 3:** Create Supabase Storage bucket `saathphere-photos`, public read, anon INSERT with content-type allowlist (`image/jpeg,image/png,image/webp,image/heic,video/mp4`) and 10 MiB per-file limit.
- [ ] **Step 4:** Apply via Supabase SQL editor (or `supabase db push` if CLI installed).
- [ ] **Step 5: Verify** — in SQL editor, run `SELECT * FROM weddings;` → expects 0 rows, no error. Run `\dt` equivalent to confirm all 5 tables exist. Try `INSERT INTO rsvps (wedding_id, first_name) VALUES ('<non-existent>', 'x');` → expects FK violation.
- [ ] **Step 6: Commit** — `git add supabase/migrations/001_schema.sql && git commit -m "Supabase schema: weddings + per-wedding child tables"`.

---

## Task 3: RLS policies + config loader

**Files:**
- Create: `supabase/migrations/002_rls.sql`
- Create: `src/js/config-loader.js`
- Modify: `src/js/app.js`, `src/index.html`

**Interfaces:**
- Consumes: Task 2's schema.
- Produces: `loadWeddingBySlug(slug: string): Promise<WeddingConfig | null>` in `config-loader.js`. Returns the weddings row or `null` if not found or status ≠ 'paid'. All other DB reads/writes get scoped by `wedding_id` via RLS.

- [ ] **Step 1:** Write `supabase/migrations/002_rls.sql` with policies:
  - `weddings`: anon SELECT only `WHERE status = 'paid'` (public rows), authenticated UPDATE only `WHERE owner_user_id = auth.uid()`.
  - `rsvps`: anon INSERT (any wedding), anon SELECT/UPDATE only `WHERE wedding_id = request.header('X-Wedding-Id')::uuid` OR via signed URL.
  - `wishes`, `master_guests`, `rooms`: same scoping pattern.
  - Storage `saathphere-photos`: anon INSERT only to `<wedding_id>/*` path; public SELECT; 10 MiB cap; content-type allowlist from Task 2 Step 3.
- [ ] **Step 2:** Apply RLS migration via SQL editor.
- [ ] **Step 3:** Write `src/js/config-loader.js`: `async function loadWeddingBySlug(slug)` fetches `GET /rest/v1/weddings?slug=eq.<slug>&status=eq.paid&select=*` using the anon key. Returns the single row or `null`.
- [ ] **Step 4:** Modify `src/js/app.js` top-of-file:
  - Parse slug from `window.location.pathname` (first segment after `/`).
  - If slug present: `const config = await loadWeddingBySlug(slug); if (!config) renderNotFound(); else bootWithConfig(config);`
  - If no slug: redirect to `/` (landing page, built in Task 12).
- [ ] **Step 5:** Replace every hardcoded string in `src/js/app.js` and `src/index.html` with `config.*` lookups. Map (existing → new):
  - `'Mitali & Animesh'` → `config.bride_name + ' & ' + config.groom_name`
  - `'Vijan Mahal'` → `config.main_venue_name`
  - `'Jabalpur'` → derived from `config.main_venue_address`
  - Event list → `config.ceremonies_json`
  - Contact numbers → `config.contacts_json`
- [ ] **Step 6:** Build minimal 404 page template in `src/index.html` — shown by `renderNotFound()`.
- [ ] **Step 7: Verify (covers Review Focus #5):**
  - Insert a test row into `weddings` with `slug='testcouple-2027', status='paid', bride_name='Test', groom_name='Couple', main_venue_name='Test Hall', ...`.
  - Open `https://saathphere.netlify.app/testcouple-2027/` → confirms "Test & Couple" + "Test Hall" render.
  - Open `https://saathphere.netlify.app/does-not-exist/` → confirms graceful 404 page, NOT a JS error or blank page.
- [ ] **Step 8: Verify (covers Review Focus #4):** curl POST a 20 MB random file to the storage bucket → expects 400/413 response.
- [ ] **Step 9: Commit** — `git add supabase/ src/js/config-loader.js src/js/app.js src/index.html && git commit -m "Multi-tenant config loader + RLS + 404 fallback"`.

---

## Task 4: Theme preset system (CSS variable swap)

**Files:**
- Modify: `src/css/theme.css`
- Modify: `src/js/app.js`

**Interfaces:**
- Consumes: `config.theme` from Task 3 (one of `crimson-gold`, `teal-rose`, `forest-ivory`, `blush-navy`).
- Produces: `applyTheme(themeName: string): void` function — sets a `data-theme` attribute on `<html>`, CSS picks up matching variable overrides.

- [ ] **Step 1:** In `src/css/theme.css`, keep existing `:root` variables as the `crimson-gold` default. Add three sibling blocks:
  - `[data-theme="teal-rose"] { --forest: #0F6B6B; --gold: #D97285; … }`
  - `[data-theme="forest-ivory"] { --forest: #2C5F2D; --gold: #CDB580; … }`
  - `[data-theme="blush-navy"] { --forest: #1A2B5F; --gold: #E4A5A8; … }`
- [ ] **Step 2:** Write `applyTheme(themeName)` in `app.js` boot — called from `bootWithConfig(config)` before any render.
- [ ] **Step 3: Verify** — change `testcouple-2027`'s `theme` column via SQL to each of 4 values, reload page, confirm color shift.
- [ ] **Step 4: Commit** — `git add src/css/theme.css src/js/app.js && git commit -m "Theme preset system (4 CSS-var presets)"`.

---

## Task 5: Ceremony preset library

**Files:**
- Create: `src/js/ceremony-presets.js`

**Interfaces:**
- Produces: `CEREMONY_PRESETS: Record<string, CeremonyEvent[]>` exported as a module-level constant. Keys: `hindu`, `sikh`, `muslim`, `christian`, `interfaith`, `custom` (empty array).

- [ ] **Step 1:** Write `src/js/ceremony-presets.js` exporting the constant. Hindu preset = the 7 events already in current wedding app's `defaultData().eventsList`. Sikh = 4 events (Milni, Anand Karaj, Langar, Reception). Muslim = 3 events (Mangni, Nikah, Walima). Christian = 3 events (Rehearsal Dinner, Ceremony, Reception). Interfaith = Hindu+Christian combined; Custom = `[]`.
- [ ] **Step 2:** Modify `bootWithConfig(config)` to merge `config.ceremonies_json ?? CEREMONY_PRESETS[config.ceremony_preset]` as the events list.
- [ ] **Step 3: Verify** — flip `testcouple-2027.ceremony_preset` through `'sikh'`, `'muslim'`, `'christian'`, confirm the Events tab reflects the right ceremonies.
- [ ] **Step 4: Commit** — `git add src/js/ceremony-presets.js src/js/app.js && git commit -m "Ceremony preset library (6 presets)"`.

---

# Week 2 — Dec 30 to Jan 5 · Signup wizard + payment (test mode)

## Task 6: Signup wizard (5 steps, static HTML + JS)

**Files:**
- Create: `src/signup/index.html`
- Create: `src/signup/wizard.js`

**Interfaces:**
- Consumes: Task 3's Supabase anon key; Task 5's ceremony presets.
- Produces: a client-side wizard that collects all `weddings` row fields except payment columns. On Step 5 "Pay", hands off to Task 7's `createOrder()`.

- [ ] **Step 1:** Write `src/signup/index.html` — 5 steps rendered as a single page with `.step.active` visibility. Step 1: basics (names, dates, phone, email). Step 2: venues (address text inputs + optional Google Maps URL — no API needed for v1). Step 3: ceremonies (preset dropdown pulling from `CEREMONY_PRESETS`, editable table). Step 4: style (theme buttons × 4, slug preview). Step 5: review + Pay button.
- [ ] **Step 2:** Write `src/signup/wizard.js` with client-side validation (required fields, email regex, phone non-empty, dates in future, slug 3–40 chars `[a-z0-9-]`). Progress saved to `sessionStorage` on each step change.
- [ ] **Step 3:** On final Pay click, call `createOrder({ ...formData })` (Task 7).
- [ ] **Step 4: Verify** — walk through all 5 steps manually; confirm sessionStorage persists across refresh; confirm back-button returns to the correct step.
- [ ] **Step 5: Commit** — `git add src/signup/ && git commit -m "5-step signup wizard (client-side, pre-payment)"`.

---

## Task 7: Razorpay Orders Netlify Function (TEST mode)

**Files:**
- Create: `netlify/functions/create-order.js`
- Create: `.env.example`

**Interfaces:**
- Consumes: Razorpay test keys from env (`RAZORPAY_TEST_KEY_ID`, `RAZORPAY_TEST_KEY_SECRET`).
- Produces: `POST /.netlify/functions/create-order` — body `{ formData }`, returns `{ razorpay_order_id, amount, currency, draft_wedding_id }`. Also writes a `weddings` row with `status='draft'` and empty payment columns.

- [ ] **Step 1:** Write `netlify/functions/create-order.js`:
  - Validate incoming `formData` server-side (same rules as Task 6 — never trust client).
  - Generate slug: lowercase + hyphenate `bride_name-groom_name-year`; check `weddings.slug` uniqueness; on collision append `-2`, `-3`.
  - `INSERT INTO weddings (…) VALUES (…) RETURNING id` with `status='draft'`.
  - Call Razorpay `POST /v1/orders` with `amount=299900` (paise), `currency=INR`, `receipt=<wedding_id>`.
  - Return `{ razorpay_order_id, amount: 299900, currency: 'INR', wedding_id }`.
- [ ] **Step 2:** Write `.env.example` with placeholders for all keys the plan touches. Add `RAZORPAY_TEST_KEY_ID`, `RAZORPAY_TEST_KEY_SECRET`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY` (Resend set up in Task 9).
- [ ] **Step 3:** Set the env vars in the Netlify project dashboard. Get test keys from Razorpay (signup-free via test account at `dashboard.razorpay.com/signup`).
- [ ] **Step 4: Verify (covers Review Focus #1 + #2):**
  - `curl -X POST <netlify-url>/.netlify/functions/create-order -d '<valid payload>'` → expects 200 + `razorpay_order_id` starting with `order_`.
  - Run twice in parallel with the same slug-generating names → expects second to return slug with `-2` suffix (no 500).
  - `SELECT * FROM weddings WHERE status='draft';` → shows the draft row.
- [ ] **Step 5: Commit** — `git add netlify/functions/create-order.js .env.example && git commit -m "Razorpay orders endpoint (test mode) + draft wedding row"`.

---

## Task 8: Razorpay checkout on wizard Step 5 + webhook

**Files:**
- Modify: `src/signup/wizard.js`
- Modify: `src/signup/index.html`
- Create: `netlify/functions/razorpay-webhook.js`

**Interfaces:**
- Consumes: Task 7's `create-order` response.
- Produces: on successful payment, `weddings` row is updated to `status='paid'`, `paid_at=now()`, `razorpay_payment_id=<id>`.

- [ ] **Step 1:** In `src/signup/index.html`, add Razorpay's checkout script tag: `<script src="https://checkout.razorpay.com/v1/checkout.js"></script>`.
- [ ] **Step 2:** In `wizard.js` Pay handler: call `create-order`, then `new Razorpay(options).open()` with handler calling `verifyPayment()`.
- [ ] **Step 3:** Write `netlify/functions/razorpay-webhook.js`:
  - Verify Razorpay signature using HMAC-SHA256 with webhook secret.
  - On `payment.captured` event: `UPDATE weddings SET status='paid', paid_at=now(), razorpay_payment_id=? WHERE razorpay_order_id=?`.
  - Then call Resend to send confirmation email (set up in Task 9, stub for now).
- [ ] **Step 4:** Configure webhook URL in Razorpay dashboard pointing to `/.netlify/functions/razorpay-webhook`. Enable `payment.captured` event.
- [ ] **Step 5: Verify** — use Razorpay test card `4111 1111 1111 1111` to complete a test payment in the wizard; confirm `weddings.status` flips to `'paid'` within 30 s.
- [ ] **Step 6: Commit** — `git add src/signup/ netlify/functions/razorpay-webhook.js && git commit -m "Razorpay checkout + webhook (test mode)"`.

---

## Task 9: Email OTP login (Supabase Auth) + Resend confirmation emails

**Files:**
- Create: `src/login/index.html`
- Create: `src/login/login.js`
- Create: `netlify/functions/send-confirmation.js`

**Interfaces:**
- Consumes: Supabase Auth.
- Produces: owner can log in at `/login` via email OTP; magic link lands them on `/<slug>/planner/`.

- [ ] **Step 1:** Enable Supabase Auth → Email Provider → OTP mode (not magic-link) in Supabase dashboard. Set redirect URL whitelist to `saathphere.netlify.app/*`.
- [ ] **Step 2:** Write `src/login/index.html` — two-step form: email → OTP code → session stored in `localStorage`.
- [ ] **Step 3:** Write `src/login/login.js` — uses `supabase.auth.signInWithOtp({ email })` then `supabase.auth.verifyOtp({ email, token, type: 'email' })`. On success, look up `weddings.slug WHERE owner_email = user.email`, redirect to `/<slug>/planner/`.
- [ ] **Step 4:** Modify `src/js/app.js` planner-gate: if `window.location.pathname` ends in `/planner/` or `/planner`, check `supabase.auth.getUser()` and `owner_email` match. Redirect to `/login` if not.
- [ ] **Step 5:** Write `netlify/functions/send-confirmation.js` — called from Task 8's webhook on `payment.captured`. Uses Resend API to email `{ owner_email }` with their site URL (`saathphere.com/<slug>/`) and a one-time login link.
- [ ] **Step 6:** Sign up at `resend.com`, get API key, add to Netlify env.
- [ ] **Step 7: Verify (covers Review Focus #3):**
  - Complete a wizard+payment → confirmation email arrives in Resend's "sent" log.
  - Click link → lands at `/login?email=...` prefilled → enter OTP → arrives at `/<slug>/planner/`.
  - Open `/testcouple-2027/planner/` without logging in → expects redirect to `/login`.
  - For the fallback-reset: document the manual-reset SOP in `docs/ops/account-recovery.md` (name + phone + payment-ref check → support-mediated email change via SQL). No code; process only.
- [ ] **Step 8: Commit** — `git add src/login/ netlify/functions/send-confirmation.js docs/ops/ && git commit -m "Email OTP owner login + Resend confirmations"`.

---

## Task 10: WhatsApp fallback in OTP flow

**Files:**
- Modify: `src/login/login.js`
- Create: `netlify/functions/send-whatsapp-otp.js` (stub for v1)

**Interfaces:**
- Consumes: `weddings.owner_phone`.
- Produces: at login, user can click "Email didn't arrive — send to WhatsApp" link.

- [ ] **Step 1:** For v1, the WhatsApp OTP is a **manual click-to-chat**: it opens `wa.me/+91<SUPPORT_NUMBER>?text=OTP%20request%20for%20<owner_email>` and asks Animesh to manually forward the OTP from Supabase. Real automated WhatsApp OTP is v1.5 (needs Meta Cloud API).
- [ ] **Step 2:** `send-whatsapp-otp.js` is a placeholder returning a `wa.me` URL with the support number pre-filled.
- [ ] **Step 3: Verify** — click "send to WhatsApp" fallback → opens WhatsApp Web/mobile with the right pre-filled text to the support number.
- [ ] **Step 4: Commit** — `git add src/login/login.js netlify/functions/send-whatsapp-otp.js && git commit -m "WhatsApp OTP fallback (manual click-to-chat for v1)"`.

---

# Week 3 — Jan 6 to Jan 14 · Landing, polish, freeze prep

## Task 11: Printable invite PDF integration

**Files:**
- Modify: `src/js/app.js` (reuse the existing printable logic from `wedding/data/invites/printable/`)
- Modify: `src/index.html` (expose "Download Printable" button)

**Interfaces:**
- Consumes: `config.*` (names, dates, venues, theme).
- Produces: a client-side-generated PDF via `jsPDF` matching the chosen theme.

- [ ] **Step 1:** Copy the printable invite template from `C:\Users\anime\Desktop\wedding\data\invites\printable\index.html` into `src/js/printable.js` as a reusable renderer.
- [ ] **Step 2:** Rewire it to use `config.*` instead of hardcoded Mitali-Animesh strings.
- [ ] **Step 3:** Theme the printable's accent colours by reading the same CSS variables from Task 4.
- [ ] **Step 4:** Expose "🖨️ Download printable invite" button on the owner Dashboard tab.
- [ ] **Step 5: Verify** — click the button for `testcouple-2027` → PDF downloads with their names/dates/venues and correct accent colour.
- [ ] **Step 6: Commit** — `git add src/js/printable.js src/js/app.js src/index.html && git commit -m "Themed printable invite PDF integration"`.

---

## Task 12: Landing page (both doors)

**Files:**
- Create: `src/landing/index.html` (served at `/`)
- Create: `src/landing/landing.css`
- Create: `src/landing/landing.js` (currency detection)
- Modify: `netlify.toml` to serve `landing/` at `/` and keep `/<slug>/` routing

**Interfaces:**
- Produces: marketing landing page at `saathphere.com/` with "I'm a couple" CTA → `/signup`, "I'm a planner" CTA → `/planner-waitlist`.

- [ ] **Step 1:** Write `landing/index.html` — hero ("Your wedding, your site, your way"), 3-slide feature strip (RSVP automation, logistics dashboard, Hindu-wedding FAQ), 3 testimonial placeholders (filled post-Jan-25 from Animesh's own wedding), FAQ accordion, two CTAs: "I'm a couple — Start now" and "I'm a planner — Join waitlist".
- [ ] **Step 2:** Write `landing/landing.js` currency detector: if `Intl.DateTimeFormat().resolvedOptions().timeZone` does NOT start with `Asia/`, show `₹2,999 (~$35, billed in INR)` next to the CTA. Else show just `₹2,999`.
- [ ] **Step 3: Verify (covers Review Focus #2):**
  - Chrome DevTools → Sensors → Timezone = `America/New_York` → reload `/` → confirms `(~$35, billed in INR)` note visible.
  - Reset to `Asia/Kolkata` → confirms Indian-only `₹2,999` text.
- [ ] **Step 4: Commit** — `git add src/landing/ netlify.toml && git commit -m "Marketing landing page + currency-aware pricing"`.

---

## Task 13: Planner waitlist email capture

**Files:**
- Create: `src/planner-waitlist/index.html`
- Create: `netlify/functions/planner-waitlist.js`
- Modify: Supabase schema → add `planner_waitlist(email, note, created_at)` table (ad-hoc, no RLS beyond anon INSERT)

**Interfaces:**
- Produces: `/planner-waitlist` page with email + "what weddings/year" field; writes to `planner_waitlist` table.

- [ ] **Step 1:** Add the `planner_waitlist` table via a small migration `supabase/migrations/003_planner_waitlist.sql`.
- [ ] **Step 2:** Write `src/planner-waitlist/index.html` — one-screen form, friendly copy ("The planner tier ships ~Aug 2027. Drop your email, be first.").
- [ ] **Step 3:** Write `netlify/functions/planner-waitlist.js` — POST handler inserts into the table.
- [ ] **Step 4: Verify** — fill form → confirm row appears in SQL.
- [ ] **Step 5: Commit** — `git add src/planner-waitlist/ netlify/functions/planner-waitlist.js supabase/migrations/003_planner_waitlist.sql && git commit -m "Planner v2 waitlist capture"`.

---

## Task 14: Pricing + FX-clarity copy on landing + checkout

**Files:**
- Modify: `src/landing/index.html` (FX-clarity microcopy)
- Modify: `src/signup/index.html` Step 5 (confirmation of INR billing)

**Interfaces:**
- No code interface — copy only. Pins Review Focus #2.

- [ ] **Step 1:** Below the `~$35` note on landing: one line in muted type — "Charged in Indian Rupees; your card issuer handles the FX conversion (typically 1–3% markup, hidden by your bank)."
- [ ] **Step 2:** On wizard Step 5 (Review + Pay), for non-Asia IPs show the same note above the Pay button.
- [ ] **Step 3: Verify** — same DevTools timezone trick; confirm copy appears in both places.
- [ ] **Step 4: Commit** — `git add src/landing/index.html src/signup/index.html && git commit -m "FX-clarity microcopy on landing + checkout"`.

---

## Task 15: ToS + Privacy static pages

**Files:**
- Create: `src/legal/terms.html`
- Create: `src/legal/privacy.html`

**Interfaces:**
- Produces: `/terms` and `/privacy` pages linked from footer.

- [ ] **Step 1:** Pick a ToS/Privacy template from Termly / LawTrust (~₹3,000 line-item in spec Section 12). Insert into static HTML pages.
- [ ] **Step 2:** Add the explicit refund clause (7-day full refund, data-export after, free date changes) from spec Section 14.1 Q3 verbatim.
- [ ] **Step 3:** Link from landing-page footer + signup wizard Step 5 (required checkbox).
- [ ] **Step 4: Verify** — pages load; signup Step 5 blocks "Pay" until the checkbox is ticked.
- [ ] **Step 5: Commit** — `git add src/legal/ src/signup/ src/landing/index.html && git commit -m "ToS + Privacy pages + refund clause + signup checkbox"`.

---

## Task 16: Integration smoke test (3 dummy weddings end-to-end)

**Files:** none (ops task).

**Interfaces:** none.

- [ ] **Step 1:** Fresh browser session. Sign up as dummy couple #1 using test card. Complete wedding setup. Upload 5 photos. Add 10 dummy guests. Submit test RSVPs. Verify guest view updates within 30 s.
- [ ] **Step 2:** Repeat with dummy #2 using a different theme + ceremony preset.
- [ ] **Step 3:** Repeat with dummy #3 picking `custom` ceremonies.
- [ ] **Step 4:** Confirm all 3 weddings are fully isolated (no data bleed between slugs). Specifically: dummy #1's RSVPs don't show under dummy #2's planner.
- [ ] **Step 5:** Run through Review Focus checklist one more time — slug collision, FX copy, OTP dual-channel, upload size cap, 404 fallback.
- [ ] **Step 6: Commit** — write findings log at `docs/ops/2026-01-14-smoke-test.md`. `git add docs/ops/ && git commit -m "End-to-end smoke test with 3 dummy weddings"`.

---

## Task 17: Pre-wedding snapshot

**Files:**
- Modify: `README.md` (status + current commit hash)

**Interfaces:** none.

- [ ] **Step 1:** Update `README.md` with current commit hash, feature inventory, and "next steps post-wedding" section.
- [ ] **Step 2:** Tag the commit as `v1-pre-wedding`.
- [ ] **Step 3: Verify** — `git log --oneline` shows the tag; `README.md` reflects reality.
- [ ] **Step 4: Commit + push tag** — `git add README.md && git commit -m "v1 pre-wedding snapshot" && git tag -a v1-pre-wedding -m "Snapshot before Animesh's wedding Jan 22-25" && git push origin main --tags`.

**📅 Jan 21–28: build pause** while Animesh is at his wedding + immediate recovery. Nothing in `saathphere/` can affect the live wedding app — they're independent.

---

# Phase 2 — Feb 10 to Feb 25 · Production enablement (`[FEB-BLOCKED]`)

Tasks below **require** brother's Pvt Ltd to be registered. Do not start before Pvt Ltd exists.

## Task 18: Switch Razorpay to live mode + International Payments activation `[FEB-BLOCKED]`

**Files:**
- Modify: Netlify env vars

- [ ] **Step 1:** Brother completes Razorpay KYC with Pvt Ltd documents (PAN, CIN, bank account proof).
- [ ] **Step 2:** Request International Payments activation ticket in Razorpay dashboard.
- [ ] **Step 3:** Swap `RAZORPAY_TEST_KEY_ID` + `RAZORPAY_TEST_KEY_SECRET` for live keys in Netlify env.
- [ ] **Step 4: Verify** — a ₹10 test real payment from your own Indian card → succeeds → settles to brother's bank in 2 days.
- [ ] **Step 5: Verify (international)** — once Int'l Payments is active, try a USD test from a US card → succeeds → settles in INR.
- [ ] **Step 6: Commit** — no code change; just operational note in `docs/ops/go-live-checklist.md`.

---

## Task 19: Soft-launch with 5 engaged friends/cousins `[FEB-BLOCKED after Task 18]`

- [ ] **Step 1:** Email 10 engaged friends/cousins with 2027 weddings; offer free access (`COUSINS2027` 100% off code).
- [ ] **Step 2:** Walk each through signup personally (phone or screenshare); observe where they stumble.
- [ ] **Step 3:** Collect feedback in `docs/ops/soft-launch-feedback.md` — group fixes into "ship before public launch" vs "v1.5 backlog".
- [ ] **Step 4:** Apply "ship before public launch" fixes in a separate branch; merge to main.
- [ ] **Step 5: Verify** — all 5 soft-launch sites are live, usable; at least 3 testimonials captured for the landing page.
- [ ] **Step 6: Commit** — soft-launch log + any patches, `git commit -m "Soft-launch patches + feedback log"`.

---

## Task 20: Public launch kit `[FEB-BLOCKED after Task 19]`

- [ ] **Step 1:** Record the 90-second "I built this for my own wedding" reel using footage from Jan 22–25. Cross-post to Instagram + LinkedIn.
- [ ] **Step 2:** Draft launch posts for r/ABCDesis, r/IndianWedding, 3 NRI Facebook groups. Hold for brother's post approval.
- [ ] **Step 3:** Set up a small ad budget (₹10K Reddit + ₹5K Instagram) targeting NRI zip codes + Indian-wedding-planning subreddits.
- [ ] **Step 4: Verify** — all posts live, ads running, at least one organic signup within 72 hours.
- [ ] **Step 5: Commit** — add `docs/ops/launch-postmortem.md` 1 week after launch with the first-week metrics.

---

## Task 21: Wedding archive & takedown (post-wedding keepsake)

**Files:**
- Create: `C:\Users\anime\Desktop\wedding-archive-2027\` — a durable local keepsake folder.
- No changes inside `saathphere/`.

**Interfaces:** none (operational).

Preserve Animesh + Mitali's wedding site as a personal memento and free up the Netlify slot. Does not touch `saathphere/`.

- [ ] **Step 1: Export Supabase data snapshot.** Open the frozen `mihauijfzmvasqwhmdmm` project → SQL editor → `COPY (SELECT * FROM rsvps) TO STDOUT WITH CSV HEADER;` and same for `wishes`, `photos` metadata. Save all three as CSVs under `wedding-archive-2027/data/`.
- [ ] **Step 2: Download the Supabase Storage photos bucket.** Via the Supabase Storage dashboard → bulk download `wedding-photos/` → unzip to `wedding-archive-2027/photos/`.
- [ ] **Step 3: Full-site static snapshot.** Run `wget --mirror --convert-links --page-requisites --no-parent https://mitali-animesh-wedding.netlify.app/` from `wedding-archive-2027/`. Produces a browsable offline copy that works without the Supabase backend.
- [ ] **Step 4: Save a PDF keepsake.** Print the invite page + RSVP results summary to PDF; save as `wedding-archive-2027/invite-and-stats.pdf`.
- [ ] **Step 5: Code snapshot.** Copy `C:\Users\anime\Desktop\wedding\` → `wedding-archive-2027/code/` as a frozen source archive.
- [ ] **Step 6: Netlify takedown (optional, owner's call).** When ready, in Netlify dashboard → `mitali-animesh-wedding` project → Settings → Danger zone → Archive or Delete. URL stops resolving.
- [ ] **Step 7: Supabase pause/delete (optional).** Pause the project (free) or delete (permanent). Pausing keeps data recoverable for 90 days.
- [ ] **Step 8: Verify** — open `wedding-archive-2027/index.html` locally → confirms the site renders offline from the mirror. Open a sample photo + CSV → confirms the data is readable.
- [ ] **Step 9: Commit** — no code commit needed; add a single note to `docs/ops/wedding-archive.md` in the Saathphere repo recording the archive date + location.

---

---

# Dependency Graph (summary)

```
Task 1  ─┐
Task 2  ─┴─▶ Task 3  ─▶ Task 4  ─▶ Task 5
                         │
                         ├─▶ Task 6  ─▶ Task 7  ─▶ Task 8
                         │                         │
                         │                         ▼
                         │              Task 9 ─▶ Task 10
                         │
                         └─▶ Task 11
Task 3  ─▶ Task 12 ─▶ Task 13 ─▶ Task 14 ─▶ Task 15 ─▶ Task 16 ─▶ Task 17
                                                                  │
                                                                  ▼
                                                   [ Jan 15 freeze · wedding Jan 22-25 ]
                                                                  │
                                                                  ▼
                                                    [FEB] Task 18 ─▶ Task 19 ─▶ Task 20
                                                                  │
                                                                  ▼
                                                   [ Mid-March public launch ]
                                                                  ·
                                                                  ·  (independent of Saathphere, anytime)
                                                                  ▼
                                                   Task 21: Wedding archive & takedown
```

---

# Weekly Milestones Summary

| Week | Tasks | Deliverable |
|------|-------|-------------|
| **Week 1** (Dec 22–29) | 1–5 | Multi-tenant shell: config loads by slug, themes + presets work, test wedding renders at `/testcouple-2027/` |
| **Week 2** (Dec 30–Jan 5) | 6–10 | Signup wizard + Razorpay test-mode payment + email OTP login + confirmation emails |
| **Week 3** (Jan 6–20) | 11–17 | Printable PDF + landing page + waitlist + legal pages + smoke test + pre-wedding snapshot |
| **📅 Jan 21–28** | — | Wedding + immediate recovery — no coding (independent apps, nothing shared, nothing to risk) |
| **Phase 2** (Feb 10–25) | 18 | Razorpay live mode + International Payments (requires Pvt Ltd) |
| **Phase 3** (Feb 25–Mar 5) | 19 | Soft launch to 5 friends; apply quick-fix patches |
| **Phase 4** (Mar 5–15) | 20 | Public launch kit → Reddit + Instagram + first organic signups |
| **Post-wedding** (anytime) | 21 | Archive wedding site/data as keepsake + take down live Netlify project |

---

*End of implementation plan. 21 tasks: ~3 weeks of part-time build + ~5 weeks of post-wedding operational runway + a lightweight archive step that can happen any time after Jan 25. Approval opens the executor path.*
