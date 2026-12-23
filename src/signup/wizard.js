// Saathphere signup wizard — 5-step client-side flow.
//
// Collects all fields for a `weddings` row (except payment columns), persists
// progress to sessionStorage so refreshes don't lose data, and on "Launch"
// writes the row directly to Supabase in Task-6 demo mode (status='paid').
//
// Task 7 will replace the final write with a Netlify-Function Razorpay order
// flow (draft → payment → webhook flips to paid).

(function () {
  'use strict';

  var SUPABASE_URL      = 'https://bfhqxjumquacezrozvwn.supabase.co';
  var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJmaHF4anVtcXVhY2V6cm96dnduIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5ODEzMDEsImV4cCI6MjExMzU1NzMwMX0.lB6xisBxsZdG7FApk__vRAEET0PmFqUHp_Pk-KK9iq8';

  var STORAGE_KEY  = 'saathphere.signup.v1';
  var STEP_COUNT   = 5;
  var currentStep  = 1;
  var state = {
    groomName: '', brideName: '',
    mainStart: '', mainEnd: '', receptionDate: '',
    ownerPhone: '', ownerEmail: '',
    mainVenue: '', mainAddr: '', mainMap: '',
    recVenue: '',  recAddr: '',
    ceremonyPreset: 'hindu',
    theme: 'crimson-gold',
    slug: '',
    coverPhotoUrl: ''                  // set after Storage upload in Step 4
  };
  // File object — NOT persisted to sessionStorage (binary too large); the
  // upload happens the moment the user picks it so the URL is ready by Step 5.
  var pendingPhotoFile = null;

  // ------------------------------------------------------------- persistence
  function loadState() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      Object.keys(state).forEach(function (k) { if (p[k] != null) state[k] = p[k]; });
      if (typeof p.step === 'number' && p.step >= 1 && p.step <= STEP_COUNT) currentStep = p.step;
    } catch (e) {}
  }
  function saveState() {
    try {
      var payload = Object.assign({}, state, { step: currentStep });
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
  }

  // --------------------------------------------------------------- rendering
  function renderProgress() {
    var host = document.getElementById('progress');
    var html = '';
    for (var i = 1; i <= STEP_COUNT; i++) {
      var cls = i < currentStep ? 'done' : (i === currentStep ? 'active' : '');
      html += '<div class="progress-dot ' + cls + '"></div>';
    }
    host.innerHTML = html;
    document.getElementById('stepNow').textContent = currentStep;
  }

  function showStep(n) {
    currentStep = n;
    document.querySelectorAll('.step').forEach(function (el) {
      el.classList.toggle('active', Number(el.getAttribute('data-step')) === n);
    });
    renderProgress();
    saveState();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (n === 3) renderCeremonyPreview();
    if (n === 4) { renderSlugPreview(); }
    if (n === 5) renderReview();
    if (n === 1 || n === 5) setCurrencyForLocale();
  }

  // -------------------------------------------------------- field collection
  function collectStep(n) {
    if (n === 1) {
      state.groomName    = val('groomName');
      state.brideName    = val('brideName');
      state.mainStart    = val('mainStart');
      state.mainEnd      = val('mainEnd');
      state.receptionDate = val('receptionDate');
      state.ownerPhone   = val('ownerPhone');
      state.ownerEmail   = val('ownerEmail');
    } else if (n === 2) {
      state.mainVenue = val('mainVenue');
      state.mainAddr  = val('mainAddr');
      state.mainMap   = val('mainMap');
      state.recVenue  = val('recVenue');
      state.recAddr   = val('recAddr');
    } else if (n === 4) {
      var edited = val('slugEdit').trim();
      if (edited) state.slug = slugify(edited);
      else        state.slug = autoSlug();
    }
    saveState();
  }

  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }

  // -------------------------------------------------------------- validation
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateStep(n) {
    showErr('');
    if (n === 1) {
      if (!state.groomName) return 'Please enter the groom\'s name.';
      if (!state.brideName) return 'Please enter the bride\'s name.';
      if (!state.mainStart) return 'Please pick the wedding start date.';
      if (!state.mainEnd)   return 'Please pick the wedding end date (same as start if it\'s one day).';
      if (state.mainEnd < state.mainStart) return 'End date must be the same as or after the start date.';
      if (state.receptionDate && state.receptionDate < state.mainStart) return 'Reception date can\'t be before the wedding start.';
      if (!state.ownerPhone) return 'Please add your WhatsApp number — we\'ll use it for important updates.';
      if (!state.ownerEmail || !EMAIL_RE.test(state.ownerEmail)) return 'Please enter a valid email address.';
    } else if (n === 2) {
      if (!state.mainVenue) return 'Please add the main venue name.';
      if (!state.mainAddr)  return 'Please add the main venue address.';
    } else if (n === 4) {
      if (!state.slug || !/^[a-z0-9-]{3,60}$/.test(state.slug)) {
        return 'URL slug must be 3–60 lowercase letters, numbers, or hyphens.';
      }
    } else if (n === 5) {
      if (!document.getElementById('tosCheck').checked) return 'Please accept the Terms and Privacy to continue.';
    }
    return null;
  }

  function showErr(msg) {
    var el = document.getElementById('err');
    if (!msg) { el.classList.remove('show'); el.textContent = ''; return; }
    el.textContent = msg;
    el.classList.add('show');
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // ------------------------------------------------------- navigation events
  window.wizardNext = function () {
    collectStep(currentStep);
    var err = validateStep(currentStep);
    if (err) return showErr(err);
    if (currentStep < STEP_COUNT) showStep(currentStep + 1);
  };
  window.wizardBack = function () {
    collectStep(currentStep);
    showErr('');
    if (currentStep > 1) showStep(currentStep - 1);
  };

  // ------------------------------------------------------------- slug logic
  function slugify(s) {
    return (s || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 60);
  }
  function autoSlug() {
    var year = state.mainStart ? state.mainStart.slice(0, 4) : '';
    var base = slugify((state.groomName || '') + '-' + (state.brideName || ''));
    if (year) base += '-' + year;
    return base || 'our-wedding';
  }
  function renderSlugPreview() {
    var preview = autoSlug();
    document.getElementById('slugPreview').textContent = preview + '/';
    var ed = document.getElementById('slugEdit');
    if (ed && !ed.value) ed.value = preview;
  }

  // --------------------------------------------------- ceremony preset UI
  function renderCeremonyPreview() {
    var preset = state.ceremonyPreset;
    var events = (window.CEREMONY_PRESETS && window.CEREMONY_PRESETS[preset]) || [];
    var host   = document.getElementById('ceremonyPreview');
    if (!events.length) {
      host.innerHTML = '<em>You\'ll build your schedule from scratch inside the planner — perfect if your ceremony flow is non-traditional.</em>';
      return;
    }
    host.innerHTML = events.map(function (ev) {
      return '<div style="margin-bottom:6px;"><strong>' + ev.name + '</strong> · <span style="color:var(--muted);">' + (ev.dayBadge || '') + ' · ' + (ev.time || '') + '</span></div>';
    }).join('');
  }

  // ----------------------------------------------------- theme pill events
  function initPickers() {
    document.querySelectorAll('.ceremony-pill').forEach(function (p) {
      p.addEventListener('click', function () {
        document.querySelectorAll('.ceremony-pill').forEach(function (q) { q.classList.remove('selected'); });
        p.classList.add('selected');
        state.ceremonyPreset = p.getAttribute('data-preset');
        saveState();
        renderCeremonyPreview();
      });
    });
    document.querySelectorAll('.theme-card').forEach(function (c) {
      c.addEventListener('click', function () {
        document.querySelectorAll('.theme-card').forEach(function (q) { q.classList.remove('selected'); });
        c.classList.add('selected');
        state.theme = c.getAttribute('data-theme');
        saveState();
      });
    });
    document.getElementById('slugEdit').addEventListener('input', function (e) {
      state.slug = slugify(e.target.value);
      saveState();
    });
    // Photo picker — preview + background upload to Storage so the URL is
    // ready to attach when the wizard finishes.
    document.getElementById('coverPhotoInput').addEventListener('change', onPhotoPick);
  }

  async function onPhotoPick(e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      document.getElementById('photoStatus').textContent = '⚠ Photo over 10 MB — please pick something smaller.';
      return;
    }
    // Local preview
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = document.getElementById('photoPreview');
      img.src = ev.target.result;
      img.style.display = 'block';
      document.getElementById('photoDropzone').classList.add('has-photo');
    };
    reader.readAsDataURL(file);

    pendingPhotoFile = file;
    state.coverPhotoUrl = '';   // clear stale URL until the new upload completes
    saveState();

    // Background upload to Supabase Storage. Bucket policies (set in Task 3)
    // enforce 10 MiB cap + mime-allowlist, so a bad file just returns 400.
    var dz = document.getElementById('photoDropzone');
    var status = document.getElementById('photoStatus');
    dz.classList.add('uploading');
    status.textContent = 'Uploading your photo…';
    try {
      var ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
      var path = 'signup-tmp/' + Date.now() + '-' + Math.random().toString(36).slice(2, 10) + '.' + ext;
      var res = await fetch(SUPABASE_URL + '/storage/v1/object/saathphere-photos/' + path, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
          'Content-Type': file.type || 'image/jpeg',
          'x-upsert': 'true'
        },
        body: file
      });
      if (!res.ok) {
        throw new Error('HTTP ' + res.status + ' — ' + await res.text());
      }
      state.coverPhotoUrl = SUPABASE_URL + '/storage/v1/object/public/saathphere-photos/' + path;
      saveState();
      status.textContent = '✓ Photo ready';
      status.style.color = 'var(--success)';
    } catch (err) {
      console.warn('photo upload failed', err);
      status.textContent = '⚠ Upload failed — you can continue; the invite will use a default cover for now.';
      status.style.color = 'var(--danger)';
    } finally {
      dz.classList.remove('uploading');
    }
  }

  // ----------------------------------------------------------- hydrate inputs
  function hydrateInputs() {
    Object.keys(state).forEach(function (k) {
      var el = document.getElementById(k);
      if (el && typeof state[k] === 'string') el.value = state[k];
    });
    if (state.ceremonyPreset) {
      document.querySelectorAll('.ceremony-pill').forEach(function (q) { q.classList.toggle('selected', q.getAttribute('data-preset') === state.ceremonyPreset); });
    }
    if (state.theme) {
      document.querySelectorAll('.theme-card').forEach(function (q) { q.classList.toggle('selected', q.getAttribute('data-theme') === state.theme); });
    }
    if (state.slug) document.getElementById('slugEdit').value = state.slug;
    // If a photo was already uploaded earlier in the session, restore preview
    if (state.coverPhotoUrl) {
      var img = document.getElementById('photoPreview');
      img.src = state.coverPhotoUrl;
      img.style.display = 'block';
      document.getElementById('photoDropzone').classList.add('has-photo');
      var st = document.getElementById('photoStatus');
      st.textContent = '✓ Photo ready';
      st.style.color = 'var(--success)';
    }
  }

  // ----------------------------------------------------------- currency UX
  function setCurrencyForLocale() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      var inIndia = /^Asia\/(Kolkata|Calcutta)/.test(tz);
      var fmt   = document.getElementById('priceForeign');
      var note  = document.getElementById('priceNote');
      if (!fmt || !note) return;
      if (inIndia) {
        fmt.textContent = '';
      } else {
        fmt.textContent = '≈ $35 — billed in INR by your bank';
        note.textContent = 'Charged in Indian Rupees; your card issuer handles the currency conversion (typically 1–3% markup, hidden by your bank). ' + note.textContent;
      }
    } catch (e) {}
  }

  // ---------------------------------------------------- Step 5 — review view
  function renderReview() {
    renderSlugPreview();
    var host = document.getElementById('reviewSummary');
    var rows = [
      ['Couple',    (state.brideName || '—') + ' & ' + (state.groomName || '—')],
      ['Wedding',   fmtDate(state.mainStart) + (state.mainEnd && state.mainEnd !== state.mainStart ? ' – ' + fmtDate(state.mainEnd) : '')],
      ['Reception', state.receptionDate ? fmtDate(state.receptionDate) : '—'],
      ['Main venue', state.mainVenue || '—'],
      ['Address',   state.mainAddr || '—'],
      ['Ceremonies', presetLabel(state.ceremonyPreset)],
      ['Theme',     themeLabel(state.theme)],
      ['Your URL',  'saathphere.com/' + (state.slug || autoSlug()) + '/'],
      ['Email',     state.ownerEmail || '—'],
      ['WhatsApp',  state.ownerPhone || '—']
    ];
    host.innerHTML = rows.map(function (r) {
      return '<div class="review-row"><div class="review-label">' + r[0] + '</div><div class="review-value">' + escapeHtml(r[1]) + '</div></div>';
    }).join('');
  }
  function fmtDate(iso) {
    if (!iso) return '—';
    try {
      return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) { return iso; }
  }
  function presetLabel(p) {
    return ({ hindu: 'Hindu', sikh: 'Sikh', muslim: 'Muslim', christian: 'Christian', interfaith: 'Interfaith', custom: 'Custom (built in planner)' })[p] || p;
  }
  function themeLabel(t) {
    return ({ 'crimson-gold': 'Crimson & Gold', 'teal-rose': 'Teal & Rose', 'forest-ivory': 'Forest & Ivory', 'blush-navy': 'Blush & Navy' })[t] || t;
  }
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

  // --------------------------------------------------- FINISH — write to DB
  function randomPasscode() {
    // 8 chars, lowercase + digits, no ambiguous (0/o/l/1) — easy to dictate on phone
    var pool = 'abcdefghjkmnpqrstuvwxyz23456789';
    var out = '';
    var arr = new Uint32Array(8);
    (window.crypto || window.msCrypto).getRandomValues(arr);
    for (var i = 0; i < 8; i++) out += pool[arr[i] % pool.length];
    return out;
  }
  async function sha256(str) {
    var buf = new TextEncoder().encode(str);
    var hash = await crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(hash)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }

  window.wizardFinish = async function () {
    collectStep(currentStep);
    var err = validateStep(5);
    if (err) return showErr(err);

    var btn = document.getElementById('payBtn');
    btn.disabled = true;
    btn.textContent = 'Creating your site…';

    // Generate BOTH passcodes:
    //   owner  → full planner (budget, vendors, tasks)
    //   viewer → lightweight guest-side planner view (schedule, who's attending)
    // Owner uses these until Task 9 ships email OTP. Hashes go to DB;
    // plaintexts appear on the success screen for the owner to save+share.
    var passcode = randomPasscode();
    var viewerPasscode = randomPasscode();
    while (viewerPasscode === passcode) viewerPasscode = randomPasscode();
    var passcodeHash = await sha256(passcode);
    var viewerPasscodeHash = await sha256(viewerPasscode);

    // Build the insert payload matching the weddings schema. Status='paid' is
    // the Task-6 TEST shortcut; Task 7-8 moves this to draft + Razorpay flow.
    var slug = state.slug || autoSlug();
    var contacts = [
      { label: '📱 ' + (state.brideName || 'Bride'),  number: state.ownerPhone || '' },
      { label: '📱 ' + (state.groomName || 'Groom'), number: '' },
      { label: '🏨 Venue Desk', number: '' }
    ];
    var payload = {
      slug:                     slug,
      bride_name:               state.brideName,
      groom_name:               state.groomName,
      main_event_start_date:    state.mainStart,
      main_event_end_date:      state.mainEnd,
      reception_date:           state.receptionDate || null,
      main_venue_name:          state.mainVenue,
      main_venue_address:       state.mainAddr,
      main_venue_map_url:       state.mainMap || null,
      reception_venue_name:     state.recVenue || null,
      reception_venue_address:  state.recAddr  || null,
      owner_email:              state.ownerEmail,
      owner_phone:              state.ownerPhone,
      theme:                    state.theme,
      ceremony_preset:          state.ceremonyPreset,
      contacts_json:            contacts,
      cover_photo_url:          state.coverPhotoUrl || null,
      passcode_hash:            passcodeHash,
      viewer_passcode_hash:     viewerPasscodeHash,
      status:                   'paid',    // Task-6 shortcut; Task 8 webhook will own this
      paid_at:                  new Date().toISOString()
    };

    try {
      var res = await fetch(SUPABASE_URL + '/rest/v1/weddings', {
        method: 'POST',
        headers: {
          'Content-Type':  'application/json',
          'apikey':        SUPABASE_ANON_KEY,
          'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
          'Prefer':        'return=representation'
        },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        var text = await res.text();
        // Duplicate slug → suggest a fix
        if (res.status === 409 || /unique|duplicate/i.test(text)) {
          btn.disabled = false;
          btn.textContent = 'Launch my site →';
          return showErr('That URL is already taken. Try a slightly different slug on the previous step.');
        }
        btn.disabled = false;
        btn.textContent = 'Launch my site →';
        return showErr('We couldn\'t create your site right now. Details: ' + (text || res.status));
      }
      var rows = await res.json();
      var created = Array.isArray(rows) && rows[0] ? rows[0] : null;
      sessionStorage.removeItem(STORAGE_KEY);
      // Show the success screen instead of auto-redirecting — gives the
      // owner a copy of their invite link + planner link + passcode in
      // one place. Auto-redirect had them landing on the guest invite
      // with no way back to the planner.
      showSuccess(created && created.slug ? created.slug : slug, passcode, viewerPasscode);
    } catch (e) {
      btn.disabled = false;
      btn.textContent = 'Launch my site →';
      showErr('Something went wrong on our end. Please try again. (' + (e && e.message || e) + ')');
    }
  };

  // --------------------------------------------- post-signup success screen
  function showSuccess(slug, ownerPasscode, viewerPasscode) {
    var inviteUrl  = window.location.origin + '/' + slug + '/';
    var plannerUrl = window.location.origin + '/' + slug + '/planner/';
    var el = document.getElementById('success');
    el.innerHTML = ''
      + '<div style="text-align:center;margin-bottom:22px;">'
      +   '<div style="font-size:48px;line-height:1;margin-bottom:10px;">🎉</div>'
      +   '<h1 class="step-title">Your wedding site is live</h1>'
      +   '<p class="step-sub" style="margin-bottom:0;">Save these — you\'ll need them to log in.</p>'
      + '</div>'

      + '<div class="success-row">'
      +   '<div class="success-label">💌 Invite link — share with guests on WhatsApp</div>'
      +   '<div class="success-value">'
      +     '<code>' + escapeHtml(inviteUrl) + '</code>'
      +     '<button class="chip" data-copy="' + escapeHtml(inviteUrl) + '">Copy</button>'
      +     '<a class="chip chip-primary" href="' + escapeHtml(inviteUrl) + '" target="_blank">Open ↗</a>'
      +   '</div>'
      + '</div>'

      + '<div class="success-row">'
      +   '<div class="success-label">🎛️ Planner link (both passcodes open this URL)</div>'
      +   '<div class="success-value">'
      +     '<code>' + escapeHtml(plannerUrl) + '</code>'
      +     '<button class="chip" data-copy="' + escapeHtml(plannerUrl) + '">Copy</button>'
      +     '<a class="chip chip-primary" href="' + escapeHtml(plannerUrl) + '" target="_blank">Open ↗</a>'
      +   '</div>'
      + '</div>'

      + '<div class="success-row" style="border-color:var(--accent);background:var(--accent-lt);">'
      +   '<div class="success-label" style="color:var(--accent-dk);">🔑 OWNER passcode — keep PRIVATE</div>'
      +   '<div class="success-value">'
      +     '<code class="passcode-code">' + escapeHtml(ownerPasscode) + '</code>'
      +     '<button class="chip" data-copy="' + escapeHtml(ownerPasscode) + '">Copy</button>'
      +   '</div>'
      +   '<div class="field-sub" style="margin-top:6px;">Full access: edit guests, budget, vendors, rooms. Only you + Mitali should have this.</div>'
      + '</div>'

      + '<div class="success-row">'
      +   '<div class="success-label">👥 GUEST passcode — share with attendees</div>'
      +   '<div class="success-value">'
      +     '<code class="passcode-code" style="color:var(--gold-dark);">' + escapeHtml(viewerPasscode) + '</code>'
      +     '<button class="chip" data-copy="' + escapeHtml(viewerPasscode) + '">Copy</button>'
      +   '</div>'
      +   '<div class="field-sub" style="margin-top:6px;">Lightweight view: schedule, who\'s attending, wishes, photos. No budget or planning tools.</div>'
      + '</div>'

      + '<div class="field-sub" style="margin-top:14px;padding:10px 12px;background:#FFF8E1;border-radius:8px;border:1px solid #FFE082;color:#8B6508;">⚠ Both passcodes are shown <strong>ONCE</strong>. Save them in a password manager or note now. Email-OTP login is coming in a future update.</div>'

      + '<div style="margin-top:22px;text-align:center;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">'
      +   '<a class="btn btn-primary" href="' + escapeHtml(plannerUrl) + '" style="text-decoration:none;">Go to my planner →</a>'
      +   '<a class="btn btn-ghost" href="' + escapeHtml(inviteUrl) + '" target="_blank" style="text-decoration:none;color:var(--accent);">See my invite ↗</a>'
      + '</div>';
    document.querySelectorAll('.step').forEach(function (s) { s.classList.remove('active'); });
    document.getElementById('progress').style.display = 'none';
    document.querySelector('.step-counter').style.display = 'none';
    el.style.display = 'block';
    el.scrollIntoView({ behavior: 'smooth' });

    // Wire copy buttons
    el.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-copy');
        if (navigator.clipboard) {
          navigator.clipboard.writeText(val).then(function () {
            var orig = btn.textContent;
            btn.textContent = '✓ Copied';
            setTimeout(function () { btn.textContent = orig; }, 1800);
          });
        }
      });
    });
  }

  // ---------------------------------------------------- boot
  document.addEventListener('DOMContentLoaded', function () {
    loadState();
    hydrateInputs();
    initPickers();
    showStep(currentStep);
  });
})();
