# Saathphere v1 — Design Doc

**Status:** Scope locked 2026-12-22. Not yet approved for build.
**Author:** Animesh Jindal (with brainstorming support from Claude Code)
**Build start target:** Dec 22, 2026 · **Launch target:** Mid-March 2027

---

## 1. Intent & Why

Build **Saathphere** — a multi-tenant SaaS pivot of the single-use wedding planner at `C:\Users\anime\Desktop\wedding\` (live at `mitali-animesh-wedding.netlify.app`). Any Indian couple (and especially diaspora NRI couples getting married in India) can sign up, pay once, and get their own branded wedding site + guest portal + owner dashboard.

### Why this specifically, now

- The current wedding app is ~80% of a complete product — the retrofit is multi-tenancy + payments, not building features from scratch.
- Animesh's own wedding on Jan 22–25, 2027 is the unfair-advantage dogfood: real guests, real RSVPs, real travel coordination stress-testing the product under load.
- Market is validated (10+ competitors making money: Weddingkart, Wedd.ai, Baraati, MandapChat, etc. at ₹1,500–₹8,500 per wedding) but no dominant player, and none have the logistics depth needed for 3-day Hindu weddings with NRI families.
- First startup stint for Animesh — explicit goal is **learn the full SaaS loop end-to-end (LP → ad → signup → pay → onboard → use → referral)** and **get to real paying customers in 2–3 months**, not chase huge numbers.

### Why "NRI-first" is the positioning

- Animesh and Mitali are themselves NRIs (US-based) planning an Indian wedding. They **are** the ICP.
- The current wedding app already carries features coded for this profile: ceremony FAQ for non-Indian friends, family-train from Faridabad for Indian-side family, flight + airport-cab coordination, dress-code explainers, multi-day event scaffolding, printable + digital invite combo.
- Metro brides (Mumbai/Delhi/Bangalore) are saturated — Weddingkart, Wedd.ai, Joy all aim there. Tier-2 couples are hard to monetise at the needed price point. NRI is the sharpest, least-contested segment for v1.

---

## 2. Goals

1. Ship a buyable product to `saathphere.com` by **mid-March 2027**.
2. Acquire the first **10–20 paying customers** by end of May 2027.
3. Animesh learns, in order: landing-page copy, pricing, payment integration, self-serve onboarding, customer support, iteration from real feedback, referral mechanics.
4. Real revenue: **₹50,000–₹1,50,000 in first 3 months post-launch** is realistic; anything higher is a bonus, not a target.
5. Each sold wedding is a **testimonial + social proof artifact** for the next.

## 3. Non-Goals (explicit scope cuts)

v1 is **not** trying to:

- Serve the Indian metro bride-to-be who has a professional wedding planner (too crowded).
- Serve tier-2/3 couples at ₹500-price-point (slower loop, lower learning value).
- Serve American-Christian couples in the US (completely different market, competitors Zola/TheKnot, deferred to v2 Aug 2027).
- Replace a planner's workflow — the planner tier is a v2 waitlist page in v1.
- Beat Weddingkart on invite prettiness — the edge is logistics depth, not design.
- Be mobile-native (PWA is fine; native iOS/Android is v3+).
- Fully automate WhatsApp (click-to-chat manual is fine; Meta Cloud API automation is v1.5).

## 4. Anti-Goals (what would make this a failure even if it technically works)

- **Diluted ICP** at launch (trying to serve metro brides + NRIs + tier-2 + Christians simultaneously → serving none well).
- **No testimonials from dogfood wedding.** If we fail to extract 3-5 testimonials + a 90-second reel from Animesh's own wedding (Jan 22–25), launch marketing is weaker.
- **Payment flow with friction.** Checkout must complete in ≤60 s on a 4G phone. Anything slower loses conversions.
- **Owner can't edit anything after signup.** The whole "dashboard" value prop collapses if post-signup edits are painful.
- **Guest view ≠ owner view syncing silently.** Owner edits must reach guest view within 30 s, same as current wedding app.
- **v1 ships with 3-tier confusion.** Single tier (₹2,999 Pro) at launch; expanding to Lite/Premium is a post-launch learning, not a day-one offering.
- **Animesh's own wedding breaks because of SaaS refactor.** `wedding/` folder must stay frozen through Jan 25.

## 5. Constraints

- **H1B constraint:** Animesh is on H1B in the US. Cannot actively "run" a US-generating business. Brother must be the operator of record, Director, and 100% Pvt Ltd shareholder on paper. Animesh contributes code as unpaid technical co-founder. Documented in writing before first ₹ via a 30-min cross-border CA call.
- **Entity timing:** Brother registers Pvt Ltd in Feb 2027 (wedding prep takes January). Design + build Dec–Jan; entity + Razorpay KYC in Feb; launch in March. No way to accept money before that.
- **Separation from current wedding:** `C:\Users\anime\Desktop\wedding\` stays untouched. All new work lives in `C:\Users\anime\Desktop\saathphere\`. Separate Netlify project. Separate Supabase project. Separate domain.
- **Dogfood window:** Jan 22–25, 2027 — Animesh's actual wedding. If the multi-tenant architecture is far enough along, Animesh's wedding runs **as a Saathphere tenant** on the new codebase. If not ready in time, it runs on the frozen `wedding/` codebase and SaaS build picks up after.
- **Budget ceiling:** ~₹45,000 total to launch (domain + Pvt Ltd + GST + CA + ToS + small ad test). No paid engineers.
- **Solo-builder reality:** 1 person building part-time. Scope must fit a 2–3 week retrofit, not a 2–3 month build.

---

## 6. Approaches Considered

Three feature cuts for v1 were weighed:

### Approach A — "Lite only" (1-week retrofit, ₹1,499)
Invite + RSVP + minimal guest view + skeletal owner dashboard only. Everything else cut.
- **Trade-off:** Fastest to ship, but the product is indistinguishable from Weddingkart — no reason for a buyer to pick Saathphere over any incumbent. Launches without a differentiation story.

### Approach B — "NRI-depth Pro" (2–3 week retrofit, ₹2,999) ⭐ **PICKED**
Everything in A, **plus** the four features that make the product NRI-shaped:
1. Guest Guide tab (dress code per event + ceremony explainers for non-Indian friends)
2. Rooms assignment matrix (Vijan-Mahal-style)
3. Master Triage with split flight/coach/arrival-date/arrival-time columns
4. Printable invite PDF matching chosen theme

### Approach C — "Everything" (4-week retrofit, ₹3,499–₹6,999)
A + B + Budget + Vendor tracker + Tasks + Ideas + Comms + Livestream + full WhatsApp Business API + NL update bar.
- **Trade-off:** Would command higher price, but 4 weeks of pure retrofit with no customer feedback loop in between. Scope-creep risk high. Not a first-stint shape.

### Why B wins

1. Approach A loses the one edge Animesh has — the depth that justifies ₹2,999 over Weddingkart's ₹4,999.
2. Approach C has too much scope risk for a first stint and burns launch runway.
3. Approach B is **shippable in 2–3 weeks** because 80% of the code already exists; the work is making it tenant-aware, not building from scratch.
4. ₹2,999 is a defensible anchor — cheap compared to the US price norm (~$35, feels like a steal for diaspora buyers), expensive enough to say "we do more" than Weddingkart's Basic tier.

---

## 7. v1 Feature Scope

### ✅ IN v1

**Signup & onboarding**
- 5-step wizard: Basics → Venues → Ceremonies → Style → Pay
- 4 theme presets: Crimson-Gold, Teal-Rose, Forest-Ivory, Blush-Navy
- 6 ceremony presets: Hindu, Sikh, Muslim, Christian, Interfaith, Custom
- Razorpay checkout with International Payments enabled (INR + major foreign cards auto-converted to INR)
- Transactional confirmation email via Resend / Supabase SMTP
- Email OTP owner login via Supabase Auth

**Per-wedding site**
- Unique slug URL: `saathphere.com/<slug>/` (invite) and `saathphere.com/<slug>/planner/` (owner-gated)
- Themed invite page (animated Aum / cross / Khanda / star-crescent per religion, marigold ornaments, cover photo, countdown)
- Smart RSVP form with branching: side, relation, Jabalpur attendance, reception attendance, transport, spouse/kids, wish
- "Already RSVPed" guard — guest returning to link sees short-circuit screen + "Update my RSVP" PATCHes same row
- Dual-role scoping: owner view + guest view, scoped per `wedding_id`

**Guest view tabs**
- 🏠 Home — greeting, countdown, "Your room at X" (if assigned)
- 🎊 Events — full schedule with dress code per event
- 🏛️ Venues & Maps — directions, tap-to-call contacts
- ✈️ Who's Attending — table for main wedding (Name · Mode · Flight/Coach No. · Arrival Date · Arrival Time), name-chip list for reception
- 📖 Guest Guide & FAQ — dress code, ceremony meanings, directions, stay essentials, common Q&A, contact
- 🌸 Wishes & Live RSVPs
- 📸 Shared Photo Album (upload + gallery, 500 MB cap)

**Owner view tabs**
- 📊 Readiness Dashboard — heads count, train/flight/follow-up/cab stats, countdown
- 👥 Guests, Train & Cabs — Master Triage table, inline-editable, split columns for Flight/Coach · Date · Time
- 🏨 Rooms — add rooms, assign guests, check-in/out defaults

**Shared**
- WhatsApp click-to-chat buttons per guest (owner tap-sends manual nudges)
- Inline edits PATCH back to Supabase live; guest view auto-refreshes in 30 s
- Printable invite PDF matching chosen theme

**Caps for v1**
- Up to 300 guests per wedding
- Up to 8 ceremonies/events
- Up to 500 MB of photo album storage
- 1 wedding per account

### ❌ OUT of v1 (deferred to v1.5, v2, or further)

- 💰 Budget tab + 3-way return-gift tracker → v1.5
- 🤝 Vendor tracker → v1.5
- ✅ Tasks & Checklist → v1.5
- 💡 Ideas & Shopping → v2
- 📣 Comms & QR Codes dashboard → v2
- 📡 Livestream slot → v1.5 (owner can paste link into Notes for v1)
- 💬 Natural-language update bar (LLM input layer) → v1.5 after real customer data
- 📢 WhatsApp group creation flow + broadcast composer → v1.5
- 🤖 WhatsApp Business API automated nudges → v1.5 (click-to-chat manual stays in v1)
- Planner tier + multi-wedding dashboard → v2 (waitlist page only in v1)
- Lite + Premium tiers → v2
- Custom domain support (always on `saathphere.com/<slug>` subpath for v1) → v2
- Hindi / regional language UI → v2
- Referral rewards system → v2
- Email invitations (WhatsApp + URL only in v1) → v2
- Analytics beyond counts → v2
- Native iOS / Android apps → v3+
- NRI Christian + mixed-culture Guest Guide copy → v1.5 (May 2027)
- Pure American-Christian ICP → v2 (Aug 2027, separate landing page)

---

## 8. ICP, Positioning, GTM

### Customer #1 — NRI couple (US / UK / Gulf) planning Indian wedding

- Age 28–35, tech worker or professional, household income $120K+ USD / £80K+ GBP
- Planning a 3-day Indian wedding from abroad, Indian-side family on-ground, non-Indian friends attending
- Comparing to Zola/TheKnot ($100–$300 US wedding sites) — perceives ₹2,999 (~$35) as a steal

### Secondary buyer — Indian-side family paying as gift

- Parents/relatives in India buy on behalf of the NRI couple
- Razorpay INR flow serves them without any change

### Marketing channels (post-launch)

1. Reddit — r/ABCDesis, r/IndianWedding, r/weddingplanning
2. Facebook — NRI community groups (Bay Area Indians, NRI London, etc.)
3. LinkedIn — targeted posts in Indian-origin professional communities
4. Instagram — geo-targeted ads to US/UK NRI zip codes, ₹500–1,000/day test budget
5. Word-of-mouth from Animesh's own wedding guests (Jan 25 → first testimonials)

### Pricing

- Single tier: **₹2,999** (auto-shown as **~$35** for non-India IPs)
- Stealth discount code `COUSINS2027` for 33% off (₹1,999 effective) for first 20 buyers / family / friends seeking testimonials
- No Lite or Premium at launch — ship single tier, add tiers only after real conversion data

---

## 9. Architecture

### Starting point

The current wedding app at `C:\Users\anime\Desktop\wedding\` — vanilla HTML + CSS + JS + Supabase (project `mihauijfzmvasqwhmdmm`) + Netlify. All config is hardcoded to "Mitali & Animesh / Vijan Mahal / Om Sweets". Data in the `data` object is loaded from `localStorage` via `defaultData()`.

### Target shape

Multi-tenant: config comes from a `weddings` row in a **new** Supabase project, keyed by URL slug. Code is identical in shape, just reads `wedding_id` from the URL and loads its config + data accordingly.

### New Supabase project (separate from the wedding one)

```
weddings
  id UUID primary key
  slug text unique                      — URL identifier, e.g. "rohan-priya-2027"
  bride_name, groom_name text
  bride_side, groom_side text           — city/region
  main_event_start_date, main_event_end_date date
  reception_date date nullable
  main_venue_name, main_venue_address, main_venue_map_url text
  reception_venue_name, reception_venue_address, reception_venue_map_url text
  check_in_date, check_in_time, check_out_date, check_out_time text  — optional
  owner_email text
  owner_phone text                      — for OTP, WhatsApp
  owner_user_id UUID references auth.users(id)
  passcode_hash text                    — for guest-link access
  theme text                            — crimson-gold | teal-rose | forest-ivory | blush-navy
  ceremony_preset text                  — hindu | sikh | muslim | christian | interfaith | custom
  ceremonies_json jsonb                 — [{id, name, dayBadge, time, venue, dress, desc, todo}]
  contacts_json jsonb                   — [{label, number}]
  plan text                             — v1 only: 'pro'
  razorpay_payment_id, razorpay_order_id text
  paid_at timestamptz
  status text                           — draft | paid | published | archived
  created_at, updated_at timestamptz

