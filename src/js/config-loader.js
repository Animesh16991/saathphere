// Saathphere multi-tenant config loader.
//
// Lives at src/js/config-loader.js and is loaded as the FIRST script on every
// page under the tenant path. It parses the slug from the URL, fetches the
// matching paid wedding row from Supabase, normalizes it into the shape the
// inherited wedding app expects, and exposes it on window.saathphereConfig.
//
// Other scripts (invite inline JS, planner app.js) can await the ready
// promise before they boot:
//
//     window.saathphereReady.then(cfg => {
//       if (!cfg) { renderNotFound(); return; }
//       bootApp(cfg);
//     });

(function () {
  'use strict';

  var SUPABASE_URL      = 'https://bfhqxjumquacezrozvwn.supabase.co';
  var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJmaHF4anVtcXVhY2V6cm96dnduIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5ODEzMDEsImV4cCI6MjExMzU1NzMwMX0.lB6xisBxsZdG7FApk__vRAEET0PmFqUHp_Pk-KK9iq8';

  // Paths that are NEVER a slug — anything matching these should NOT trigger
  // a DB lookup. Add new reserved first-segment paths here as new pages ship.
  var RESERVED_SEGMENTS = {
    '':               true, // "/"
    'index.html':     true,
    'planner':        true, // legacy demo path from the inherited deploy
    'signup':         true, // Task 6
    'login':          true, // Task 9
    'planner-waitlist': true, // Task 13
    'terms':          true, // Task 15
    'privacy':        true, // Task 15
    'assets':         true,
    'js':             true,
    'css':            true,
    'api':            true,
    '.netlify':       true,
    '404.html':       true
  };

  // Pull the slug out of the URL. The planner sits at /<slug>/planner/, the
  // invite at /<slug>/. In both cases the slug is the first non-empty segment.
  function getSlugFromUrl() {
    try {
      var seg = (window.location.pathname || '/')
        .replace(/^\/+/, '')
        .split('/')[0];
      if (RESERVED_SEGMENTS[seg]) return null;
      // Slug must match /^[a-z0-9-]{3,60}$/
      if (!/^[a-z0-9-]{3,60}$/.test(seg)) return null;
      return seg;
    } catch (e) { return null; }
  }

  // Normalize a Postgres row (snake_case) into the camelCase shape the
  // inherited wedding app code consumes (profile.brideName etc.).
  function normalize(row) {
    var ceremonies = Array.isArray(row.ceremonies_json) ? row.ceremonies_json : null;
    var contacts   = Array.isArray(row.contacts_json)   ? row.contacts_json   : [];
    var checkIn    = [row.check_in_date, row.check_in_time].filter(Boolean).join(' · ');
    var checkOut   = [row.check_out_date, row.check_out_time].filter(Boolean).join(' · ');
    return {
      weddingId:          row.id,
      slug:               row.slug,
      brideName:          row.bride_name,
      groomName:          row.groom_name,
      brideSide:          row.bride_side || '',
      groomSide:          row.groom_side || '',
      mainStartDate:      row.main_event_start_date,
      mainEndDate:        row.main_event_end_date,
      receptionDate:      row.reception_date,
      mainVenue: {
        name:    row.main_venue_name,
        address: row.main_venue_address,
        mapUrl:  row.main_venue_map_url,
        contacts: contacts
      },
      receptionVenue: row.reception_venue_name ? {
        name:    row.reception_venue_name,
        address: row.reception_venue_address,
        mapUrl:  row.reception_venue_map_url
      } : null,
      checkIn:            checkIn,
      checkOut:           checkOut,
      ownerEmail:         row.owner_email,
      ownerPhone:         row.owner_phone,
      theme:              row.theme || 'crimson-gold',
      ceremonyPreset:     row.ceremony_preset || 'hindu',
      ceremonies:         ceremonies,   // null → consumer picks preset default
      contacts:           contacts,
      passcodeHash:       row.passcode_hash,            // owner passcode
      viewerPasscodeHash: row.viewer_passcode_hash,     // guest / lightweight view
      coverPhotoUrl:      row.cover_photo_url || '',
      status:             row.status,
      createdAt:          row.created_at
    };
  }

  // Apply the theme by setting data-theme on <html>. Picked up by theme.css
  // (Task 4). Safe no-op until Task 4 ships the CSS variable overrides.
  function applyTheme(themeName) {
    try {
      if (!themeName) return;
      document.documentElement.setAttribute('data-theme', themeName);
    } catch (e) {}
  }

  async function loadWeddingBySlug(slug) {
    if (!slug) return null;
    try {
      var url = SUPABASE_URL + '/rest/v1/weddings'
              + '?slug=eq.' + encodeURIComponent(slug)
              + '&status=eq.paid&select=*&limit=1';
      var res = await fetch(url, {
        headers: {
          'apikey':        SUPABASE_ANON_KEY,
          'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
          'Accept':        'application/json'
        }
      });
      if (!res.ok) return null;
      var rows = await res.json();
      if (!Array.isArray(rows) || !rows.length) return null;
      var cfg = normalize(rows[0]);
      applyTheme(cfg.theme);
      return cfg;
    } catch (e) {
      console.warn('[Saathphere] config load failed', e);
      return null;
    }
  }

  // Render a graceful 404 page when the slug exists in the URL but no paid
  // wedding matches. Called by consumers when the promise resolves with null.
  function renderNotFound(msg) {
    try {
      var body = document.body || document.documentElement;
      body.innerHTML = ''
        + '<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;background:#FDFBF5;color:#6B132B;font-family:Georgia,serif;padding:24px;text-align:center;">'
        +   '<div style="max-width:420px;">'
        +     '<div style="font-size:48px;line-height:1;margin-bottom:16px;">🙏</div>'
        +     '<h1 style="font-size:24px;margin:0 0 10px;font-weight:600;">This invitation link isn\'t ready yet</h1>'
        +     '<p style="font-size:14px;color:#8a6b2a;margin:0 0 18px;line-height:1.5;">'
        +       (msg || 'The couple\'s site may still be in setup, or the link may have a typo. Please double-check the URL you were sent.')
        +     '</p>'
        +     '<a href="/" style="display:inline-block;padding:10px 20px;background:#6B132B;color:#FDFBF5;border-radius:999px;text-decoration:none;font-size:13px;">← Back to Saathphere</a>'
        +   '</div>'
        + '</div>';
      document.title = 'Not found · Saathphere';
    } catch (e) {}
  }

  // ---- Expose on window + fire the ready promise ----------------------------
  var slug = getSlugFromUrl();
  window.saathphereSlug = slug;
  window.saathphereReady = slug
    ? loadWeddingBySlug(slug).then(function (cfg) {
        window.saathphereConfig = cfg;   // null = slug typed but no paid wedding
        return cfg;
      })
    : Promise.resolve(null);             // no slug → root/reserved page

  window.saathphereRenderNotFound = renderNotFound;
  window.saathphereLoadWeddingBySlug = loadWeddingBySlug;
})();
