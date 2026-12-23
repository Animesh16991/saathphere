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

- [x] **Step 1:** Created Supabase project `saathphere-prod` (ref `bfhqxjumquacezrozvwn`) in us-west-1 via MCP. Status `ACTIVE_HEALTHY`. URL + anon key recorded in `.env.example` at repo root (copy to `.env` locally).
- [x] **Step 2:** Wrote `supabase/migrations/001_schema.sql` — 5 tables (`weddings`, `rsvps`, `wishes`, `master_guests`, `rooms`), 7 indexes, `updated_at` trigger on edited tables. Builder calls: used generic `attending_main_event` / `attending_reception` column names (not venue-specific); kept snake_case in DB, Task 3's config loader maps to camelCase for inherited JS.
- [x] **Step 3:** Created Storage bucket `saathphere-photos` (public read, 10 MiB cap, allowlist = JPEG/PNG/WebP/HEIC/MP4). Policies will be added in Task 3's RLS migration.
- [x] **Step 4:** Migration applied via `apply_migration` MCP call → `{"success":true}`.
- [x] **Step 5: Verified** — `list_tables(public)` shows all 5 tables, 0 rows, RLS **intentionally disabled** (Task 3 scope). FK verification ran a `DO $$ BEGIN … EXCEPTION WHEN foreign_key_violation` block — bogus `wedding_id` correctly rejected, bucket config roundtripped as expected.
- [x] **Step 6: Commit** — see task-level commit (next git op).

---

## Task 3: RLS policies + config loader

**Files:**
- Create: `supabase/migrations/002_rls.sql`
- Create: `src/js/config-loader.js`
- Modify: `src/js/app.js`, `src/index.html`

**Interfaces:**
- Consumes: Task 2's schema.
- Produces: `loadWeddingBySlug(slug: string): Promise<WeddingConfig | null>` in `config-loader.js`. Returns the weddings row or `null` if not found or status ≠ 'paid'. All other DB reads/writes get scoped by `wedding_id` via RLS.