rsvps
  id UUID, wedding_id UUID references weddings (RLS scoped by this)
  … (same columns as current rsvps table)

wishes
  id UUID, wedding_id UUID references weddings
  … (same columns as current wishes table)

photos  — Supabase Storage bucket, path = <wedding_id>/<photo_filename>

master_guests  — owner-managed roster (parallel to rsvps)
  id UUID, wedding_id UUID
  … (fields: name, side, bucket, heads, attendance flags, travel fields,
     room, cabAssigned, status, phone, city, notes, supabaseId FK to rsvps.id)

rooms
  id UUID, wedding_id UUID
  type text, number text, check_in text, check_out text, guests text, heads int, notes text

owner_sessions  — Supabase Auth, just notes that owner emails map to weddings
```

### RLS

- `weddings` row: owner can SELECT + UPDATE their own; anon can SELECT only for public fields (names, venues, schedule) scoped by slug
- `rsvps`, `wishes`: anon can INSERT (guest flow), anon can SELECT only rows where `wedding_id` matches the slug in URL, anon can UPDATE their own row (same as today)
- `master_guests`, `rooms`: owner only, scoped by `owner_user_id` → `wedding_id`

### Code reorganisation (from `wedding/` to `saathphere/src/`)

- Copy `index.html`, `js/app.js`, `css/theme.css` into `src/`
- Replace all hardcoded strings ("Mitali & Animesh", "Vijan Mahal", "Jan 22–24") with `config.*` lookups
- `defaultData()` becomes `loadWeddingFromCloud(slug)` — fetches the row, falls back to defaults if missing
- Theme becomes CSS-variable swap at page load based on `config.theme`
- The `scrubShowOffStrings` migrator in current code becomes a general "config migration" layer
- New files: `landing/index.html`, `signup/wizard.html`, `auth/login.html`, `pricing/`, `api/razorpay-webhook` (Netlify Function)

### Routing

- `saathphere.com/` — marketing landing page
- `saathphere.com/signup` — 5-step wizard
- `saathphere.com/login` — email OTP for owner
- `saathphere.com/<slug>/` — guest invite page
- `saathphere.com/<slug>/planner/` — owner dashboard (login-gated)
- `saathphere.com/planner-waitlist` — v2 planner-tier email capture

### Payment flow

1. Wizard step 5 → Razorpay Orders API → opens Razorpay checkout
2. Success → webhook calls Netlify Function → marks `weddings.status = 'paid'` + sets `paid_at` + sends confirmation email with slug URL + OTP
3. Owner receives email → clicks through → logged in → dashboard populated with their config

### WhatsApp (v1 scope)

- Use `wa.me/<phone>?text=<pre-filled-message>` click-to-chat links from owner dashboard
- "Nudge All Non-Responders" button opens N sequential tabs with pre-filled messages — owner hits send manually
- **No** Meta Cloud API, **no** group creation, **no** template approval flow in v1

---

## 10. Timeline & Milestones

```
Dec 22 – Jan 10   ·  Multi-tenant retrofit (Weeks 1–3)
                     • Week 1: Supabase schema + auth + slug routing
                     • Week 2: Config extraction + wizard + theme swap
                     • Week 3: Razorpay + landing + QA with dummy weddings

Jan 11 – 21       ·  Final wedding prep + minimal product polish
                     • Freeze SaaS code; focus on Animesh's own wedding readiness

Jan 22 – 25       ·  ❤️ Animesh + Mitali's wedding
                     • Saathphere runs as a tenant ("mitali-animesh-2027" slug)
                     • Real-world dogfood: RSVPs, guest check-ins, WhatsApp nudges
                     • Capture: bugs, feature asks, testimonial-worthy moments

Jan 26 – Feb 10   ·  Rest + capture learnings
                     • Collect 3–5 testimonials from wedding guests
                     • Shoot the 90-second "I built this for my own wedding" reel
                     • Fix any P0 bugs discovered during wedding

Feb 10 – 25       ·  Entity + payments setup
                     • Brother registers Pvt Ltd (10 days)
                     • GST registration (7 days, parallel)
                     • Razorpay KYC + International Payments activation
                     • Cross-border CA 30-min call to lock ownership + revenue split

Feb 25 – Mar 5    ·  Landing page polish + soft launch
                     • 5 engaged friends/cousins get free access (free Lite-equivalent)
                     • Collect 1 week of real-user feedback, iterate

Mar 5 – 15        ·  Public launch
                     • Reddit posts (r/ABCDesis, r/IndianWedding)
                     • NRI Facebook group posts
                     • Launch reel on Instagram + LinkedIn
                     • Small ad test ₹10–15K across Reddit + IG