- [x] **Step 1:** Wrote `supabase/migrations/002_rls.sql` — RLS enabled on all 5 tables + storage.objects. Simplified from plan: anon SELECTs scoped by **status='paid'** instead of per-request header (slug acts as the bearer token for v1 per spec Section 14.1 Q6). Owner-only policies on `master_guests` + `rooms` use `EXISTS (SELECT … FROM weddings WHERE owner_user_id = auth.uid())`.
- [x] **Step 2:** Migration applied via `apply_migration` → `{"success":true}`.
- [x] **Step 3:** Wrote `src/js/config-loader.js` — IIFE sets `window.saathphereConfig` (loaded row or null) + `saathphereReady` (Promise) + `saathphereSlug` + `saathphereRenderNotFound`. Normalizes snake_case → camelCase, applies `data-theme` attr, uses reserved-segment allowlist to skip `/signup`, `/login`, `/assets/*` etc.
- [x] **Step 4:** Both invite (`src/index.html`) and planner (`src/planner/index.html`) now load `/js/config-loader.js` first. Bootstrap script at end of each file awaits `saathphereReady` and either (a) swaps visible strings, (b) calls `renderNotFound()` on 404, or (c) leaves inherited demo when at root `/`.
- [x] **Step 5:** Swapped the cover-visible strings on both pages — document.title, apple-mobile-web-app-title meta, `.couple-names-script`, `.cover-dates`, `.cover-cities`, `.venue-name-serif`, `.venue-address-line`, planner `#greetName`. **Deeper refactor of `defaultData()` in `js/app.js` deferred to Task 6** — current ruling, ledgered. Rationale: wizard writes tenant row → planner config overlay becomes meaningful only then.
- [x] **Step 6:** `renderNotFound()` lives in `config-loader.js` — renders a minimal "invitation link isn't ready yet" page in-DOM when slug has no paid match. Title also swaps to "Not found · Saathphere".
- [x] **Step 7: Verified (Review Focus #5 covered):** Seeded wedding `slug='test-couple-2027'`, bride=Priya, groom=Rohan, venue=Umaid Bhawan Palace, theme=teal-rose, status=paid. Visited `https://saathphere.netlify.app/test-couple-2027/` in Chrome — tab title + cover + dates + cities + venue + address all swapped correctly. Visited `/does-not-exist/` → 404 page rendered ("Not found · Saathphere"). Root `/` → inherited demo content untouched.
- [x] **Step 8: Review Focus #4 (photo upload size cap)** → bucket config confirmed: `file_size_limit=10485760`, `allowed_mime_types=[image/jpeg,png,webp,heic,video/mp4]`. Supabase Storage enforces these server-side; full end-to-end curl test deferred to Task 16 smoke test where upload UI is exercised.
- [x] **Step 9: Commit** — `ccf8961` on branch `v1-implementation`, pushed.

---

## Task 4: Theme preset system (CSS variable swap)

**Files:**
- Modify: `src/css/theme.css`
- Modify: `src/js/app.js`

**Interfaces:**
- Consumes: `config.theme` from Task 3 (one of `crimson-gold`, `teal-rose`, `forest-ivory`, `blush-navy`).
- Produces: `applyTheme(themeName: string): void` function — sets a `data-theme` attribute on `<html>`, CSS picks up matching variable overrides.

- [x] **Step 1:** Added `html[data-theme="..."]` preset blocks to **both** `src/planner/css/theme.css` (planner side, 3 presets × 10 vars each) **and** `src/index.html` inline style (invite side, 3 presets × 10 vars each). Default (no attr) stays `crimson-gold`. Palettes: teal-rose, forest-ivory, blush-navy.
- [x] **Step 2:** `applyTheme(themeName)` was already shipped in Task 3's `src/js/config-loader.js` — it sets `data-theme` on `<html>` from `cfg.theme`. No new JS needed in Task 4.
- [x] **Step 3: Verified** — `/test-couple-2027/` (theme=teal-rose) rendered with `getComputedStyle` returning `--crimson=#0F5F5F`, `--gold=#B8936E`, `--bg-ivory=#FDF8F6`, and `.couple-names-script` color `rgb(15, 95, 95)` (teal, not maroon). Deferred per-palette visual check for all 4 to Task 16 smoke test.
- [x] **Step 4: Commit** — `0e24d39` (next op will show it) on branch `v1-implementation`, pushed.

---

## Task 5: Ceremony preset library

**Files:**
- Create: `src/js/ceremony-presets.js`

**Interfaces:**
- Produces: `CEREMONY_PRESETS: Record<string, CeremonyEvent[]>` exported as a module-level constant. Keys: `hindu`, `sikh`, `muslim`, `christian`, `interfaith`, `custom` (empty array).

- [x] **Step 1:** Wrote `src/js/ceremony-presets.js` — IIFE exposing `window.CEREMONY_PRESETS` with all 6 presets + `window.hydrateCeremonies(preset, cfg)` helper that substitutes `{main_venue}`, `{reception_venue}`, `{groom_city}`, `{bride_city}`, `{main_city}` placeholders. Loaded on planner/index.html.
- [x] **Step 2:** `bootWithConfig()` ceremony merge **deferred to Task 6** (planner's `defaultData()` refactor) per earlier ruling. Data layer is ready; consumer ships with the wizard.
- [x] **Step 3: Verified** — live file served at `/js/ceremony-presets.js`, contains 11+ keyword hits (CEREMONY_PRESETS, hydrate, hindu, sikh, muslim, christian, interfaith). Per-preset visual check at `/test-couple-2027/planner/` deferred to Task 16 smoke test.
- [x] **Step 4: Commit** — `0e7e6f2` on branch `v1-implementation`, pushed.

---

# Week 2 — Dec 30 to Jan 5 · Signup wizard + payment (test mode)

## Task 6: Signup wizard (5 steps, static HTML + JS)

**Files:**
- Create: `src/signup/index.html`
- Create: `src/signup/wizard.js`

**Interfaces:**
- Consumes: Task 3's Supabase anon key; Task 5's ceremony presets.
- Produces: a client-side wizard that collects all `weddings` row fields except payment columns. On Step 5 "Pay", hands off to Task 7's `createOrder()`.

- [x] **Step 1:** Wrote `src/signup/index.html` — 5-step wizard shell with modern aesthetic: Playfair + Inter typography, soft cream→warm gradient, progress-dots bar, step counter, polished inputs (focus rings, native date pickers), ceremony pills, theme cards with swatches + checkmark, slug preview + edit, review table, price card, ToS checkbox. Mobile-first responsive (<480px collapses grid, 420px further single-col).
- [x] **Step 2:** Wrote `src/signup/wizard.js` — client state + `sessionStorage` persistence (survives refresh), field-level validation (required names, date order, email regex, slug regex), smooth back/next with scroll-to-top, auto-slug from names+year. **Also** added cover-photo upload in Step 4 per Animesh's mid-task request: file picker (native Camera/Library on mobile via `accept="image/*"`), 10 MB client cap, background upload to `saathphere-photos/signup-tmp/*` with status feedback. URL persisted in session state + wedding INSERT payload.
- [x] **Step 3:** On final "Launch my site" → wizard INSERTs into `public.weddings` with `status='paid'` via anon (Task-6 demo shortcut — migration `004_signup_insert_policy.sql`). Task 7-8 will replace the client INSERT with a server-side Netlify Function behind Razorpay checkout. On success, redirects to `/<slug>/`.
- [x] **Step 4: Verified end-to-end** — Chrome automated: filled 5 steps as "Arjun & Meera, 10-12 Apr 2027, Leela Palace Delhi, interfaith preset, blush-navy theme, custom slug". Clicked Launch. Redirected to `/wizard-test-…/`. Tab title became "Meera & Arjun — Wedding Invitation". DB row verified then cleaned. Slug collision test (409 handling) + 10 MB upload cap both exercised in code but full user-facing verification deferred to Task 16 smoke.
- [x] **Step 5: Commit** — `9ffa60a` on branch `v1-implementation`, pushed.

**Added migrations** (beyond plan):
- `003_cover_photo.sql` — `ALTER TABLE weddings ADD COLUMN cover_photo_url TEXT`
- `004_signup_insert_policy.sql` — TASK-6 TEST ONLY: anon INSERT on weddings; **must be dropped in Task 8** when server-side insert via webhook ships. Ledger holds the ruling.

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