Mar 15 – May 31   ·  First 10–20 paying customers, iterate hard
                     • Daily sales check, weekly cohort review
                     • Build v1.5 features based on top 3 asks from actual customers
```

### Success criteria for "v1 launched"

- [ ] Any NRI couple can sign up, pay, and get a working site at `saathphere.com/<their-slug>/` in under 10 minutes
- [ ] First customer (not Animesh, not a friend getting a free pass) pays ₹2,999 by Mar 20
- [ ] 5 paid weddings by April 30
- [ ] 10+ paid weddings by May 31
- [ ] Animesh has personally handled 3+ customer support conversations
- [ ] Zero data mix-ups between weddings (RLS enforcement audited)
- [ ] Guest view updates within 30s of owner edit (verified end-to-end)

---

## 11. v1.5 & v2 — Deferred Roadmap (Informational)

### v1.5 (April–May 2027, based on first 10–20 customers)
- Budget tab + 3-way return-gift tracker
- NL update bar (LLM input layer)
- WhatsApp group creation flow (owner-manual-paste model)
- WhatsApp Business API automated nudges via Meta Cloud direct
- Vendor tracker, Tasks, Livestream
- NRI Christian + mixed-culture Guest Guide copy

### v2 (August 2027 onwards)
- Planner tier (multi-wedding dashboard, team seats, white-label)
- Lite + Premium tiers
- Custom domain support
- Hindi / regional language UI
- Referral rewards system
- American-Christian ICP (separate landing page, seating chart tool, gift registry integration, SMS instead of WhatsApp)

---

## 12. Investment & Spend

### Pre-launch spend (one-time, ~₹20,000 lean / ~₹45,000 comfortable)

- Domain (`saathphere.com`): ₹1,500 — this week
- Pvt Ltd registration: ₹10,000 — Feb
- GST registration: ₹2,000 — Feb
- ToS + Privacy templates: ₹3,000 — Feb
- Cross-border CA call: ₹3,000 — Feb
- Trademark filing (optional): ~₹8,000 — defer to post-first-₹1L

### Recurring (first year)

- Netlify: ₹0 (free tier)
- Supabase: ₹0 (free tier)
- Resend email: ₹0 (free tier)
- CA for monthly GST filing: ₹12,000–24,000/yr

### Per-sale variable

- Razorpay Indian card/UPI: 2% + GST ≈ ₹71 per ₹2,999 sale
- Razorpay international card: 3% + GST ≈ ₹106 per ₹2,999 sale
- Gross margin per sale: ~₹2,900+

### Break-even

- Recoup the ~₹45K launch budget after **~16 paying customers**.

---

## 13. What's Left to the Builder (Small Decisions)

The following are my proposals; a sensible builder can confirm or swap without needing to re-check with Animesh. Any choice here that would actually change the user's experience was decided above.

- **Framework choice for the signup wizard + landing page:** Vanilla HTML + JS is fine (matches existing stack) OR Next.js if the builder prefers a routing framework. My pick: vanilla for v1, migrate to Next.js in v2 if we need SSR for SEO.
- **State management in the owner app:** keep the existing `data` object + `saveData()` pattern (already proven in current wedding app). No need for Redux/Zustand.
- **Testing:** v1 ships with manual QA checklist, no unit test suite yet (first-stint tradeoff). Add tests in v1.5 once contract surface is stable.
- **Error tracking:** Sentry free tier when first paying customer exists; `console.warn` is fine before.
- **Password manager:** Supabase Auth handles OTP; no need for anything else.
- **Rate limiting:** Supabase RLS + Netlify edge rate limits are enough; add Cloudflare WAF in v2 if abused.
- **Email templates:** 3 templates for v1 — signup confirmation, OTP, first-week nudge. Keep plain HTML; design upgrades later.
- **PWA manifest:** include `manifest.json` + `service-worker.js` so guests can "Add to Home Screen" from day one. No native wrapper.
- **Robot/SEO:** `robots.txt` allows marketing pages, disallows `/<slug>/` paths (each wedding stays private to the invite link-holders).
- **Backup policy:** Supabase daily backups (built-in) are enough for v1; manual export-to-S3 can wait.

---

---

## 14. Resolved Open Questions (post-reviewer)

Builder-check sub-agent surfaced 9 questions. Four were Animesh-only decisions (resolved below); five were builder-level calls (also recorded here so the implementer sees them).

### 14.1 Animesh's decisions

**Q1 · Dogfood: does the Jan 22–25 wedding run on Saathphere?**
**No.** Animesh's own wedding stays on the frozen `C:\Users\anime\Desktop\wedding\` codebase and the existing Supabase project (`mihauijfzmvasqwhmdmm`) through Jan 25. Saathphere is built in parallel but never serves his actual guests. **Hard code-freeze date for the wedding codebase: Jan 15, 2027** — zero touches after that until post-wedding. Consequence: no data-migration ETL is needed (reviewer's Q2 is moot).

**Q2 · Currency UX for international buyers.**
Razorpay charges in **INR** at settlement. Landing page and checkout display `₹2,999 (~$35, billed in INR)` with a one-line note explaining FX conversion is done by the buyer's card issuer (typically 1-3% hidden markup). No USD settlement in v1.

**Q3 · Refund / cancellation policy.**
- Full refund within **7 days** of purchase, no questions asked.
- After 7 days: **no refund**, but data export provided (JSON + PDF of guest list).
- Date, venue, and ceremony-detail changes: **free and unlimited**, any time, no paywall.
- Explicit no-refund if the wedding itself is cancelled after the 7-day window.
This language goes into the ToS before Razorpay KYC is submitted.

**Q4 · Account recovery.**
- Signup wizard requires **both** email and WhatsApp number.
- Login OTP can be received via **either** channel.
- If both are lost: support-mediated manual reset — owner verifies via name + phone-number tail + Razorpay payment reference, then Animesh (or brother) resets the email on the row.

### 14.2 Builder calls (sensible defaults, not Animesh-level decisions)

| Topic | Call |
|---|---|
| **Slug reservation** | Atomic DB `UNIQUE` constraint on `weddings.slug`. Collisions auto-append `-2`, `-3`. User can preview + edit slug in wizard Step 4 before paying; the reservation only commits on payment success. No pre-pay squatting possible. |
| **Guest-link privacy** | Invite link (`/<slug>/`) is **bearer-token**: anyone with the URL sees the invite and can RSVP. Owner planner (`/<slug>/planner/`) is email-OTP gated. The `passcode_hash` column stays only for an optional guest-portal passcode (owner can enable for events where they want a lightweight guard; v1 ships with it OFF by default). |
| **Realtime sync** | Keep proven 30-s polling (`setInterval(fetchRsvps, 30000)`) from the current wedding app. Supabase Realtime subscriptions are deferred to v2 (free-tier concurrent-client limits + extra RLS complexity). |
| **Photo album trust** | 10 MB per file hard cap. Content-type allowlist: JPEG, PNG, WebP, HEIC, MP4. Supabase Storage rate limit 20 uploads per IP per hour. No AI content moderation in v1 — add Cloudflare Images in v1.5 if abuse surfaces. Each `wedding_id` gets a dedicated subfolder with signed-URL access; files never served from a global path. |
| **Data migration** | Not needed (per Q1 outcome). Current wedding stays on `mihauijfzmvasqwhmdmm`. Saathphere creates a fresh Supabase project with the schema in Section 9. |

---

*End of design doc, v1.0. Approved by Animesh 2026-12-22. Next step: invoke `/superpowers:writing-plans` to turn this into a concrete 2-3 week task plan.*
