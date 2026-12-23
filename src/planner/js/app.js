/* =========================================================
   SaatPhereAM — Dynamic Hindu Wedding Planner Manager
   app.js · 100% Configurable, Zero Static Lock-in
   ========================================================= */

const STORAGE_KEY = 'wedding.manager.v3.india';

// ---------- DEFAULT INDIA WEDDING DATA (Editable Anytime) ----------
function defaultData() {
  return {
    version: 3,
    createdAt: new Date().toISOString(),
    role: null,
    profile: {
      brideName: 'Mitali',
      brideCity: 'Jabalpur, MP',
      groomName: 'Animesh',
      groomCity: 'Faridabad, Haryana',
      dateBanner: '22 – 25 January 2027',
      locBanner: 'Vijan Mahal, Jabalpur · Faridabad',
      countdownIso: '2027-01-23T18:00',
      hashtag: '#SaatPhereAM',
      currency: '₹',
      ownerGreet: 'Animesh & Mitali'
    },
    venuesList: [
      {
        id: 'ven_vijan',
        name: 'Vijan Mahal',
        role: 'Main Wedding Venue & Guest Accommodation (Jan 22–24, 2027)',
        city: 'Jabalpur, Madhya Pradesh (Bride\'s Hometown)',
        status: 'Confirmed',
        address: 'Mandla–Jabalpur Road (NH30), Tilhari, Jabalpur, Madhya Pradesh 482020',
        contacts: [
          { label: '📱 Mitali',    number: '+1 945 257 4980' },
          { label: '📱 Animesh',  number: '+1 513 394 3545' },
          { label: '🏨 Venue Desk', number: '+91-0761-4076666 / +91-9109178972' }
        ],
        mapUrl: 'https://maps.google.com/?q=Vijan+Mahal+Jabalpur+Madhya+Pradesh',
        webUrl: 'https://www.vijanmahal.com',
        photos: [
          'assets/photos/together/vijan-mahal-hero.png'
        ],
        notes: 'All Jabalpur functions (Welcome/Mehndi, Sangeet/Engagement, Haldi, Baraat/Shaadi, Pheras) and guest stays take place on-site at Vijan Mahal.'
      },
      {
        id: 'ven_omsweets',
        name: 'Om Sweets & Snacks, Sector 16',
        role: 'Reception Venue & Catering (Mon Jan 25, 2027 · 7:00 PM – 11:00 PM)',
        city: 'Faridabad, Haryana (Groom\'s Hometown)',
        status: 'Probable / In Talks',
        address: 'SCO 93 & 94, Inner Road / HUDA Market, Sector 16 (Near Shubham Plaza), Faridabad, Haryana 121002',
        contacts: [
          { label: '📱 Mitali',   number: '+1 945 257 4980' },
          { label: '📱 Animesh', number: '+1 513 394 3545' },
          { label: '🏪 Venue', number: '+91-8527304455 / +91-8010070707' }
        ],
        mapUrl: 'https://maps.google.com/?q=Om+Sweets+Sector+16+Faridabad',
        webUrl: 'https://omsweets.in',
        logoOnly: true,
        photos: [],
        notes: 'Most probable Reception venue in Faridabad on Monday, Jan 25, 2027 from 7:00 PM to 11:00 PM.'
      }
    ],
    eventsList: [
      {
        id: 'ev_train',
        name: '🚆 Groom Side Train & Flight Arrivals',
        dayBadge: 'THU JAN 21 EVE → FRI JAN 22, 7 AM',
        time: 'Departs Thu Eve · Arrives Fri 7:00 AM',
        venue: 'Faridabad → Vijan Mahal, Jabalpur',
        dress: 'Comfortable Travel Wear',
        style: 'train',
        desc: 'Groom\'s family departs Faridabad by overnight train on Thu Jan 21 evening and reaches Jabalpur at 7:00 AM on Fri Jan 22. Friends fly in via plane on their own.',
        todo: 'Finalize train passenger list · book train tickets · station transfers to Vijan Mahal'
      },
      {
        id: 'ev_mehndi',
        name: '🌿 Welcome Party & Mehndi',
        dayBadge: 'FRI · JAN 22, 2027',
        time: '11:00 AM / 12:00 PM',
        venue: 'Vijan Mahal, Jabalpur',
        dress: 'Vibrant Daytime Festive / Greens & Pastels',
        style: 'mehndi',
        desc: 'Welcome party at Vijan Mahal after check-in & rest, paired with the Mehndi ceremony and lunch.',
        todo: 'Mehndi artists · welcome dhol & refreshments · daytime playlist'
      },
      {
        id: 'ev_sangeet',
        name: '💃 Sangeet & Engagement',
        dayBadge: 'FRI · JAN 22, 2027',
        time: '7:00 PM onwards',
        venue: 'Vijan Mahal, Jabalpur',
        dress: 'Indo-Western / Evening Wear',
        style: 'sangeet',
        desc: 'Ring exchange / Engagement ceremony followed by family & friends Sangeet dance performances, games, DJ, and dinner.',
        todo: 'Engagement rings & platters · dance tracks · Anchor script · DJ cues'
      },
      {
        id: 'ev_haldi',
        name: '🟡 Haldi Party',
        dayBadge: 'SAT · JAN 23, 2027',
        time: '11:00 AM / 12:00 PM',
        venue: 'Vijan Mahal, Jabalpur',
        dress: 'Shades of Yellow, Marigold & White',
        style: 'haldi',
        desc: 'Morning turmeric ceremony with marigold flower showers, upbeat dhol, and festive fun at Vijan Mahal.',
        todo: 'Haldi bowls & turmeric paste · marigold petals · shades of yellow outfits'
      },
      {
        id: 'ev_shaadi',
        name: '🐎 Baraat & Shaadi',
        dayBadge: 'SAT · JAN 23, 2027',
        time: '6:00 PM onwards',
        venue: 'Vijan Mahal, Jabalpur',
        dress: 'Indian Traditional · Sherwani & Lehenga',
        style: 'mandap',
        desc: 'Sehra Bandi, Baraat procession starting at 6:00 PM, Milni ceremony, Var Mala (Jaimala), and wedding feast.',
        todo: 'Safa tying · Baraat band & dhol · Milni garlands & Lifafas · Jaimala stage'
      },
      {
        id: 'ev_pheras',
        name: '🔥 Saat Pheras & Vidaai',
        dayBadge: 'SUN · JAN 24, 2027',
        time: '5:00 AM – 7:00 AM',
        venue: 'Vijan Mahal, Jabalpur',
        dress: 'Traditional Mandap Attire',
        style: 'mandap',
        desc: 'Early morning sacred Mandap ceremony, Kanyadaan, Saat Pheras (5:00 AM – 7:00 AM), Sindoor, Mangalsutra, Ashirwad, and Vidaai.',
        todo: 'Pandit samagri · Joota Chupai · Vidaai & return travel to Faridabad'
      },
      {
        id: 'ev_reception',
        name: '🥂 Reception in Faridabad',
        dayBadge: 'MON · JAN 25, 2027',
        time: '7:00 PM – 11:00 PM',
        venue: 'Om Sweets, Sector 16, Faridabad (Probable)',
        dress: 'Evening Formal / Reception Gowns, Suits & Sarees',
        style: 'reception',
        desc: 'Reception welcoming the newlyweds back home in Faridabad with family, friends, dinner & music.',
        todo: 'Confirm Om Sweets Sector 16 · stage decor · Mithai boxes & return gifts distribution'
      }
    ],
    masterGuests: [],
    roomsList: [],
    vendors: [],
    tasksList: [
      { id: 't_1', title: 'Add new India guest list (Groom side Thu Jan 21 train group + friends flying by plane)', category: '🚆 Train & Flights', owner: 'Animesh', due: '', priority: 'High', notes: 'Use Guests & Travel tab or Bulk Paste', status: 'open' },
      { id: 't_2', title: 'Confirm Reception booking & per-plate menu at Om Sweets, Sector 16, Faridabad (Mon Jan 25, 7–11 PM)', category: '🥂 Faridabad Reception', owner: 'Animesh & Family', due: '', priority: 'High', notes: 'SCO 93 & 94, HUDA Market, Sector 16', status: 'open' },
      { id: 't_3', title: 'Plan & track Groom Wedding Shopping (Sherwani, Sangeet, Haldi, Mehndi & Reception outfits)', category: '🤵 Shopping & Outfits', owner: 'Animesh', due: '', priority: 'High', notes: 'Tracked in Budget tab', status: 'open' },
      { id: 't_4', title: 'Finalize 3-way Return Gifts counts & vendors: Mithai Boxes, Lifafa, and Home Good Gifts', category: '🎁 Return Gifts (3-Way)', owner: 'Animesh & Family', due: '', priority: 'Medium', notes: 'Tracked as 3 separate categories in Budget tab', status: 'open' },
      { id: 't_5', title: 'Book overnight train tickets from Faridabad to Jabalpur (Thu Jan 21 evening → Fri Jan 22, 7 AM)', category: '🚆 Train & Flights', owner: 'Animesh', due: '', priority: 'High', notes: '', status: 'open' }
    ],
    budgetCategories: [
      { id: 'groom_shopping',    icon: '🤵', name: 'Groom Wedding Shopping',               target: 0, defaultVendor: 'Sherwani, Suits & Family Outfits', isPlaceholder: false },
      { id: 'travel_tickets',    icon: '🚆', name: 'Tickets to Train & Planes',            target: 0, defaultVendor: 'Faridabad ↔ Jabalpur Train & Flights', isPlaceholder: false },
      { id: 'reception_venue',   icon: '🥂', name: 'Reception Venue & Catering Cost',      target: 0, defaultVendor: 'Om Sweets, Sector 16, Faridabad (Probable)', isPlaceholder: false },
      { id: 'gifts_mithai',      icon: '🍬', name: 'Return Gifts — Mithai Boxes',          target: 0, defaultVendor: 'Mithai / Sweets Boxes', isPlaceholder: false },
      { id: 'gifts_lifafa',      icon: '✉️', name: 'Return Gifts — Lifafa',                target: 0, defaultVendor: 'Shagun Envelopes', isPlaceholder: false },
      { id: 'gifts_homegoods',   icon: '🎁', name: 'Return Gifts — Home Good Gifts',       target: 0, defaultVendor: 'Home Good Return Favors', isPlaceholder: false },
      { id: 'venue_placeholder', icon: '🏛️', name: 'Wedding Venue (Placeholder · Empty)',   target: 0, defaultVendor: 'Vijan Mahal, Jabalpur (No cost here)', isPlaceholder: true },
      { id: 'stay_placeholder',  icon: '🏨', name: 'Accommodation (Placeholder · Empty)',   target: 0, defaultVendor: 'Vijan Mahal, Jabalpur (No cost here)', isPlaceholder: true },
      { id: 'cater_placeholder', icon: '🍽️', name: 'Wedding Catering (Placeholder · Empty)',target: 0, defaultVendor: 'Vijan Mahal, Jabalpur (No cost here)', isPlaceholder: true }
    ],
    commsList: [
      {
        id: 'cm_train',
        title: '🚆 Train Group Coordination (Faridabad → Jabalpur)',
        audience: 'Groom Side Train Travelers',
        body: 'Namaste! 🙏 Our family train for Animesh & Mitali\'s wedding departs from Faridabad on Thursday evening, Jan 21, 2027 and reaches Jabalpur at 7:00 AM on Friday, Jan 22. All stay and functions are at Vijan Mahal, Jabalpur. Please confirm full names & ages for ticket booking!'
      },
      {
        id: 'cm_flights',
        title: '✈️ Flight Arrival Details Request (Jabalpur)',
        audience: 'Friends Flying by Plane',
        body: 'Hey! Super excited to celebrate with you at Vijan Mahal, Jabalpur (Jan 22–24, 2027)! Functions kick off Friday Jan 22 around 11 AM with the Welcome Party & Mehndi, followed by Sangeet & Engagement at 7 PM. Once you book your flight to Jabalpur (JLR), please share your arrival time so we can coordinate your check-in at Vijan Mahal!'
      },
      {
        id: 'cm_reception',
        title: '🥂 Faridabad Reception Invitation (Jan 25, 2027)',
        audience: 'Faridabad Guests',
        body: 'With the blessings of our families, we joyfully invite you to the Wedding Reception of Mitali & Animesh on Monday, January 25, 2027 from 7:00 PM to 11:00 PM in Faridabad (Om Sweets, Sector 16). Looking forward to celebrating with you! #SaatPhereAM'
      }
    ],
    ideasList: [
      {
        id: 'id_1',
        title: 'Sherwani & Safa Set (Baraat · Sat Jan 23, 6 PM)',
        category: '🤵 Groom Wedding Shopping',
        link: '',
        img: '',
        notes: 'Ivory / gold or deep maroon for Vijan Mahal evening Baraat & Shaadi'
      },
      {
        id: 'id_2',
        title: 'Custom Assorted Mithai Boxes',
        category: '🍬 Mithai Box Idea',
        link: 'https://omsweets.in',
        img: '',
        notes: 'Part of the 3-way return gifts alongside Lifafa and Home Good gifts'
      },
      {
        id: 'id_3',
        title: 'Silver-Plated / Brass Home Good Favors',
        category: '🎁 Home Good Return Gift',
        link: '',
        img: '',
        notes: 'Durable home good gift box for travelling & local family guests'
      }
    ],
    livestream: {
      url: '',
      note: 'Live stream links for Baraat & Shaadi (Sat Jan 23, 6 PM IST) and Pheras (Sun Jan 24, 5 AM IST) at Vijan Mahal, Jabalpur will appear here.'
    }
  };
}

// Idempotent scrubber: rewrites show-off phrases that were saved to
// localStorage during earlier sessions, so cached data lines up with the
// (humbler) current defaults. Safe to re-run — no-op if nothing matches.
function scrubShowOffStrings(d) {
  const SWAPS = [
    ['Vijan Mahal · 5-Star Heritage Palace Hotel', 'Vijan Mahal'],
    ['Vijan Mahal - 5-Star Heritage Palace Hotel', 'Vijan Mahal'],
    ['5-Star Heritage Palace Hotel', ''],
    ['5-star heritage palace hotel', ''],
    ['Heritage Palace Hotel', ''],
    ['Grand welcome party', 'Welcome party'],
    ['Grand reception celebration', 'Reception'],
    ['Grand Reception', 'Reception'],
    ['royal Baraat procession', 'Baraat procession'],
    ['Royal Baraat', 'Baraat'],
    ['grand Var Mala', 'Var Mala'],
    ['Royal Indian Traditional', 'Indian Traditional'],
    ['Glitz & Royal Evening Wear', 'Evening Wear'],
    ['Royal Evening Wear', 'Evening Wear'],
    ['Royal Sherwani & Safa Set', 'Sherwani & Safa Set'],
    ['Royal Sherwani', 'Sherwani'],
    ['Sangeet Royal Plum', 'Sangeet Plum'],
    ['Travel Royal Navy', 'Travel Navy']
  ];
  const cleanStr = (s) => {
    if (typeof s !== 'string') return s;
    let out = s;
    for (const [from, to] of SWAPS) if (out.includes(from)) out = out.split(from).join(to);
    return out.replace(/\s{2,}/g, ' ').replace(/\s+·\s*$/,'').trim();
  };
  const cleanArr = (arr, fields) => {
    if (!Array.isArray(arr)) return;
    arr.forEach(item => {
      if (!item) return;
      fields.forEach(f => { if (item[f] != null) item[f] = cleanStr(item[f]); });
    });
  };
  cleanArr(d.venuesList, ['name', 'role', 'address', 'notes', 'city']);
  cleanArr(d.eventsList, ['name', 'desc', 'todo', 'dress', 'venue', 'dayBadge', 'time']);
  cleanArr(d.ideasList,  ['title', 'notes']);

  // Venue layout migration (idempotent): collapse Vijan Mahal to a single
  // front-facing photo, swap Om Sweets to logoOnly, and lift the legacy
  // `phone` string into the new `contacts` array so cached rows get the
  // Mitali / Animesh / Venue structure without wiping their saved number.
  const MITALI_PHONE  = '+1 945 257 4980';
  const ANIMESH_PHONE = '+1 513 394 3545';
  // Fill empty Mitali / Animesh contact numbers on both default venues while
  // preserving any value the owner already typed in via Edit Venue.
  const fillCoupleNumbers = (v) => {
    if (!Array.isArray(v.contacts) || v.contacts.length < 2) return;
    if (v.contacts[0] && !(v.contacts[0].number || '').trim()) v.contacts[0].number = MITALI_PHONE;
    if (v.contacts[1] && !(v.contacts[1].number || '').trim()) v.contacts[1].number = ANIMESH_PHONE;
  };
  if (Array.isArray(d.venuesList)) {
    d.venuesList.forEach(v => {
      if (!v) return;
      if (v.id === 'ven_vijan') {
        v.photos = ['assets/photos/together/vijan-mahal-hero.png'];
        if (!Array.isArray(v.contacts) || !v.contacts.length) {
          v.contacts = [
            { label: '📱 Mitali',    number: MITALI_PHONE },
            { label: '📱 Animesh',  number: ANIMESH_PHONE },
            { label: '🏨 Venue Desk', number: v.phone || '+91-0761-4076666 / +91-9109178972' }
          ];
          delete v.phone;
        } else {
          fillCoupleNumbers(v);
        }
      }
      if (v.id === 'ven_omsweets') {
        v.logoOnly = true;
        v.photos = [];
        v.name = 'Om Sweets & Snacks, Sector 16';
        if (!Array.isArray(v.contacts) || !v.contacts.length) {
          v.contacts = [
            { label: '📱 Mitali',   number: MITALI_PHONE },
            { label: '📱 Animesh', number: ANIMESH_PHONE },
            { label: '🏪 Venue',   number: v.phone || '+91-8527304455 / +91-8010070707' }
          ];
          delete v.phone;
        } else {
          fillCoupleNumbers(v);
        }
      }
    });
  }
  return d;
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData();
    const parsed = JSON.parse(raw);
    const def = defaultData();
    const merged = {
      ...def,
      ...parsed,
      profile: { ...def.profile, ...(parsed.profile || {}) },
      venuesList: Array.isArray(parsed.venuesList) && parsed.venuesList.length ? parsed.venuesList : def.venuesList,
      eventsList: Array.isArray(parsed.eventsList) && parsed.eventsList.length ? parsed.eventsList : def.eventsList,
      masterGuests: Array.isArray(parsed.masterGuests) ? parsed.masterGuests : def.masterGuests,
      roomsList: Array.isArray(parsed.roomsList) ? parsed.roomsList : def.roomsList,
      tasksList: Array.isArray(parsed.tasksList) ? parsed.tasksList : def.tasksList,
      budgetCategories: Array.isArray(parsed.budgetCategories) && parsed.budgetCategories.length ? parsed.budgetCategories : def.budgetCategories,
      commsList: Array.isArray(parsed.commsList) ? parsed.commsList : def.commsList,
      ideasList: Array.isArray(parsed.ideasList) ? parsed.ideasList : def.ideasList,
      livestream: { ...def.livestream, ...(parsed.livestream || {}) }
    };
    const scrubbed = scrubShowOffStrings(merged);
    // Persist the scrubbed copy so future loads don't need to migrate again
    // (and so the Push-Cloud snapshot carries the cleaned text to guests).
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(scrubbed)); } catch (e) {}
    return scrubbed;
  } catch (e) {
    console.warn('Storage read failed, using defaults', e);
    return defaultData();
  }
}

function saveData(d = data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
}

let data = loadData();

// ---------- HELPER UI UTILITIES ----------
function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}
function escapeHtml(s) {
  if (s === null || s === undefined) return '';
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function toggleDrawer(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('hidden');
}
function getCurrency() {
  return (data.profile && data.profile.currency) || '₹';
}
function fmtMoney(num) {
  const n = Number(num) || 0;
  return n.toLocaleString('en-IN');
}

// ---------- GLOBAL WEDDING PROFILE & SETUP MODAL ----------
function applyWeddingProfile() {
  const p = data.profile || defaultData().profile;
  const sidebarNames = document.getElementById('sidebarCoupleNames');
  if (sidebarNames) sidebarNames.innerHTML = `${escapeHtml(p.brideName)} <span class="amp">&amp;</span> ${escapeHtml(p.groomName)}`;
  setText('sidebarDateText', p.dateBanner);
  setText('sidebarLocText', p.locBanner);
  setText('brandHashtag', p.hashtag || '#SaatPhereAM');
  setText('greetName', p.ownerGreet || `${p.groomName} & ${p.brideName}`);
  setText('gateBrandSubtitle', `${p.brideName} & ${p.groomName} · ${p.dateBanner} · ${p.locBanner}`);
  document.querySelectorAll('.curr-sym').forEach(el => { el.textContent = p.currency || '₹'; });
}

function openSetupModal() {
  const p = data.profile || defaultData().profile;
  document.getElementById('cfgBride').value = p.brideName || '';
  document.getElementById('cfgBrideCity').value = p.brideCity || '';
  document.getElementById('cfgGroom').value = p.groomName || '';
  document.getElementById('cfgGroomCity').value = p.groomCity || '';
  document.getElementById('cfgDateBanner').value = p.dateBanner || '';
  document.getElementById('cfgLocBanner').value = p.locBanner || '';
  document.getElementById('cfgCountdownIso').value = (p.countdownIso || '2027-01-23T18:00').slice(0, 16);
  document.getElementById('cfgHashtag').value = p.hashtag || '#SaatPhereAM';
  document.getElementById('cfgCurrency').value = p.currency || '₹';
  document.getElementById('cfgOwnerGreet').value = p.ownerGreet || '';
  document.getElementById('setupModal').classList.remove('hidden');
}

function closeSetupModal() {
  document.getElementById('setupModal').classList.add('hidden');
}

function saveWeddingProfile(event) {
  event.preventDefault();
  data.profile = {
    brideName: document.getElementById('cfgBride').value.trim() || 'Mitali',
    brideCity: document.getElementById('cfgBrideCity').value.trim(),
    groomName: document.getElementById('cfgGroom').value.trim() || 'Animesh',
    groomCity: document.getElementById('cfgGroomCity').value.trim(),
    dateBanner: document.getElementById('cfgDateBanner').value.trim(),
    locBanner: document.getElementById('cfgLocBanner').value.trim(),
    countdownIso: document.getElementById('cfgCountdownIso').value || '2027-01-23T18:00',
    hashtag: document.getElementById('cfgHashtag').value.trim() || '#SaatPhereAM',
    currency: document.getElementById('cfgCurrency').value || '₹',
    ownerGreet: document.getElementById('cfgOwnerGreet').value.trim()
  };
  saveData();
  applyWeddingProfile();
  updateCountdown();
  renderAllManagers();
  closeSetupModal();
}

function resetAllToDefaults() {
  if (!confirm('Reset all venues, events, and settings back to the default Jabalpur (Vijan Mahal) & Faridabad (Om Sweets) configuration?')) return;
  const role = getRole();
  localStorage.removeItem(STORAGE_KEY);
  data = defaultData();
  data.role = role ? { type: role, name: role } : null;
  saveData();
  applyWeddingProfile();
  renderAllManagers();
  closeSetupModal();
}

// ---------- PASSCODE AUTH ----------
// Passcode plaintexts intentionally NOT in source — hashes only, so DevTools viewers can't read them.
// (Animesh + Mitali keep the plaintexts in their private notes.)
const PASSCODE_HASHES = {
  viewer:   'c98bd48c2242f5fc0e51bf7a4bcee0b7c244657eec8fde3cae78a4d7fbd6ca62',
  owner:    '72caa1672d30d07c84526c84cbe360c9e9541429a1ce69522b909ceea603ba1f',
  budget:   '61fcd701ae3f1faefcb1d4002fd199a3d5f186754b39c619d9d61e7a987b5d11'
};

const gateEl = document.getElementById('roleGate');
const appEl  = document.getElementById('app');

async function sha256(str) {
  const buf = new TextEncoder().encode(str);
  const hash = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function getRole() { return localStorage.getItem('saatphere_role'); }
function setRoleLS(role) {
  localStorage.setItem('saatphere_role', role);
  data.role = { type: role, name: role };
  saveData(data);
  applyRole();
  hideGate();
}
function showGate() { gateEl.classList.remove('hidden'); appEl.classList.add('hidden'); }
function hideGate() { gateEl.classList.add('hidden'); appEl.classList.remove('hidden'); }

function applyRole() {
  const role = getRole();
  if (!role) return;

  document.querySelectorAll('[data-roles]').forEach(el => {
    const roles = el.dataset.roles.split(',').map(s => s.trim());
    el.style.display = roles.includes(role) ? '' : 'none';
  });

  const labels = { owner: '👑 Owner', viewer: '👀 Guest' };
  const label = labels[role] || role;
  setText('whoName', label);
  setText('whoTopbar', label);

  // Update the Instant View Switcher pill in the sidebar
  const btnOwner = document.getElementById('btnViewModeOwner');
  const btnGuest = document.getElementById('btnViewModeGuest');
  if (btnOwner && btnGuest) {
    btnOwner.classList.toggle('active', role === 'owner');
    btnGuest.classList.toggle('active', role === 'viewer');
  }

  const activeTab = document.querySelector('.tab.active');
  if (activeTab && activeTab.dataset.roles && !activeTab.dataset.roles.split(',').includes(role)) {
    switchTab('home');
  }
}

function instantSwitchRoleView(targetRole) {
  const current = getRole();
  if (targetRole === 'owner' && current !== 'owner') {
    // If they had already unlocked owner earlier in this session, restore without prompting
    if (sessionStorage.getItem('owner_session_authenticated') === 'true') {
      setRoleLS('owner');
      return;
    }
    const input = prompt('Enter the Owner Passcode to switch to Owner Command Center:');
    if (!input) return;
    tryUnlockPasscode(input).then(r => {
      if (r === 'owner') {
        sessionStorage.setItem('owner_session_authenticated', 'true');
        setRoleLS('owner');
      } else {
        alert('Incorrect Owner passcode.');
      }
    });
    return;
  }
  if (current === 'owner') {
    sessionStorage.setItem('owner_session_authenticated', 'true');
  }
  setRoleLS(targetRole);
}

async function tryUnlockPasscode(input) {
  const h = await sha256(input.trim());
  // Per-wedding passcodes set at signup take precedence over inherited
  // demo hashes, so owners never accidentally step on hash collisions.
  if (window.saathphereConfig) {
    if (window.saathphereConfig.passcodeHash && h === window.saathphereConfig.passcodeHash)       return 'owner';
    if (window.saathphereConfig.viewerPasscodeHash && h === window.saathphereConfig.viewerPasscodeHash) return 'viewer';
  }
  for (const [role, hash] of Object.entries(PASSCODE_HASHES)) {
    if (h === hash) return role;
  }
  return null;
}

document.getElementById('passcodeForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const inputEl = document.getElementById('passcodeInput');
  const errEl = document.getElementById('gateError');
  const btn = document.getElementById('passcodeBtn');
  btn.disabled = true; btn.textContent = 'Checking…';
  const role = await tryUnlockPasscode(inputEl.value);
  btn.disabled = false; btn.textContent = 'Unlock Shaadi Manager';
  if (role === 'budget') {
    errEl.textContent = "That's the budget passcode — use the guest or owner passcode to log in first.";
    errEl.style.display = 'block';
    return;
  }
  if (!role) {
    errEl.textContent = 'Incorrect passcode. Try again or ask the couple.';
    errEl.style.display = 'block';
    return;
  }
  errEl.style.display = 'none';
  inputEl.value = '';
  setRoleLS(role);
});

function doSignOut() {
  localStorage.removeItem('saatphere_role');
  sessionStorage.removeItem('budget_unlocked');
  data.role = null;
  saveData(data);
  showGate();
}
document.getElementById('switchRole')?.addEventListener('click', doSignOut);
document.getElementById('signOutBtn')?.addEventListener('click', doSignOut);

// ---------- TABS ----------
async function switchTab(tabId) {
  const role = getRole();

  if (tabId === 'budget') {
    if (role !== 'owner') { switchTab('home'); return; }
    if (sessionStorage.getItem('budget_unlocked') !== 'true') {
      const input = prompt('Budget passcode required:');
      if (!input) return;
      const h = await sha256(input.trim());
      if (h !== PASSCODE_HASHES.budget) {
        alert('Incorrect budget passcode.');
        return;
      }
      sessionStorage.setItem('budget_unlocked', 'true');
    }
  }

  document.querySelectorAll('.tab').forEach(t => {
    const isAct = t.dataset.tab === tabId;
    t.classList.toggle('active', isAct);
    if (isAct) {
      const bc = document.getElementById('activeSectionBreadcrumb');
      if (bc) bc.textContent = t.textContent.trim();
    }
  });
  document.querySelectorAll('.panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + tabId));

  if (tabId === 'photos') fetchPhotos();
  if (tabId === 'wishes') { fetchWishes(); fetchRsvps(); }
  if (tabId === 'budget') { mountPaymentTrackers(); renderBudgetSummary(); renderUpcomingPayments(); }
  if (tabId === 'dashboard') renderDashboard();
  if (tabId === 'vendors') renderVendorRecommendations();
  if (tabId === 'venue') renderVenuesManager();
  if (tabId === 'events') renderEventsManager();
  if (tabId === 'guests') renderMasterGuests();
  if (tabId === 'accommodation') renderRoomsManager();
  if (tabId === 'tasks') renderTasksManager();
  if (tabId === 'comms') renderCommsManager();
  if (tabId === 'ideas') renderIdeasManager();
  if (tabId === 'livestream') renderLivestreamManager();

  document.body.classList.remove('nav-open');
}

document.querySelectorAll('.tab').forEach(t => {
  t.addEventListener('click', () => switchTab(t.dataset.tab));
});

// ---------- COUNTDOWN ----------
function getWeddingDateObj() {
  const iso = (data.profile && data.profile.countdownIso) || '2027-01-23T18:00';
  const d = new Date(iso);
  return isNaN(d.getTime()) ? new Date('2027-01-23T18:00:00+05:30') : d;
}

function updateCountdown() {
  const now = new Date();
  let diff = getWeddingDateObj() - now;

  if (diff <= 0) {
    setText('cdD', '0'); setText('cdH', '0'); setText('cdM', '0'); setText('cdS', '0');
    return;
  }

  const days = Math.floor(diff / 86400000); diff -= days * 86400000;
  const hrs  = Math.floor(diff / 3600000);  diff -= hrs * 3600000;
  const mins = Math.floor(diff / 60000);    diff -= mins * 60000;
  const secs = Math.floor(diff / 1000);

  setText('cdD', String(days));
  setText('cdH', String(hrs).padStart(2, '0'));
  setText('cdM', String(mins).padStart(2, '0'));
  setText('cdS', String(secs).padStart(2, '0'));
  setText('home-days', String(days));
}
setInterval(updateCountdown, 1000);

// ---------- FALLING PETALS ----------
function spawnPetals(count = 14) {
  const box = document.getElementById('petals');
  if (!box) return;
  const variants = ['p1', 'p2', 'p3', 'p4'];
  for (let i = 0; i < count; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal ' + variants[Math.floor(Math.random() * variants.length)];
    petal.style.left = Math.random() * 100 + '%';
    petal.style.animationDuration = (10 + Math.random() * 12) + 's';
    petal.style.animationDelay = (Math.random() * 12) + 's';
    box.appendChild(petal);
  }
}
spawnPetals();

// ========================================================
// 1. VENUES MANAGER (Add / Edit / Delete Venues & Photos)
// ========================================================
function renderVenuesManager() {
  const box = document.getElementById('venues-dynamic-list');
  if (!box) return;
  const list = data.venuesList || [];
  if (list.length === 0) {
    box.innerHTML = `<div class="placeholder-card" style="text-align: center;">No venues configured yet. Click <strong>➕ Add / Edit Venue</strong> above to add one!</div>`;
    return;
  }

  box.innerHTML = list.map(v => {
    const photos = Array.isArray(v.photos) ? v.photos.filter(Boolean) : [];
    const statusBadge = v.status === 'Confirmed'
      ? '<span style="background: #e8f5e9; color: #1b5e20; border: 1px solid #a5d6a7; padding: 4px 12px; border-radius: 999px; font-family: var(--font-marc); font-size: 11px; font-weight: 600;">✅ Confirmed</span>'
      : `<span style="background: #fff8e1; color: #8c5b00; border: 1px solid #ffe082; padding: 4px 12px; border-radius: 999px; font-family: var(--font-marc); font-size: 11px; font-weight: 600;">⏳ ${escapeHtml(v.status || 'Probable')}</span>`;

    // Contacts: prefer the new structured `contacts` array; fall back to the
    // legacy single `phone` string so older cached rows still render.
    const contactRows = Array.isArray(v.contacts) && v.contacts.length
      ? v.contacts.filter(c => c && (c.number || '').trim()).map(c =>
          `<div style="display: flex; align-items: center; gap: 8px; font-family: var(--font-serif); font-size: 14px; color: var(--ink);">
             <span style="min-width: 110px; color: var(--muted); font-size: 13px;">${escapeHtml(c.label || '')}</span>
             <a href="tel:${escapeHtml((c.number || '').replace(/\s+/g,''))}" style="color: var(--forest); font-weight: 700; text-decoration: none;">${escapeHtml(c.number)}</a>
           </div>`).join('')
      : (v.phone ? `<div style="font-family: var(--font-serif); color: var(--ink);"><strong>📞 Contact:</strong> ${escapeHtml(v.phone)}</div>` : '');

    return `
      <div style="background: linear-gradient(135deg, #FFFDF9 0%, #FBF2E1 100%); border-radius: 22px; padding: 24px; margin-bottom: 22px; border: 1.5px solid rgba(212,163,89,0.45); box-shadow: var(--shadow-md);">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 12px; margin-bottom: 14px;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <span style="font-family: var(--font-marc); font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: var(--sage-dk);">${escapeHtml(v.role)}</span>
              ${statusBadge}
            </div>
            <div style="font-family: var(--font-display); font-size: 26px; font-weight: 700; color: var(--forest); margin-top: 4px;">${escapeHtml(v.name)}</div>
            <div style="font-family: var(--font-serif); font-size: 15.5px; color: var(--ink-soft); margin-top: 2px;">
              📍 <strong>${escapeHtml(v.city)}</strong> · ${escapeHtml(v.address)}
            </div>
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            ${v.mapUrl ? `<a href="${escapeHtml(v.mapUrl)}" target="_blank" class="btn-primary-action" style="text-decoration: none;">📍 Directions →</a>` : ''}
            ${v.webUrl ? `<a href="${escapeHtml(v.webUrl)}" target="_blank" class="btn-ghost" style="text-decoration: none;">🌐 Website →</a>` : ''}
            <button data-roles="owner" class="btn-ghost" onclick="editVenueItem('${v.id}')">✏️ Edit</button>
            <button data-roles="owner" class="btn-ghost" style="color: #a93226;" onclick="deleteVenueItem('${v.id}')">🗑️</button>
          </div>
        </div>

        ${v.logoOnly ? `
          <div style="display: flex; align-items: center; justify-content: center; margin: 16px 0; padding: 32px 20px; background: linear-gradient(135deg, #FFF4E0, #FDE1A8); border-radius: 14px; border: 1.5px dashed var(--gold); min-height: 150px;">
            ${photos.length
              ? `<img src="${escapeHtml(photos[0])}" alt="${escapeHtml(v.name)} logo" style="max-height: 120px; max-width: 80%; object-fit: contain;" />`
              : `<div style="text-align: center; font-family: var(--font-display); font-size: 30px; font-weight: 800; color: #B23A48; letter-spacing: 0.5px;">Om Sweets &amp; Snacks<div style="font-family: var(--font-serif); font-size: 13px; font-weight: 500; color: var(--muted); letter-spacing: 1.5px; margin-top: 6px; text-transform: uppercase;">Sector 16 · Faridabad</div></div>`}
          </div>
        ` : (photos.length ? `
          <div style="margin: 16px 0;">
            <div style="border-radius: 14px; overflow: hidden; border: 2px solid var(--gold); aspect-ratio: 16/9; background: #efe6d6; max-width: 640px;">
              <img src="${escapeHtml(photos[0])}" alt="${escapeHtml(v.name)}" style="width: 100%; height: 100%; object-fit: cover; display: block;" />
            </div>
          </div>
        ` : '')}

        <div style="margin-top: 12px; padding-top: 12px; border-top: 1px dashed rgba(107,19,43,0.2); display: flex; flex-direction: column; gap: 6px;">
          ${contactRows}
          ${v.notes ? `<div style="font-family: var(--font-serif); font-size: 13.5px; color: var(--muted); font-style: italic; margin-top: 4px;">📝 ${escapeHtml(v.notes)}</div>` : ''}
        </div>
      </div>
    `;
  }).join('');
  applyRole();
}

function editVenueItem(id) {
  const v = (data.venuesList || []).find(x => x.id === id);
  if (!v) return;
  document.getElementById('venId').value = v.id;
  document.getElementById('venName').value = v.name || '';
  document.getElementById('venRole').value = v.role || '';
  document.getElementById('venCity').value = v.city || '';
  document.getElementById('venStatus').value = v.status || 'Confirmed';
  document.getElementById('venAddress').value = v.address || '';

  // Preferred source: structured contacts array; fallback: legacy `phone` field.
  const c = Array.isArray(v.contacts) ? v.contacts : [];
  const mitaliField  = document.getElementById('venPhoneMitali');
  const animeshField = document.getElementById('venPhoneAnimesh');
  if (mitaliField)  mitaliField.value  = (c[0] && c[0].number) || '';
  if (animeshField) animeshField.value = (c[1] && c[1].number) || '';
  document.getElementById('venPhone').value = (c[2] && c[2].number) || v.phone || '';

  document.getElementById('venMapUrl').value = v.mapUrl || '';
  document.getElementById('venWebUrl').value = v.webUrl || '';
  document.getElementById('venPhotos').value = (v.photos || []).join(', ');
  document.getElementById('venNotes').value = v.notes || '';
  document.getElementById('venueFormHeading').textContent = '✏️ Edit Venue: ' + v.name;
  document.getElementById('venueFormDrawer').classList.remove('hidden');
  document.getElementById('venueFormDrawer').scrollIntoView({ behavior: 'smooth' });
}

function resetVenueForm() {
  document.getElementById('venueManagerForm').reset();
  document.getElementById('venId').value = '';
  document.getElementById('venueFormHeading').textContent = '➕ Add or Update a Venue';
  document.getElementById('venueFormDrawer').classList.add('hidden');
}

function saveVenueItem(event) {
  event.preventDefault();
  const id = document.getElementById('venId').value || ('ven_' + Date.now());
  const photosRaw = document.getElementById('venPhotos').value;
  const photos = photosRaw.split(',').map(s => s.trim()).filter(Boolean);
  const venuePhoneInput = document.getElementById('venPhone').value.trim();
  const mitaliInput  = (document.getElementById('venPhoneMitali')  || {}).value;
  const animeshInput = (document.getElementById('venPhoneAnimesh') || {}).value;

  // Preserve existing structured contacts (Mitali / Animesh / Venue Desk)
  // when the form is re-saved. The "venPhone" field maps to the venue-desk
  // line; the two per-couple fields update the first two contacts if present.
  const existing = (data.venuesList || []).find(x => x.id === id);
  let contacts = Array.isArray(existing && existing.contacts) ? existing.contacts.map(c => ({ ...c })) : null;
  if (!contacts) {
    // New venue — seed with the same 3-row structure the defaults use.
    contacts = [
      { label: '📱 Mitali',    number: '' },
      { label: '📱 Animesh',  number: '' },
      { label: '🏨 Venue Desk', number: '' }
    ];
  }
  if (typeof mitaliInput  === 'string') contacts[0].number = mitaliInput.trim();
  if (typeof animeshInput === 'string') contacts[1].number = animeshInput.trim();
  if (venuePhoneInput)                    contacts[2].number = venuePhoneInput;

  const item = {
    id,
    name: document.getElementById('venName').value.trim(),
    role: document.getElementById('venRole').value.trim(),
    city: document.getElementById('venCity').value.trim(),
    status: document.getElementById('venStatus').value,
    address: document.getElementById('venAddress').value.trim(),
    contacts,
    mapUrl: document.getElementById('venMapUrl').value.trim(),
    webUrl: document.getElementById('venWebUrl').value.trim(),
    photos,
    logoOnly: existing ? !!existing.logoOnly : false,
    notes: document.getElementById('venNotes').value.trim()
  };
  const idx = (data.venuesList || []).findIndex(x => x.id === id);
  if (idx >= 0) data.venuesList[idx] = item;
  else data.venuesList.push(item);
  saveData();
  resetVenueForm();
  renderVenuesManager();
}

function deleteVenueItem(id) {
  if (!confirm('Delete this venue from the planner?')) return;
  data.venuesList = (data.venuesList || []).filter(x => x.id !== id);
  saveData();
  renderVenuesManager();
}

// ========================================================
// 2. EVENTS & TIMELINE MANAGER (Add / Edit / Delete Functions)
// ========================================================
function renderEventsManager() {
  const list = data.eventsList || [];
  // Guest-only: hide the groom-side train/flight arrivals — that's internal logistics, not a celebration.
  const isViewer = getRole() === 'viewer';
  const publicList = isViewer ? list.filter(ev => ev.id !== 'ev_train') : list;
  setText('home-events-count', publicList.length);

  // Render on Home Tab — uses the same bordered card as the Events tab (minus the owner edit controls)
  const homeGrid = document.getElementById('home-events-grid');
  if (homeGrid) {
    homeGrid.innerHTML = publicList.map(ev => `
      <div class="event-lg ${escapeHtml(ev.style || 'mandap')}">
        <div class="event-lg-day">${escapeHtml(ev.dayBadge)} · ${escapeHtml(ev.time)}</div>
        <div class="event-lg-name">${escapeHtml(ev.name)}</div>
        <div style="font-family: var(--font-marc); font-size: 11.5px; letter-spacing: 0.8px; color: var(--muted); margin: 2px 0 8px;">
          📍 ${escapeHtml(ev.venue)}
        </div>
        <div class="event-lg-desc">${escapeHtml(ev.desc)}</div>
      </div>
    `).join('');
  }

  // Render on Events Tab with Owner Edit/Delete controls
  const evGrid = document.getElementById('events-dynamic-grid');
  if (evGrid) {
    evGrid.innerHTML = publicList.map(ev => `
      <div class="event-lg ${escapeHtml(ev.style || 'mandap')}">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
            <div class="event-lg-day">${escapeHtml(ev.dayBadge)} · ${escapeHtml(ev.time)}</div>
            <div data-roles="owner" style="display: flex; gap: 6px;">
              <button onclick="editEventItem('${ev.id}')" title="Edit function" style="background: rgba(255,255,255,0.22); color: inherit; padding: 3px 9px; border-radius: 8px; font-size: 11px; font-family: var(--font-marc);">✏️ Edit</button>
              <button onclick="deleteEventItem('${ev.id}')" title="Delete function" style="background: rgba(0,0,0,0.22); color: inherit; padding: 3px 8px; border-radius: 8px; font-size: 11px;">✕</button>
            </div>
          </div>
          <div class="event-lg-name">${escapeHtml(ev.name)}</div>
          <div style="font-family: var(--font-marc); font-size: 11.5px; letter-spacing: 1px; margin-bottom: 10px; opacity: 0.92;">
            📍 ${escapeHtml(ev.venue)} ${ev.dress ? ` · 👗 ${escapeHtml(ev.dress)}` : ''}
          </div>
          <div class="event-lg-desc">${escapeHtml(ev.desc)}</div>
        </div>
        ${ev.todo ? `<div class="event-lg-todo" data-roles="owner"><strong>Checklist:</strong> ${escapeHtml(ev.todo)}</div>` : ''}
      </div>
    `).join('');
  }
  applyRole();
}

function editEventItem(id) {
  const ev = (data.eventsList || []).find(x => x.id === id);
  if (!ev) return;
  document.getElementById('evId').value = ev.id;
  document.getElementById('evName').value = ev.name || '';
  document.getElementById('evDayBadge').value = ev.dayBadge || '';
  document.getElementById('evTime').value = ev.time || '';
  document.getElementById('evVenue').value = ev.venue || '';
  document.getElementById('evDress').value = ev.dress || '';
  document.getElementById('evStyle').value = ev.style || 'mandap';
  document.getElementById('evDesc').value = ev.desc || '';
  document.getElementById('evTodo').value = ev.todo || '';
  document.getElementById('eventFormHeading').textContent = '✏️ Edit Function: ' + ev.name;
  document.getElementById('eventFormDrawer').classList.remove('hidden');
  document.getElementById('eventFormDrawer').scrollIntoView({ behavior: 'smooth' });
}

function resetEventForm() {
  document.getElementById('eventManagerForm').reset();
  document.getElementById('evId').value = '';
  document.getElementById('eventFormHeading').textContent = '➕ Add or Edit a Wedding Function';
  document.getElementById('eventFormDrawer').classList.add('hidden');
}

function saveEventItem(event) {
  event.preventDefault();
  const id = document.getElementById('evId').value || ('ev_' + Date.now());
  const item = {
    id,
    name: document.getElementById('evName').value.trim(),
    dayBadge: document.getElementById('evDayBadge').value.trim(),
    time: document.getElementById('evTime').value.trim(),
    venue: document.getElementById('evVenue').value.trim(),
    dress: document.getElementById('evDress').value.trim(),
    style: document.getElementById('evStyle').value,
    desc: document.getElementById('evDesc').value.trim(),
    todo: document.getElementById('evTodo').value.trim()
  };
  const idx = (data.eventsList || []).findIndex(x => x.id === id);
  if (idx >= 0) data.eventsList[idx] = item;
  else data.eventsList.push(item);
  saveData();
  resetEventForm();
  renderEventsManager();
}

function deleteEventItem(id) {
  if (!confirm('Remove this function from the itinerary?')) return;
  data.eventsList = (data.eventsList || []).filter(x => x.id !== id);
  saveData();
  renderEventsManager();
}

// ========================================================
// 3. GUESTS, TRAVEL, TICKET FOLLOW-UP & AIRPORT CAB MANAGER
// ========================================================
let activeGuestSegment = 'all';

function setGuestSegment(seg) {
  activeGuestSegment = seg;
  document.querySelectorAll('#guest-segment-pills .seg-pill').forEach(btn => {
    const isMatch = btn.dataset.seg === seg;
    btn.className = isMatch ? 'btn-primary-action seg-pill' : 'btn-ghost seg-pill';
  });
  renderMasterGuests();
}

function renderMasterGuests() {
  const list = data.masterGuests || [];
  let totalHeads = 0, trainHeads = 0, flightHeads = 0, stayHeads = 0, receptionHeads = 0;
  let groomFamHeads = 0, groomFrndHeads = 0, brideFamHeads = 0, brideFrndHeads = 0;
  let followupHeads = 0, cabHeads = 0;

  list.forEach(g => {
    if (g.status === 'Declined') return;
    const h = parseInt(g.heads, 10) || 1;
    totalHeads += h;

    const isFriend = (g.bucket || '').toLowerCase().includes('friend');
    if (g.side === 'Groom') {
      if (isFriend) groomFrndHeads += h;
      else groomFamHeads += h;
    } else if (g.side === 'Bride') {
      if (isFriend) brideFrndHeads += h;
      else brideFamHeads += h;
    }

    const mode = g.travelMode || '';
    const isJbp = g.attendingJabalpur !== undefined
      ? !!g.attendingJabalpur
      : !mode.includes('Reception Only');
    const isRec = g.attendingReception !== undefined
      ? !!g.attendingReception
      : (mode.includes('Reception Only') || (g.bucket || '').includes('Reception') || g.side === 'Groom');

    if (isJbp) {
      if (mode.includes('Train (Thu Jan 21')) { trainHeads += h; stayHeads += h; }
      else if (mode.includes('Flight')) { flightHeads += h; stayHeads += h; }
      else if (mode.includes('Own Train') || mode.includes('Car')) { stayHeads += h; }
    }
    if (isRec) {
      receptionHeads += h;
    }

    const tStat = g.ticketStatus || (g.status === 'Ticket Follow-up Needed' ? 'Follow-up Needed' : '');
    if (isJbp && (tStat === 'Follow-up Needed' || g.status === 'Ticket Follow-up Needed')) {
      followupHeads += h;
    }

    if (isJbp && (g.needCab || (g.cabAssigned && g.cabAssigned.trim()) || mode.includes('Flight') || mode.includes('Own Train'))) {
      cabHeads += h;
    }
  });

  setText('mgr-total-heads', totalHeads);
  setText('mgr-groom-split', `${groomFamHeads} Fam · ${groomFrndHeads} Frnd`);
  setText('mgr-bride-split', `${brideFamHeads} Fam · ${brideFrndHeads} Frnd`);
  setText('mgr-train-heads', trainHeads);
  setText('mgr-flight-heads', flightHeads);
  setText('mgr-followup-heads', followupHeads);
  setText('mgr-cab-heads', cabHeads);
  setText('mgr-jbp-stay-heads', stayHeads);
  setText('mgr-reception-heads', receptionHeads);

  setText('home-total-guests', totalHeads);
  setText('home-train-heads', trainHeads);
  setText('home-flight-heads', flightHeads);
  setText('home-followup-count', followupHeads);
  setText('home-cab-count', cabHeads);
  setText('stay-need-rooms-heads', stayHeads);

  const tbody = document.getElementById('master-guests-tbody');
  if (!tbody) return;

  const q = (document.getElementById('guest-search')?.value || '').toLowerCase().trim();
  const fTravel = document.getElementById('guest-filter-travel')?.value || 'all';
  const fSide = document.getElementById('guest-filter-side')?.value || 'all';

  let filtered = list;

  // Apply 1-click Segment Pill filter
  if (activeGuestSegment === 'groom_family') {
    filtered = filtered.filter(g => g.side === 'Groom' && !(g.bucket || '').toLowerCase().includes('friend'));
  } else if (activeGuestSegment === 'groom_friends') {
    filtered = filtered.filter(g => g.side === 'Groom' && (g.bucket || '').toLowerCase().includes('friend'));
  } else if (activeGuestSegment === 'bride_family') {
    filtered = filtered.filter(g => g.side === 'Bride' && !(g.bucket || '').toLowerCase().includes('friend'));
  } else if (activeGuestSegment === 'bride_friends') {
    filtered = filtered.filter(g => g.side === 'Bride' && (g.bucket || '').toLowerCase().includes('friend'));
  } else if (activeGuestSegment === 'train') {
    filtered = filtered.filter(g => (g.travelMode || '').includes('Train (Thu Jan 21'));
  } else if (activeGuestSegment === 'flight') {
    filtered = filtered.filter(g => (g.travelMode || '').includes('Flight'));
  } else if (activeGuestSegment === 'followup') {
    filtered = filtered.filter(g => g.ticketStatus === 'Follow-up Needed' || g.status === 'Ticket Follow-up Needed');
  } else if (activeGuestSegment === 'cab') {
    filtered = filtered.filter(g => g.needCab || (g.cabAssigned && g.cabAssigned.trim()) || (g.travelMode || '').includes('Flight') || (g.travelMode || '').includes('Own Train'));
  } else if (activeGuestSegment === 'reception') {
    filtered = filtered.filter(g => {
      const mode = g.travelMode || '';
      return g.attendingReception !== undefined
        ? !!g.attendingReception
        : (mode.includes('Reception Only') || (g.bucket || '').includes('Reception') || g.side === 'Groom');
    });
  }

  if (fTravel !== 'all') filtered = filtered.filter(g => g.travelMode === fTravel);
  if (fSide !== 'all') filtered = filtered.filter(g => g.side === fSide);
  if (q) {
    filtered = filtered.filter(g =>
      (g.name || '').toLowerCase().includes(q) ||
      (g.city || '').toLowerCase().includes(q) ||
      (g.travelDetails || '').toLowerCase().includes(q) ||
      (g.cabAssigned || '').toLowerCase().includes(q) ||
      (g.room || '').toLowerCase().includes(q) ||
      (g.notes || '').toLowerCase().includes(q)
    );
  }

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="10" style="padding: 32px 20px; text-align: center; color: var(--muted); font-family: var(--font-serif); font-size: 15px;">
          No guests in this view yet. Click <strong>➕ Add Guest / Family</strong>, <strong>📋 Bulk Paste List</strong>, or <strong>🔄 Merge Online RSVPs</strong> above!
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(g => {
    const mode = g.travelMode || 'Train (Thu Jan 21 Eve)';
    const isJbp = g.attendingJabalpur !== undefined ? !!g.attendingJabalpur : !mode.includes('Reception Only');
    const isRec = g.attendingReception !== undefined ? !!g.attendingReception : (mode.includes('Reception Only') || (g.bucket || '').includes('Reception') || g.side === 'Groom');
    const tStat = g.ticketStatus || (mode.includes('Train (Thu Jan 21') ? 'Train Group (Thu Jan 21)' : (mode.includes('Flight') || mode.includes('Own Train') ? 'Follow-up Needed' : 'N/A'));
    const isFollowup = isJbp && (tStat === 'Follow-up Needed' || g.status === 'Ticket Follow-up Needed');
    const parts = splitTravelDetails(g);

    const travelBadgeColor = mode.includes('Train (Thu Jan 21')
      ? 'background: #e3f2fd; color: #0d47a1; border: 1px solid #90caf9;'
      : (mode.includes('Flight')
        ? 'background: #fff8e1; color: #8c5b00; border: 1px solid #ffe082;'
        : 'background: var(--ivory-warm); color: var(--forest); border: 1px solid var(--line);');

    return `
      <tr style="border-bottom: 1px solid var(--line); ${isFollowup ? 'background: rgba(255, 248, 225, 0.45);' : ''}">
        <td style="padding: 10px;">
          <strong style="color: var(--forest); font-size: 14px;">${escapeHtml(g.name)}</strong>
          ${g.phone ? `<div style="font-size: 11.5px; color: var(--muted);">📞 ${escapeHtml(g.phone)}</div>` : ''}
          <div style="display: flex; gap: 5px; flex-wrap: wrap; margin-top: 4px;">
            <button type="button" onclick="quickUpdateGuestField('${g.id}', 'attendingJabalpur', ${!isJbp})" style="font-size: 10.5px; padding: 2px 7px; border-radius: 99px; cursor: pointer; font-weight: 600; ${isJbp ? 'background: #e8f5e9; color: #1b5e20; border: 1px solid #a5d6a7;' : 'background: #f5f5f5; color: #757575; border: 1px solid #ddd;'}" title="Click to toggle Jabalpur Wedding attendance">
              🏰 JBP: ${isJbp ? '✅ Yes' : '❌ No'}
            </button>
            <button type="button" onclick="quickUpdateGuestField('${g.id}', 'attendingReception', ${!isRec})" style="font-size: 10.5px; padding: 2px 7px; border-radius: 99px; cursor: pointer; font-weight: 600; ${isRec ? 'background: #fff3e0; color: #8c5b00; border: 1px solid #ffcc80;' : 'background: #f5f5f5; color: #757575; border: 1px solid #ddd;'}" title="Click to toggle Faridabad Reception (Jan 25) attendance">
              🥂 Reception: ${isRec ? '✅ Yes' : '❌ No'}
            </button>
          </div>
          ${g.notes ? `<div style="font-size: 11.5px; color: var(--sage-dk); font-style: italic; margin-top: 3px;">${escapeHtml(g.notes)}</div>` : ''}
        </td>
        <td style="padding: 10px; font-size: 12.5px;">
          <div style="display: flex; gap: 4px; flex-direction: column;">
            <select onchange="quickUpdateGuestField('${g.id}', 'side', this.value)" class="field-input" style="padding: 3px 6px; font-size: 11.5px;">
              <option value="Groom" ${g.side === 'Groom' ? 'selected' : ''}>🤵 Groom Side</option>
              <option value="Bride" ${g.side === 'Bride' ? 'selected' : ''}>👰 Bride Side</option>
              <option value="Both" ${g.side === 'Both' ? 'selected' : ''}>💛 Common</option>
            </select>
            <select onchange="quickUpdateGuestField('${g.id}', 'bucket', this.value)" class="field-input" style="padding: 3px 6px; font-size: 11.5px;">
              <option value="Family" ${(g.bucket || '').includes('Family') ? 'selected' : ''}>👨‍👩‍👧‍👦 Family</option>
              <option value="Friends" ${(g.bucket || '').includes('Friend') ? 'selected' : ''}>🎉 Friends</option>
              <option value="Reception Only" ${(g.bucket || '').includes('Reception') ? 'selected' : ''}>🥂 Reception Only</option>
            </select>
          </div>
        </td>
        <td style="padding: 10px; text-align: center;">
          <input type="number" min="1" value="${escapeHtml(g.heads || 1)}" onchange="quickUpdateGuestField('${g.id}', 'heads', parseInt(this.value,10)||1)" class="field-input" style="width: 54px; text-align: center; padding: 4px; font-weight: 700; color: var(--forest);" />
        </td>
        <td style="padding: 10px;">
          <div style="display: flex; flex-direction: column; gap: 4px;">
            <select onchange="quickUpdateGuestField('${g.id}', 'travelMode', this.value)" class="field-input" style="${travelBadgeColor} padding: 4px 8px; font-size: 11.5px; font-weight: 600;">
              <option value="Train (Thu Jan 21 Eve)" ${mode === 'Train (Thu Jan 21 Eve)' ? 'selected' : ''}>🚆 Train (Thu Jan 21)</option>
              <option value="Flight (Own Plane)" ${mode === 'Flight (Own Plane)' ? 'selected' : ''}>✈️ Flight (Plane)</option>
              <option value="Own Train / Car" ${mode === 'Own Train / Car' ? 'selected' : ''}>🚆/🚗 Own Train / Car</option>
              <option value="Local Jabalpur" ${mode === 'Local Jabalpur' ? 'selected' : ''}>🏠 Local Jabalpur</option>
              <option value="Faridabad Reception Only" ${mode === 'Faridabad Reception Only' ? 'selected' : ''}>🥂 Reception Only</option>
            </select>
            <select onchange="quickUpdateGuestField('${g.id}', 'ticketStatus', this.value)" class="field-input" style="padding: 3px 6px; font-size: 11px; ${isFollowup ? 'border-color: #e67e22; background: #fff3cd; color: #8c5b00; font-weight: 700;' : ''}">
              <option value="Follow-up Needed" ${tStat === 'Follow-up Needed' ? 'selected' : ''}>⏳ Follow-up for Ticket</option>
              <option value="Ticket Booked" ${tStat === 'Ticket Booked' ? 'selected' : ''}>🎟️ Ticket Received</option>
              <option value="Train Group (Thu Jan 21)" ${tStat === 'Train Group (Thu Jan 21)' ? 'selected' : ''}>🚆 Family Train List</option>
              <option value="N/A" ${tStat === 'N/A' ? 'selected' : ''}>— N/A</option>
            </select>
          </div>
        </td>
        <td style="padding: 10px;">
          <input type="text" value="${escapeHtml(parts.flightTrainNo || '')}" placeholder="e.g. 12191 / 6E-782" onchange="quickUpdateGuestField('${g.id}', 'flightTrainNo', this.value)" class="field-input" style="padding: 5px 8px; font-size: 12px; min-width: 110px;" />
        </td>
        <td style="padding: 10px;">
          <input type="date" value="${escapeHtml(parts.arrivalDate || '')}" onchange="quickUpdateGuestField('${g.id}', 'arrivalDate', this.value)" class="field-input" style="padding: 5px 8px; font-size: 12px; min-width: 130px;" />
        </td>
        <td style="padding: 10px;">
          <input type="time" value="${escapeHtml(parts.arrivalTime || '')}" onchange="quickUpdateGuestField('${g.id}', 'arrivalTime', this.value)" class="field-input" style="padding: 5px 8px; font-size: 12px; min-width: 100px;" />
        </td>
        <td style="padding: 10px;">
          <input type="text" value="${escapeHtml(g.cabAssigned || '')}" placeholder="Assign Airport/Stn Cab…" onchange="quickUpdateGuestField('${g.id}', 'cabAssigned', this.value)" class="field-input" style="padding: 5px 8px; font-size: 12px; min-width: 135px;" />
        </td>
        <td style="padding: 10px;">
          <input type="text" value="${escapeHtml(g.room || '')}" placeholder="Vijan Mahal Room…" onchange="quickUpdateGuestField('${g.id}', 'room', this.value)" class="field-input" style="padding: 5px 8px; font-size: 12px; max-width: 120px;" />
        </td>
        <td style="padding: 10px; text-align: right; white-space: nowrap;">
          <button class="btn-primary-action" style="padding: 5px 10px; font-size: 10.5px; background: #16a765; border-color: #16a765;" onclick="sendGuestWhatsApp('${g.id}')" title="Send WhatsApp Follow-Up & Guest App Link">💬 WhatsApp</button>
          <button class="btn-ghost" style="padding: 4px 7px; font-size: 11px;" onclick="editGuestItem('${g.id}')" title="Edit Full Details">✏️</button>
          <button class="btn-ghost" style="padding: 4px 7px; font-size: 11px; color: #a93226;" onclick="deleteGuestItem('${g.id}')" title="Remove">✕</button>
        </td>
      </tr>
    `;
  }).join('');
}

function quickUpdateGuestField(id, field, value) {
  const g = (data.masterGuests || []).find(x => x.id === id);
  if (!g) return;
  g[field] = value;
  saveData();
  // Fire-and-forget: patch the underlying public.rsvps row so the guest view
  // (which reads from rsvps) shows the owner's edit immediately. Works only
  // when the Supabase UPDATE policy for anon is in place; silently logs
  // otherwise. Independently, an auto-push of the cloud snapshot carries
  // owner-side fields (room, cab) through to the guest view either way.
  syncGuestEditToRsvp(g, field, value);
  autoPushSnapshotDebounced();
  renderMasterGuests();
}

// Map a local masterGuest field change to the equivalent Supabase RSVP column
// (or a nested key inside the row's `wish_message` [META] JSON), then PATCH
// the row. Guests only have a linked RSVP row when they came in through the
// online form (supabaseId starts with "sb_"); manually added guests skip this.
async function syncGuestEditToRsvp(guest, field, value) {
  try {
    if (!guest || !guest.supabaseId || !String(guest.supabaseId).startsWith('sb_')) return;
    const rsvpId = String(guest.supabaseId).slice(3);
    if (!rsvpId) return;
    const row = (rsvpsCache || []).find(r => r.id === rsvpId);
    if (!row) return;

    const meta = parseRsvpMeta(row);
    const patch = {};
    const metaFields = new Set();

    switch (field) {
      case 'phone':              patch.phone = value || ''; break;
      case 'arrivalDate':        patch.arrival_date = value || null; break;
      case 'arrivalTime':        patch.arrival_time = value || null; break;
      case 'side':               patch.side = (String(value).toLowerCase().startsWith('g')) ? 'groom' : 'bride'; break;
      case 'attendingJabalpur':  meta.attendingJabalpur  = !!value; metaFields.add(field); break;
      case 'attendingReception': meta.attendingReception = !!value; metaFields.add(field); break;
      case 'travelMode':         meta.transportMode  = value || ''; metaFields.add(field); break;
      case 'flightTrainNo':      meta.flightTrainNo  = value || ''; metaFields.add(field); break;
      case 'ticketStatus':       meta.ticketStatus   = value || ''; metaFields.add(field); break;
      case 'bucket':             meta.group          = value || 'Friends'; metaFields.add(field); break;
      case 'needCab':            meta.needCab        = !!value; metaFields.add(field); break;
      case 'notes':              meta.note           = value || ''; metaFields.add(field); break;
      // Owner-only fields that don't belong in the RSVP row:
      case 'room':
      case 'cabAssigned':
      case 'heads':
      case 'status':
      case 'name':
      case 'city':
        return;
      default: return;
    }
    if (metaFields.size) patch.wish_message = '[META]' + JSON.stringify(meta);

    const res = await fetch(`${SUPABASE_URL}/rest/v1/rsvps?id=eq.${encodeURIComponent(rsvpId)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(patch)
    });
    if (!res.ok) {
      console.warn('RSVP sync skipped (need UPDATE policy on public.rsvps):', res.status);
      return;
    }
    // Keep the local rsvpsCache in step so renderRsvps shows the edit instantly.
    Object.assign(row, patch);
  } catch (err) {
    console.warn('RSVP sync error:', err);
  }
}

// Debounced Push-Cloud so rapid inline edits don't fire one request per
// keystroke. The guest view's pullPublicGuestRoster() merges snapshot fields
// on top of the live RSVP row, so owner-only fields (room, cab) and any
// edits made before the UPDATE policy is in place still reach guests.
let _autoPushTimer = null;
function autoPushSnapshotDebounced() {
  if (_autoPushTimer) clearTimeout(_autoPushTimer);
  _autoPushTimer = setTimeout(() => {
    _autoPushTimer = null;
    try { pushPlannerStateToCloud(false); } catch (e) { console.warn('auto-push failed', e); }
  }, 2500);
}

// 1-Click Smart WhatsApp Dispatch (Tailored for Ticket Follow-up, Train Coach, Airport Cab & Guest App Portal Link)
function sendGuestWhatsApp(id) {
  const g = (data.masterGuests || []).find(x => x.id === id);
  if (!g) return;
  const guestAppUrl = document.getElementById('qrGuestAppUrlInput')?.value || (window.location.origin + window.location.pathname + '?role=viewer');
  const firstName = (g.name || 'Guest').split(' ')[0];
  const mode = g.travelMode || '';
  const tStat = g.ticketStatus || '';

  let msg = '';
  if (tStat === 'Follow-up Needed' || g.status === 'Ticket Follow-up Needed') {
    msg = `Hi ${g.name}! 🙏 So excited to celebrate with you at Vijan Mahal, Jabalpur (Jan 22–24, 2027) for Mitali & Animesh's wedding!\n\nQuick follow-up: Have you booked your flight/train tickets to Jabalpur yet? Please reply with your Flight/Train No. and Arrival Date & Time so we can arrange your Airport/Station Cab pickup to Vijan Mahal 🚕.\n\nAlso, here is your link to our Wedding Guest App Portal:\n${guestAppUrl}&guest=${encodeURIComponent(firstName)}`;
  } else if (mode.includes('Train (Thu Jan 21')) {
    msg = `Namaste ${g.name}! 🙏 Here are your travel & stay details for Mitali & Animesh's wedding:\n🚆 Family Train (Faridabad → Jabalpur): Departs Thu Jan 21 evening, reaches Fri Jan 22 at 7:00 AM${g.travelDetails ? '\n🎟️ Coach/Berth: ' + g.travelDetails : ''}${g.room ? '\n🏨 Vijan Mahal Room: ' + g.room : ''}\n\nExplore the full event schedule, Vijan Mahal map, Wishes Wall & Shared Photo Album in our Guest App:\n${guestAppUrl}&guest=${encodeURIComponent(firstName)}`;
  } else {
    msg = `Hi ${g.name}! 🙏 Here are your confirmed details for Mitali & Animesh's wedding at Vijan Mahal, Jabalpur (Jan 22–24, 2027):${g.travelDetails ? '\n✈️ Arrival: ' + g.travelDetails : ''}${g.cabAssigned ? '\n🚕 Airport/Station Cab: ' + g.cabAssigned : ''}${g.room ? '\n🏨 Vijan Mahal Room: ' + g.room : ''}\n\nOpen our Wedding Guest App for the full schedule, maps & photo sharing:\n${guestAppUrl}&guest=${encodeURIComponent(firstName)}`;
  }

  const cleanPhone = (g.phone || '').replace(/[^0-9]/g, '');
  const waUrl = cleanPhone
    ? `https://wa.me/${cleanPhone.length === 10 ? '91' + cleanPhone : cleanPhone}?text=${encodeURIComponent(msg)}`
    : `https://wa.me/?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, '_blank');
}

function saveGuestItem(event) {
  event.preventDefault();
  const id = document.getElementById('gId').value || ('g_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5));
  const attendJbpEl = document.getElementById('gAttendJabalpur');
  const attendRecEl = document.getElementById('gAttendReception');
  const item = {
    id,
    name: document.getElementById('gName').value.trim(),
    side: document.getElementById('gSide').value,
    bucket: document.getElementById('gBucket').value,
    heads: parseInt(document.getElementById('gHeads').value, 10) || 1,
    attendingJabalpur: attendJbpEl ? attendJbpEl.value === 'yes' : true,
    attendingReception: attendRecEl ? attendRecEl.value === 'yes' : true,
    travelMode: document.getElementById('gTravelMode').value,
    ticketStatus: document.getElementById('gTicketStatus').value,
    travelDetails: document.getElementById('gTravelDetails').value.trim(),
    cabAssigned: document.getElementById('gCab').value.trim(),
    room: document.getElementById('gRoom').value.trim(),
    status: document.getElementById('gStatus').value,
    phone: document.getElementById('gPhone').value.trim(),
    city: document.getElementById('gCity').value.trim(),
    notes: document.getElementById('gNotes').value.trim()
  };
  const idx = (data.masterGuests || []).findIndex(x => x.id === id);
  if (idx >= 0) {
    // Preserve the supabaseId link so edits keep syncing back to public.rsvps.
    item.supabaseId = data.masterGuests[idx].supabaseId || item.supabaseId;
    data.masterGuests[idx] = item;
  } else {
    data.masterGuests.unshift(item);
  }
  saveData();
  // Sync every editable field back to the linked RSVP row (skipped for
  // owner-only fields and for guests that weren't added via the online form).
  ['phone','side','bucket','attendingJabalpur','attendingReception',
   'travelMode','ticketStatus','notes']
    .forEach(f => syncGuestEditToRsvp(item, f, item[f]));
  autoPushSnapshotDebounced();
  resetGuestForm();
  renderMasterGuests();
}

function editGuestItem(id) {
  const g = (data.masterGuests || []).find(x => x.id === id);
  if (!g) return;
  const mode = g.travelMode || 'Train (Thu Jan 21 Eve)';
  const isJbp = g.attendingJabalpur !== undefined ? !!g.attendingJabalpur : !mode.includes('Reception Only');
  const isRec = g.attendingReception !== undefined ? !!g.attendingReception : (mode.includes('Reception Only') || (g.bucket || '').includes('Reception') || g.side === 'Groom');
  document.getElementById('gId').value = g.id;
  document.getElementById('gName').value = g.name || '';
  document.getElementById('gSide').value = g.side || 'Groom';
  document.getElementById('gBucket').value = g.bucket || 'Family';
  document.getElementById('gHeads').value = g.heads || 1;
  if (document.getElementById('gAttendJabalpur')) document.getElementById('gAttendJabalpur').value = isJbp ? 'yes' : 'no';
  if (document.getElementById('gAttendReception')) document.getElementById('gAttendReception').value = isRec ? 'yes' : 'no';
  document.getElementById('gTravelMode').value = g.travelMode || 'Train (Thu Jan 21 Eve)';
  document.getElementById('gTicketStatus').value = g.ticketStatus || 'Train Group (Thu Jan 21)';
  document.getElementById('gTravelDetails').value = g.travelDetails || '';
  document.getElementById('gCab').value = g.cabAssigned || '';
  document.getElementById('gRoom').value = g.room || '';
  document.getElementById('gStatus').value = g.status || 'Confirmed';
  document.getElementById('gPhone').value = g.phone || '';
  document.getElementById('gCity').value = g.city || '';
  document.getElementById('gNotes').value = g.notes || '';
  document.getElementById('guestFormHeading').textContent = '✏️ Edit Guest: ' + g.name;
  document.getElementById('guestAddDrawer').classList.remove('hidden');
  document.getElementById('guestAddDrawer').scrollIntoView({ behavior: 'smooth' });
}

function resetGuestForm() {
  document.getElementById('guestManagerForm').reset();
  document.getElementById('gId').value = '';
  document.getElementById('guestFormHeading').textContent = '➕ Add or Edit Guest / Family Entry';
  document.getElementById('guestAddDrawer').classList.add('hidden');
}

function deleteGuestItem(id) {
  if (!confirm('Remove this guest from the list?')) return;
  data.masterGuests = (data.masterGuests || []).filter(x => x.id !== id);
  saveData();
  renderMasterGuests();
}

function bulkImportGuests(event) {
  event.preventDefault();
  const raw = document.getElementById('bulkGuestText').value.trim();
  if (!raw) return;
  const side = document.getElementById('bulkSide').value;
  const travelMode = document.getElementById('bulkTravelMode').value;
  const bucket = document.getElementById('bulkBucket').value;
  const ticketStatus = travelMode.includes('Train (Thu Jan 21')
    ? 'Train Group (Thu Jan 21)'
    : (travelMode.includes('Flight') || travelMode.includes('Own Train') ? 'Follow-up Needed' : 'N/A');

  const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  lines.forEach(line => {
    const parts = line.split(',');
    const name = parts[0].trim();
    const heads = parts[1] ? (parseInt(parts[1].trim(), 10) || 1) : 1;
    if (name) {
      data.masterGuests.push({
        id: 'g_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        name,
        side,
        bucket,
        heads,
        travelMode,
        ticketStatus,
        travelDetails: '',
        cabAssigned: (travelMode.includes('Flight') || travelMode.includes('Own Train')) ? '🚕 Cab Pending Ticket' : '',
        room: '',
        status: ticketStatus === 'Follow-up Needed' ? 'Ticket Follow-up Needed' : 'Confirmed',
        phone: '',
        city: side === 'Groom' ? 'Faridabad' : 'Jabalpur',
        notes: ''
      });
    }
  });
  saveData();
  document.getElementById('bulkGuestText').value = '';
  document.getElementById('guestBulkDrawer').classList.add('hidden');
  renderMasterGuests();
}

function exportMasterGuestsCsv() {
  const list = data.masterGuests || [];
  if (!list.length) { alert('No guests in your master list yet.'); return; }
  const headers = ['name', 'side', 'bucket', 'heads', 'travelMode', 'ticketStatus', 'travelDetails', 'cabAssigned', 'room', 'status', 'phone', 'city', 'notes'];
  const rows = list.map(g => headers.map(h => {
    const v = g[h] == null ? '' : String(g[h]).replace(/"/g, '""');
    return /[",\n]/.test(v) ? `"${v}"` : v;
  }).join(','));
  const csv = headers.join(',') + '\n' + rows.join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `saatphere-master-guests-${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ========================================================
// 4. STAY & VIJAN MAHAL ROOM ALLOCATION MANAGER
// ========================================================
function renderRoomsManager() {
  const grid = document.getElementById('rooms-dynamic-grid');
  if (!grid) return;
  const list = data.roomsList || [];
  const totalAssigned = list.reduce((acc, r) => acc + (parseInt(r.heads, 10) || 0), 0);
  setText('stay-rooms-count', list.length);
  setText('stay-assigned-heads', totalAssigned);

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="placeholder-card" style="grid-column: 1 / -1; text-align: center; padding: 34px 20px;">
        <div style="font-size: 36px; margin-bottom: 8px;">🏨</div>
        <div style="font-family: var(--font-display); font-size: 19px; color: var(--forest); margin-bottom: 6px;">No Vijan Mahal rooms assigned yet</div>
        <p style="font-family: var(--font-serif); font-style: italic; color: var(--muted); font-size: 14.5px; max-width: 480px; margin: 0 auto;">
          Click <strong>➕ Add Room / Suite Assignment</strong> above to allocate Vijan Mahal rooms to family &amp; friends arriving by train or plane.
        </p>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(r => `
    <div class="vendor-card" style="display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <span style="font-family: var(--font-marc); font-size: 10.5px; letter-spacing: 1.5px; text-transform: uppercase; color: var(--sage-dk);">🏨 ${escapeHtml(r.type || 'Vijan Mahal Room')}</span>
          <button onclick="deleteRoomItem('${r.id}')" style="color: var(--muted); font-size: 14px;">✕</button>
        </div>
        <div style="font-family: var(--font-display); font-size: 21px; font-weight: 700; color: var(--forest); margin-top: 4px;">${escapeHtml(r.number)}</div>
        <div style="font-family: var(--font-serif); font-size: 16px; font-weight: 600; color: var(--ink); margin-top: 6px;">👥 ${escapeHtml(r.guests)} (${escapeHtml(r.heads || 2)} heads)</div>
        <div style="font-size: 12.5px; color: var(--muted); margin-top: 8px;">
          <div><strong>In:</strong> ${escapeHtml(r.checkIn || 'Fri Jan 22 · 12:00 PM')}</div>
          <div><strong>Out:</strong> ${escapeHtml(r.checkOut || 'Sun Jan 24 · 11:00 AM')}</div>
        </div>
        ${r.notes ? `<div style="margin-top: 8px; padding: 6px 10px; background: var(--ivory); border-radius: 8px; font-size: 12.5px; font-style: italic;">${escapeHtml(r.notes)}</div>` : ''}
      </div>
    </div>
  `).join('');
}

function saveRoomItem(event) {
  event.preventDefault();
  const item = {
    id: 'rm_' + Date.now(),
    number: document.getElementById('rmNumber').value.trim(),
    type: document.getElementById('rmType').value.trim(),
    guests: document.getElementById('rmGuests').value.trim(),
    heads: parseInt(document.getElementById('rmHeads').value, 10) || 2,
    checkIn: document.getElementById('rmCheckIn').value.trim(),
    checkOut: document.getElementById('rmCheckOut').value.trim(),
    notes: document.getElementById('rmNotes').value.trim()
  };
  data.roomsList.push(item);
  saveData();
  document.getElementById('roomManagerForm').reset();
  document.getElementById('roomAddDrawer').classList.add('hidden');
  renderRoomsManager();
}

function deleteRoomItem(id) {
  if (!confirm('Remove this room assignment?')) return;
  data.roomsList = (data.roomsList || []).filter(x => x.id !== id);
  saveData();
  renderRoomsManager();
}

// ========================================================
// 5. TASKS & RITUALS MANAGER + HOME PRIORITY QUEUE
// ========================================================
function renderTasksManager() {
  const list = data.tasksList || [];
  const openTasks = list.filter(t => t.status !== 'done');
  setText('home-tasks-open', openTasks.length);

  // Render Priority Queue on Home tab
  const homeList = document.getElementById('home-priority-list');
  if (homeList) {
    if (list.length === 0) {
      homeList.innerHTML = `<div class="placeholder-card">No priority actions yet — add one above!</div>`;
    } else {
      homeList.innerHTML = list.slice(0, 8).map(t => `
        <div class="next-item" style="${t.status === 'done' ? 'opacity: 0.55; text-decoration: line-through;' : ''}">
          <input type="checkbox" ${t.status === 'done' ? 'checked' : ''} onchange="toggleTaskDone('${t.id}')" style="width: 18px; height: 18px; accent-color: var(--forest); cursor: pointer;" />
          <span class="next-pill">${escapeHtml(t.category || 'Action')}</span>
          <div style="flex: 1;">
            <strong>${escapeHtml(t.title)}</strong>
            ${t.owner ? `<span style="font-size: 12px; color: var(--muted); margin-left: 6px;">· 👤 ${escapeHtml(t.owner)}</span>` : ''}
          </div>
          <button onclick="deleteTaskItem('${t.id}')" style="color: var(--muted); font-size: 14px; padding: 2px 6px;" title="Remove">✕</button>
        </div>
      `).join('');
    }
  }

  // Render full Tasks Manager tab
  const tasksBox = document.getElementById('tasks-dynamic-list');
  if (!tasksBox) return;

  const fCat = document.getElementById('task-filter-cat')?.value || 'all';
  const fStatus = document.getElementById('task-filter-status')?.value || 'all';

  let filtered = list;
  if (fCat !== 'all') filtered = filtered.filter(t => t.category === fCat);
  if (fStatus !== 'all') filtered = filtered.filter(t => (fStatus === 'done' ? t.status === 'done' : t.status !== 'done'));

  if (filtered.length === 0) {
    tasksBox.innerHTML = `<div class="placeholder-card" style="text-align: center;">No tasks match this filter. Use the form above to add a task or ritual item!</div>`;
    return;
  }

  tasksBox.innerHTML = filtered.map(t => `
    <div class="next-item" style="${t.status === 'done' ? 'opacity: 0.6; background: #f4f9f5;' : ''}">
      <input type="checkbox" ${t.status === 'done' ? 'checked' : ''} onchange="toggleTaskDone('${t.id}')" style="width: 19px; height: 19px; accent-color: var(--forest); cursor: pointer;" />
      <span class="next-pill">${escapeHtml(t.category)}</span>
      <div style="flex: 1;">
        <div style="font-weight: 600; color: var(--ink); ${t.status === 'done' ? 'text-decoration: line-through;' : ''}">${escapeHtml(t.title)}</div>
        <div style="font-size: 12.5px; color: var(--muted);">
          ${t.owner ? `👤 Assigned: <strong>${escapeHtml(t.owner)}</strong>` : ''}
          ${t.due ? ` · 📅 Due: ${escapeHtml(t.due)}` : ''}
          ${t.notes ? ` · 📝 ${escapeHtml(t.notes)}` : ''}
        </div>
      </div>
      <button onclick="deleteTaskItem('${t.id}')" style="color: #a93226; font-size: 14px; padding: 4px 8px;">✕</button>
    </div>
  `).join('');
}

function quickAddHomeAction(event) {
  event.preventDefault();
  const badge = document.getElementById('quickActionBadge').value.trim() || '⚡ Priority';
  const title = document.getElementById('quickActionTitle').value.trim();
  if (!title) return;
  data.tasksList.unshift({
    id: 't_' + Date.now(),
    title,
    category: badge,
    owner: 'Animesh & Mitali',
    due: '',
    priority: 'High',
    notes: '',
    status: 'open'
  });
  saveData();
  document.getElementById('quickActionBadge').value = '';
  document.getElementById('quickActionTitle').value = '';
  renderTasksManager();
}

function saveTaskItem(event) {
  event.preventDefault();
  const title = document.getElementById('tTitle').value.trim();
  if (!title) return;
  data.tasksList.unshift({
    id: 't_' + Date.now(),
    title,
    category: document.getElementById('tCategory').value,
    owner: document.getElementById('tOwner').value.trim(),
    due: document.getElementById('tDue').value,
    priority: document.getElementById('tPriority').value,
    notes: document.getElementById('tNotes').value.trim(),
    status: 'open'
  });
  saveData();
  document.getElementById('taskAddForm').reset();
  renderTasksManager();
}

function toggleTaskDone(id) {
  const t = (data.tasksList || []).find(x => x.id === id);
  if (!t) return;
  t.status = t.status === 'done' ? 'open' : 'done';
  saveData();
  renderTasksManager();
}

function deleteTaskItem(id) {
  data.tasksList = (data.tasksList || []).filter(x => x.id !== id);
  saveData();
  renderTasksManager();
}

// ========================================================
// 6. COMMUNICATIONS & IDEAS MANAGERS + LIVESTREAM
// ========================================================
function renderCommsManager() {
  const grid = document.getElementById('comms-dynamic-grid');
  if (!grid) return;
  const list = data.commsList || [];
  grid.innerHTML = list.map(c => `
    <div class="vendor-card" style="display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <span style="font-family: var(--font-marc); font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: var(--sage-dk);">👥 ${escapeHtml(c.audience || 'Guests')}</span>
          <button onclick="deleteCommsTemplate('${c.id}')" style="color: var(--muted);">✕</button>
        </div>
        <div style="font-family: var(--font-display); font-size: 18px; font-weight: 700; color: var(--forest); margin: 4px 0 10px;">${escapeHtml(c.title)}</div>
        <div style="padding: 12px; background: var(--ivory); border-radius: 10px; font-family: var(--font-serif); font-size: 14.5px; color: var(--ink); line-height: 1.5; white-space: pre-wrap;">${escapeHtml(c.body)}</div>
      </div>
      <div style="margin-top: 12px; display: flex; gap: 8px;">
        <button class="btn-primary-action" style="padding: 7px 14px; font-size: 11px;" onclick="copyCommsText('${c.id}')">📋 Copy for WhatsApp</button>
      </div>
    </div>
  `).join('');
}

function saveCommsTemplate(event) {
  event.preventDefault();
  data.commsList.unshift({
    id: 'cm_' + Date.now(),
    title: document.getElementById('cmTitle').value.trim(),
    audience: document.getElementById('cmAudience').value.trim(),
    body: document.getElementById('cmBody').value.trim()
  });
  saveData();
  event.target.reset();
  document.getElementById('commsAddDrawer').classList.add('hidden');
  renderCommsManager();
}

function copyCommsText(id) {
  const item = (data.commsList || []).find(x => x.id === id);
  if (!item) return;
  navigator.clipboard.writeText(item.body).then(() => alert('Copied message to clipboard! Ready to paste into WhatsApp.'));
}

function deleteCommsTemplate(id) {
  if (!confirm('Delete this message template?')) return;
  data.commsList = (data.commsList || []).filter(x => x.id !== id);
  saveData();
  renderCommsManager();
}

function renderIdeasManager() {
  const grid = document.getElementById('ideas-dynamic-grid');
  if (!grid) return;
  const list = data.ideasList || [];
  if (list.length === 0) {
    grid.innerHTML = `<div class="placeholder-card" style="grid-column: 1 / -1; text-align: center;">No ideas or outfit links yet. Click <strong>➕ Add Idea / Outfit / Gift</strong> above!</div>`;
    return;
  }
  grid.innerHTML = list.map(item => `
    <div class="vendor-card" style="display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div style="display: flex; justify-content: space-between;">
          <span style="font-family: var(--font-marc); font-size: 10px; letter-spacing: 1.4px; text-transform: uppercase; color: var(--sage-dk);">${escapeHtml(item.category)}</span>
          <button onclick="deleteIdeaCard('${item.id}')" style="color: var(--muted);">✕</button>
        </div>
        <div style="font-family: var(--font-display); font-size: 19px; font-weight: 700; color: var(--forest); margin-top: 4px;">${escapeHtml(item.title)}</div>
        ${item.img ? `<div style="margin: 10px 0; border-radius: 10px; overflow: hidden; max-height: 180px;"><img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.title)}" style="width: 100%; height: 100%; object-fit: cover;" /></div>` : ''}
        ${item.notes ? `<p style="font-family: var(--font-serif); font-size: 14.5px; color: var(--ink-soft); margin-top: 8px;">${escapeHtml(item.notes)}</p>` : ''}
      </div>
      ${item.link ? `<div style="margin-top: 10px;"><a href="${escapeHtml(item.link.startsWith('http') ? item.link : 'https://' + item.link)}" target="_blank" style="font-size: 12.5px; font-weight: 600;">🔗 Open Reference Link →</a></div>` : ''}
    </div>
  `).join('');
}

function saveIdeaCard(event) {
  event.preventDefault();
  data.ideasList.unshift({
    id: 'id_' + Date.now(),
    title: document.getElementById('idTitle').value.trim(),
    category: document.getElementById('idCat').value,
    link: document.getElementById('idLink').value.trim(),
    img: document.getElementById('idImg').value.trim(),
    notes: document.getElementById('idNotes').value.trim()
  });
  saveData();
  event.target.reset();
  document.getElementById('ideaAddDrawer').classList.add('hidden');
  renderIdeasManager();
}

function deleteIdeaCard(id) {
  data.ideasList = (data.ideasList || []).filter(x => x.id !== id);
  saveData();
  renderIdeasManager();
}

function renderLivestreamManager() {
  const ls = data.livestream || defaultData().livestream;
  const urlIn = document.getElementById('lsUrlInput');
  const noteIn = document.getElementById('lsNoteInput');
  if (urlIn) urlIn.value = ls.url || '';
  if (noteIn) noteIn.value = ls.note || '';

  const card = document.getElementById('livestream-display-card');
  if (!card) return;
  if (ls.url) {
    card.innerHTML = `
      <div style="font-size: 64px; margin-bottom: 10px;">📡</div>
      <h3 style="font-family: var(--font-display); font-size: 28px; margin-bottom: 10px; color: var(--champagne);">Live Stream Ready</h3>
      <p style="font-family: var(--font-serif); font-style: italic; font-size: 17px; color: var(--gold-lt); max-width: 520px; margin: 0 auto 20px;">${escapeHtml(ls.note)}</p>
      <a href="${escapeHtml(ls.url)}" target="_blank" class="btn-primary-action" style="display: inline-block; padding: 14px 28px; font-size: 14px; background: var(--marigold); color: #2A1218; text-decoration: none;">▶️ Join Live Stream →</a>
    `;
  } else {
    card.innerHTML = `
      <div style="font-size: 64px; margin-bottom: 10px;">📡</div>
      <h3 style="font-family: var(--font-display); font-size: 28px; margin-bottom: 10px; color: var(--champagne);">Live Stream Coming Soon</h3>
      <p style="font-family: var(--font-serif); font-style: italic; font-size: 17px; color: var(--gold-lt); max-width: 520px; margin: 0 auto;">${escapeHtml(ls.note)}</p>
    `;
  }
}

function saveLivestreamConfig(event) {
  event.preventDefault();
  data.livestream = {
    url: document.getElementById('lsUrlInput').value.trim(),
    note: document.getElementById('lsNoteInput').value.trim() || defaultData().livestream.note
  };
  saveData();
  renderLivestreamManager();
}

// ========================================================
// 7. BUDGET & 3-WAY RETURN GIFTS MANAGER (with Qty × Unit Cost Calculator + Custom Categories)
// ========================================================
const PAYMENTS_KEY = 'saatphere_payments_india_v1';

function loadPayments() {
  try { return JSON.parse(localStorage.getItem(PAYMENTS_KEY) || '{}'); }
  catch (e) { return {}; }
}
function savePayments(p) { localStorage.setItem(PAYMENTS_KEY, JSON.stringify(p)); }

function getBudgetCategories() {
  return data.budgetCategories && data.budgetCategories.length ? data.budgetCategories : defaultData().budgetCategories;
}

function addCustomBudgetCategory(event) {
  event.preventDefault();
  const name = document.getElementById('bcName').value.trim();
  if (!name) return;
  const id = 'cat_' + Date.now();
  const target = parseFloat(document.getElementById('bcTarget').value) || 0;
  const defaultVendor = document.getElementById('bcVendor').value.trim() || name;
  const icon = document.getElementById('bcIcon').value.trim() || '✨';

  data.budgetCategories.push({ id, icon, name, target, defaultVendor, isPlaceholder: false });
  saveData();
  if (target > 0) {
    setPayment(id, { target, vendor_name: defaultVendor });
  }
  event.target.reset();
  document.getElementById('budgetAddCatDrawer').classList.add('hidden');
  mountPaymentTrackers();
  renderBudgetSummary();
  renderDashboard();
}

function deleteBudgetCategory(id) {
  if (!confirm('Remove this budget category?')) return;
  data.budgetCategories = getBudgetCategories().filter(c => c.id !== id);
  saveData();
  mountPaymentTrackers();
  renderBudgetSummary();
  renderDashboard();
}

function getPayment(id) {
  const p = loadPayments();
  return p[id] || { vendor_name: '', target: 0, qty: '', unit_cost: '', total: 0, deposit_amt: 0, deposit_paid: false, deposit_date: '', balance_due: '', balance_paid: false, notes: '' };
}

function setPayment(id, updates) {
  const p = loadPayments();
  const current = getPayment(id);
  const next = { ...current, ...updates };

  // If user updated qty or unit_cost and both are > 0, auto-calculate actual total
  if (('qty' in updates || 'unit_cost' in updates) && Number(next.qty) > 0 && Number(next.unit_cost) > 0) {
    next.total = Number(next.qty) * Number(next.unit_cost);
    const totalInput = document.getElementById(`pay-total-${id}`);
    if (totalInput) totalInput.value = next.total;
  }

  p[id] = next;
  savePayments(p);
  renderBudgetSummary();
  renderUpcomingPayments();
  renderDashboard();
  const summaryLine = document.getElementById(`pay-summary-${id}`);
  if (summaryLine) {
    const cur = getCurrency();
    const paidVal = (next.deposit_paid ? (next.deposit_amt || 0) : 0) + (next.balance_paid ? Math.max((next.total || 0) - (next.deposit_amt || 0), 0) : 0);
    const leftVal = Math.max((next.total || 0) - paidVal, 0);
    summaryLine.textContent = `Committed: ${cur}${fmtMoney(next.total)} · Paid: ${cur}${fmtMoney(paidVal)} · Left: ${cur}${fmtMoney(leftVal)}`;
  }
}

function paymentTrackerHTML(c) {
  const id = c.id;
  const isPlaceholder = c.isPlaceholder;
  const pay = getPayment(id);
  const cur = getCurrency();
  const vendorName = pay.vendor_name || c.defaultVendor || '';
  const paidVal = (pay.deposit_paid ? (pay.deposit_amt || 0) : 0) + (pay.balance_paid ? Math.max((pay.total || 0) - (pay.deposit_amt || 0), 0) : 0);
  const leftVal = Math.max((pay.total || 0) - paidVal, 0);

  return `
    <div style="background: rgba(255,255,255,0.92); border: 1px dashed rgba(212,163,89,0.5); border-radius: 12px; padding: 14px; margin-top: 10px;">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; margin-bottom: 10px;">
        <div>
          <label class="field-label">Vendor / Store / Details</label>
          <input type="text" value="${escapeHtml(vendorName)}" placeholder="Vendor or details" oninput="setPayment('${id}', {vendor_name: this.value})" class="field-input" style="padding: 6px 10px; font-size: 13px;">
        </div>
        <div>
          <label class="field-label">Target Budget (${cur})</label>
          <input type="number" value="${pay.target || ''}" placeholder="${isPlaceholder ? '0 (Empty Placeholder)' : 'Target ' + cur}" oninput="setPayment('${id}', {target: parseFloat(this.value) || 0})" class="field-input" style="padding: 6px 10px; font-size: 13px;">
        </div>
      </div>

      <!-- Optional Qty × Unit Price Calculator (for Mithai boxes, Lifafas, Home Goods, Tickets, Reception Plates) -->
      <div style="display: grid; grid-template-columns: 1fr 1fr 1.2fr; gap: 8px; margin-bottom: 10px; background: var(--ivory); padding: 8px 10px; border-radius: 10px; border: 1px solid var(--line);">
        <div>
          <label class="field-label">Qty (Boxes/Tickets/Plates)</label>
          <input type="number" value="${pay.qty || ''}" placeholder="e.g. 100" oninput="setPayment('${id}', {qty: parseFloat(this.value) || ''})" class="field-input" style="padding: 5px 8px; font-size: 12.5px;">
        </div>
        <div>
          <label class="field-label">× Unit Cost (${cur})</label>
          <input type="number" value="${pay.unit_cost || ''}" placeholder="e.g. 500" oninput="setPayment('${id}', {unit_cost: parseFloat(this.value) || ''})" class="field-input" style="padding: 5px 8px; font-size: 12.5px;">
        </div>
        <div>
          <label class="field-label">= Actual Total (${cur})</label>
          <input type="number" id="pay-total-${id}" value="${pay.total || ''}" placeholder="${isPlaceholder ? '0' : 'Total ' + cur}" oninput="setPayment('${id}', {total: parseFloat(this.value) || 0})" class="field-input" style="padding: 5px 8px; font-size: 12.5px; font-weight: 700;">
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 10px;">
        <div>
          <label class="field-label">Advance / Deposit (${cur})</label>
          <input type="number" value="${pay.deposit_amt || ''}" oninput="setPayment('${id}', {deposit_amt: parseFloat(this.value) || 0})" class="field-input" style="padding: 6px 10px; font-size: 13px;">
        </div>
        <div>
          <label class="field-label">Advance Paid?</label>
          <label style="display: flex; align-items: center; gap: 6px; padding: 6px 0; cursor: pointer;">
            <input type="checkbox" ${pay.deposit_paid ? 'checked' : ''} onchange="setPayment('${id}', {deposit_paid: this.checked})">
            <span style="font-family: var(--font-serif); font-size: 13px;">${pay.deposit_paid ? '✅ Paid' : 'Not yet'}</span>
          </label>
        </div>
        <div>
          <label class="field-label">Balance Due Date</label>
          <input type="date" value="${pay.balance_due || ''}" onchange="setPayment('${id}', {balance_due: this.value})" class="field-input" style="padding: 6px 10px; font-size: 12.5px;">
        </div>
        <div>
          <label class="field-label">Full Balance Paid?</label>
          <label style="display: flex; align-items: center; gap: 6px; padding: 6px 0; cursor: pointer;">
            <input type="checkbox" ${pay.balance_paid ? 'checked' : ''} onchange="setPayment('${id}', {balance_paid: this.checked})">
            <span style="font-family: var(--font-serif); font-size: 13px;">${pay.balance_paid ? '✅ Paid' : 'Pending'}</span>
          </label>
        </div>
      </div>

      <div style="margin-bottom: 8px;">
        <input type="text" value="${escapeHtml(pay.notes || '')}" placeholder="Notes (e.g. denomination breakdown, store address, receipt ref…)" oninput="setPayment('${id}', {notes: this.value})" class="field-input" style="padding: 6px 10px; font-size: 12.5px;" />
      </div>

      <div id="pay-summary-${id}" style="font-family: var(--font-marc); font-size: 11px; letter-spacing: 1px; color: var(--forest); text-transform: uppercase; font-weight: 600;">
        Committed: ${cur}${fmtMoney(pay.total)} · Paid: ${cur}${fmtMoney(paidVal)} · Left: ${cur}${fmtMoney(leftVal)}
      </div>
    </div>
  `;
}

function mountPaymentTrackers() {
  const grid = document.getElementById('payment-tracker-grid');
  if (!grid) return;
  const cats = getBudgetCategories();
  grid.innerHTML = cats.map(c => `
    <div style="background: ${c.isPlaceholder ? '#faf5ea' : '#fff'}; border: 1.5px ${c.isPlaceholder ? 'dashed' : 'solid'} var(--line); border-radius: 16px; padding: 16px; box-shadow: var(--shadow-sm); ${c.isPlaceholder ? 'opacity: 0.82;' : ''}">
      <div style="display: flex; justify-content: space-between; align-items: flex-start;">
        <div>
          <div style="font-family: var(--font-display); font-size: 17px; font-weight: 700; color: var(--forest); margin-bottom: 2px;">${c.icon} ${escapeHtml(c.name)}</div>
          <div style="font-family: var(--font-marc); font-size: 10px; letter-spacing: 1.4px; text-transform: uppercase; color: var(--muted);">${c.isPlaceholder ? 'Empty Placeholder · Vijan Mahal' : escapeHtml(c.defaultVendor)}</div>
        </div>
        <button onclick="deleteBudgetCategory('${c.id}')" title="Remove category" style="color: var(--muted); font-size: 13px; padding: 2px 6px;">✕</button>
      </div>
      ${paymentTrackerHTML(c)}
    </div>
  `).join('');
}

function renderBudgetSummary() {
  const p = loadPayments();
  const cur = getCurrency();
  const cats = getBudgetCategories();
  let totalTarget = 0, totalCommitted = 0, totalPaid = 0;

  cats.forEach(c => {
    const pay = p[c.id] || {};
    totalTarget += Number(pay.target !== undefined ? pay.target : c.target) || 0;
    totalCommitted += Number(pay.total) || 0;
    if (pay.deposit_paid) totalPaid += Number(pay.deposit_amt) || 0;
    if (pay.balance_paid) totalPaid += Math.max((Number(pay.total) || 0) - (Number(pay.deposit_amt) || 0), 0);
  });

  const pending = Math.max(totalCommitted - totalPaid, 0);
  const remaining = Math.max(totalTarget - totalPaid, 0);

  setText('budget-target', fmtMoney(totalTarget));
  setText('budget-actual', fmtMoney(totalCommitted));
  setText('budget-paid', fmtMoney(totalPaid));
  setText('budget-pending', fmtMoney(pending));
  setText('budget-remaining', fmtMoney(remaining));

  const tbody = document.getElementById('budget-table-body');
  if (tbody) {
    tbody.innerHTML = cats.map(c => {
      const pay = p[c.id] || {};
      const tgtVal = Number(pay.target !== undefined ? pay.target : c.target) || 0;
      const tgt = tgtVal > 0 ? cur + fmtMoney(tgtVal) : (c.isPlaceholder ? cur + '0 (Empty)' : '—');
      const act = pay.total ? cur + fmtMoney(pay.total) : (c.isPlaceholder ? cur + '0 (Empty)' : '—');
      const paidVal = (pay.deposit_paid ? (Number(pay.deposit_amt) || 0) : 0) + (pay.balance_paid ? Math.max((Number(pay.total) || 0) - (Number(pay.deposit_amt) || 0), 0) : 0);
      const paidStr = cur + fmtMoney(paidVal);
      let statusStr = c.isPlaceholder ? 'Empty placeholder (Vijan Mahal, Jabalpur)' : 'Not started';
      if (pay.balance_paid) statusStr = '✅ Paid in full';
      else if (pay.deposit_paid) statusStr = '💳 Advance paid';
      else if (pay.total > 0) statusStr = '📝 Committed';
      const qtyNote = (pay.qty && pay.unit_cost) ? ` · (${pay.qty} × ${cur}${fmtMoney(pay.unit_cost)})` : '';
      return `<tr style="border-bottom: 1px solid var(--line); ${c.isPlaceholder ? 'opacity: 0.65; background: rgba(0,0,0,0.02);' : ''}">
        <td style="padding: 10px;">${c.icon} <strong>${escapeHtml(c.name)}</strong><br/><span style="font-size: 12px; color: var(--muted);">${escapeHtml(pay.vendor_name || c.defaultVendor)}${escapeHtml(qtyNote)}</span></td>
        <td style="text-align: right; padding: 10px;">${tgt}</td>
        <td style="text-align: right; padding: 10px;">${act}</td>
        <td style="text-align: right; padding: 10px;">${paidStr}</td>
        <td style="padding: 10px; color: var(--muted); font-style: italic;">${statusStr}</td>
      </tr>`;
    }).join('') + `
      <tr style="background: var(--forest); color: var(--paper); font-family: var(--font-display); font-weight: 700;">
        <td style="padding: 12px;">TOTAL</td>
        <td style="text-align: right; padding: 12px;">${cur}${fmtMoney(totalTarget)}</td>
        <td style="text-align: right; padding: 12px;">${cur}${fmtMoney(totalCommitted)}</td>
        <td style="text-align: right; padding: 12px;">${cur}${fmtMoney(totalPaid)}</td>
        <td style="padding: 12px;">Pending: ${cur}${fmtMoney(pending)}</td>
      </tr>
    `;
  }
}

function renderUpcomingPayments() {
  const el = document.getElementById('upcomingPayments');
  if (!el) return;
  const p = loadPayments();
  const cur = getCurrency();
  const upcoming = [];
  getBudgetCategories().forEach(c => {
    const pay = p[c.id];
    if (!pay) return;
    if (!pay.deposit_paid && pay.deposit_amt) {
      upcoming.push({ cat: c, kind: 'Advance', amount: pay.deposit_amt, date: null });
    }
    if (!pay.balance_paid && pay.total && pay.balance_due) {
      upcoming.push({ cat: c, kind: 'Balance', amount: Math.max(pay.total - (pay.deposit_amt || 0), 0), date: pay.balance_due });
    }
  });
  upcoming.sort((a, b) => (a.date || '9') > (b.date || '9') ? 1 : -1);
  if (upcoming.length === 0) { el.innerHTML = ''; return; }
  el.innerHTML = `
    <h3 class="section-heading">📅 Upcoming Payments</h3>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px;">
      ${upcoming.slice(0, 6).map(u => {
        const overdue = u.date && new Date(u.date) < new Date();
        const bg = overdue ? 'linear-gradient(135deg, #fdecea, #f8d7da)' : 'linear-gradient(135deg, #fff8e1, #ffecb3)';
        const color = overdue ? '#a93226' : '#8c5b00';
        return `
          <div style="background: ${bg}; border-radius: 14px; padding: 14px; border: 1px solid rgba(212,163,89,0.4);">
            <div style="font-family: var(--font-marc); font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: ${color};">${overdue ? '🚨 Overdue' : '⏳ ' + u.kind}</div>
            <div style="font-family: var(--font-display); font-size: 18px; font-weight: 700; color: var(--forest); margin-top: 4px;">${u.cat.icon} ${escapeHtml(u.cat.name)}</div>
            <div style="font-family: var(--font-display); font-size: 24px; font-weight: 900; color: ${color}; margin-top: 6px;">${cur}${fmtMoney(u.amount)}</div>
            <div style="font-family: var(--font-serif); font-size: 13px; color: var(--muted); margin-top: 4px;">${u.date ? 'Due ' + new Date(u.date).toLocaleDateString('en-IN',{month:'short',day:'numeric'}) : 'Ready to pay'}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// ========================================================
// 8. DASHBOARD
// ========================================================
function renderDashboard() {
  const grid = document.getElementById('dash-categories');
  if (!grid) return;

  const p = loadPayments();
  const cur = getCurrency();
  const cats = getBudgetCategories();
  let doneCount = 0, wipCount = 0, todoCount = 0;
  const done = [], wip = [], todo = [];

  const activeCategories = cats.filter(c => !c.isPlaceholder);

  const cards = cats.map(c => {
    const pay = p[c.id] || {};
    let status = 'todo', progress = 0, label = c.isPlaceholder ? 'Empty placeholder (Jabalpur)' : 'Not started';
    if (c.isPlaceholder) {
      status = 'done'; progress = 100;
    } else if (pay.balance_paid) {
      status = 'done'; progress = 100; label = '✅ Paid in full'; doneCount++; done.push(`${c.icon} ${c.name} — ${pay.vendor_name || c.defaultVendor}`);
    } else if (pay.deposit_paid) {
      status = 'wip'; progress = 60; label = '💳 Advance paid'; wipCount++; wip.push(`${c.icon} ${c.name} — ${pay.vendor_name || c.defaultVendor}`);
    } else if (pay.total > 0 || pay.target > 0 || pay.vendor_name) {
      status = 'wip'; progress = 30; label = '📝 In progress'; wipCount++; wip.push(`${c.icon} ${c.name} — ${pay.vendor_name || c.defaultVendor}`);
    } else {
      status = 'todo'; progress = 0; label = 'Not started'; todoCount++; todo.push(`${c.icon} ${c.name}`);
    }
    const colors = { done: 'linear-gradient(135deg, #16a765, #0e7a4a)', wip: 'linear-gradient(135deg, #E88D14, #F4B41A)', todo: 'linear-gradient(135deg, #d4c9a8, #a89b7a)' };
    return `
      <div style="background: rgba(255,255,255,0.96); border-radius: 16px; padding: 16px; border: 1px solid var(--line); box-shadow: var(--shadow-sm); ${c.isPlaceholder ? 'opacity: 0.7;' : ''}">
        <div style="display: flex; justify-content: space-between; align-items: baseline;">
          <div style="font-family: var(--font-display); font-size: 16px; font-weight: 700; color: var(--forest);">${c.icon} ${escapeHtml(c.name)}</div>
          <div style="font-family: var(--font-marc); font-size: 11px; color: var(--muted); letter-spacing: 1px;">${c.isPlaceholder ? 'N/A' : progress + '%'}</div>
        </div>
        <div style="background: rgba(0,0,0,0.06); border-radius: 999px; height: 8px; overflow: hidden; margin: 8px 0;">
          <div style="height: 100%; width: ${progress}%; background: ${colors[status]}; border-radius: 999px; transition: width 0.5s;"></div>
        </div>
        <div style="font-family: var(--font-serif); font-style: italic; font-size: 13px; color: var(--ink-soft);">${label}</div>
        ${(pay.vendor_name || c.defaultVendor) ? `<div style="font-family: var(--font-marc); font-size: 10px; letter-spacing: 1px; color: var(--muted); text-transform: uppercase; margin-top: 4px;">→ ${escapeHtml(pay.vendor_name || c.defaultVendor)}</div>` : ''}
      </div>
    `;
  }).join('');
  grid.innerHTML = cards;

  const total = activeCategories.length || 1;
  const overall = Math.round((doneCount * 100 + wipCount * 40) / total);
  setText('dash-overall', overall);
  const bar = document.getElementById('dash-progress-bar');
  if (bar) bar.style.width = overall + '%';
  const daysToWed = Math.max(Math.ceil((getWeddingDateObj() - new Date()) / 86400000), 0);
  setText('dash-days', daysToWed);
  setText('dash-done-count', doneCount);
  setText('dash-wip-count', wipCount);
  setText('dash-todo-count', todoCount);
  const setList = (id, items) => { const e = document.getElementById(id); if (e) e.innerHTML = items.length ? items.map(x => `<li style="padding: 5px 0; border-bottom: 1px dashed rgba(0,0,0,0.08);">${escapeHtml(x)}</li>`).join('') : '<li style="padding: 8px 0; font-style: italic; color: var(--muted); font-size: 13px;">(nothing here yet)</li>'; };
  setList('dash-done-list', done);
  setList('dash-wip-list', wip);
  setList('dash-todo-list', todo);

  const upcomingEl = document.getElementById('dash-upcoming');
  if (upcomingEl) {
    const dues = [];
    cats.forEach(c => {
      const pay = p[c.id];
      if (pay && pay.balance_due && !pay.balance_paid) dues.push({ cat: c, date: pay.balance_due, amount: Math.max((pay.total || 0) - (pay.deposit_amt || 0), 0) });
    });
    dues.sort((a, b) => new Date(a.date) - new Date(b.date));
    upcomingEl.innerHTML = dues.length === 0
      ? '<p style="font-family: var(--font-serif); font-style: italic; color: var(--muted); text-align: center; margin: 0;">No upcoming due dates yet. Add advances/balances in the Budget tab.</p>'
      : dues.map(d => {
          const overdue = new Date(d.date) < new Date();
          const days = Math.ceil((new Date(d.date) - new Date()) / 86400000);
          return `<div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px dashed rgba(0,0,0,0.08);">
            <div><strong style="font-family: var(--font-display); color: var(--forest);">${d.cat.icon} ${escapeHtml(d.cat.name)}</strong> <span style="color: var(--muted); font-family: var(--font-serif); font-style: italic; font-size: 13px;">${overdue ? 'was due ' + Math.abs(days) + ' days ago' : days + ' days'}</span></div>
            <div style="font-family: var(--font-display); font-weight: 700; color: ${overdue ? '#a93226' : 'var(--forest)'};">${cur}${fmtMoney(d.amount)}</div>
          </div>`;
        }).join('');
  }
}

// ========================================================
// 9. VENDOR RECOMMENDATIONS TRACKER
// ========================================================
const VENDORS_RECS_KEY = 'saatphere_vendor_recs_india_v1';

function loadVendorRecs() {
  try { return JSON.parse(localStorage.getItem(VENDORS_RECS_KEY) || '[]'); }
  catch (e) { return []; }
}
function saveVendorRecs(list) {
  localStorage.setItem(VENDORS_RECS_KEY, JSON.stringify(list));
  data.vendors = list;
  saveData(data);
}

function addVendorRecommendation(event) {
  event.preventDefault();
  const name = document.getElementById('vName').value.trim();
  if (!name) return;
  const rec = {
    id: 'v_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    name,
    category: document.getElementById('vCategory').value,
    location: document.getElementById('vLocation').value.trim(),
    recBy: document.getElementById('vRecBy').value.trim(),
    phone: document.getElementById('vPhone').value.trim(),
    link: document.getElementById('vLink').value.trim(),
    price: document.getElementById('vPrice').value.trim(),
    status: document.getElementById('vStatus').value,
    notes: document.getElementById('vNotes').value.trim(),
    createdAt: new Date().toISOString()
  };
  const list = loadVendorRecs();
  list.unshift(rec);
  saveVendorRecs(list);

  document.getElementById('vendorAddForm').reset();
  const msg = document.getElementById('vendorSavedMsg');
  if (msg) {
    msg.style.display = 'inline';
    setTimeout(() => { msg.style.display = 'none'; }, 3000);
  }
  renderVendorRecommendations();
}

function updateVendorRecStatus(id, newStatus) {
  const list = loadVendorRecs();
  const item = list.find(x => x.id === id);
  if (item) {
    item.status = newStatus;
    saveVendorRecs(list);
    renderVendorRecommendations();
  }
}

function deleteVendorRec(id) {
  if (!confirm('Remove this vendor recommendation?')) return;
  const list = loadVendorRecs().filter(x => x.id !== id);
  saveVendorRecs(list);
  renderVendorRecommendations();
}

function renderVendorRecommendations() {
  const grid = document.getElementById('vendors-dynamic-grid');
  if (!grid) return;

  const list = loadVendorRecs();
  const catFilter = document.getElementById('vendor-filter-cat')?.value || 'all';
  const statusFilter = document.getElementById('vendor-filter-status')?.value || 'all';

  setText('vendors-total-count', list.length);
  setText('vendors-shortlisted-count', list.filter(x => x.status === 'Shortlisted' || x.status === 'Contacted').length);
  setText('vendors-booked-count', list.filter(x => x.status === 'Booked').length);

  let filtered = list;
  if (catFilter !== 'all') filtered = filtered.filter(x => x.category === catFilter);
  if (statusFilter !== 'all') filtered = filtered.filter(x => x.status === statusFilter);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="placeholder-card" style="grid-column: 1 / -1; text-align: center; padding: 36px 20px;">
        <div style="font-size: 38px; margin-bottom: 8px;">🤝</div>
        <div style="font-family: var(--font-display); font-size: 19px; color: var(--forest); margin-bottom: 6px;">No vendor recommendations yet</div>
        <p style="font-family: var(--font-serif); font-style: italic; color: var(--muted); font-size: 14.5px; max-width: 460px; margin: 0 auto;">
          Use the form above anytime to add a vendor recommendation (for Jabalpur, Faridabad Reception, shopping, photography, makeup, gifts, etc.) and track its status.
        </p>
      </div>
    `;
    return;
  }

  const statusColors = {
    'Recommended': { bg: '#fff8e1', border: '#ffe082', text: '#8c5b00' },
    'Contacted':   { bg: '#e3f2fd', border: '#90caf9', text: '#0d47a1' },
    'Shortlisted': { bg: '#f3e5f5', border: '#ce93d8', text: '#6a1b9a' },
    'Booked':      { bg: '#e8f5e9', border: '#a5d6a7', text: '#1b5e20' },
    'Skipped':     { bg: '#fdecea', border: '#f5a5a0', text: '#a93226' }
  };

  grid.innerHTML = filtered.map(v => {
    const sc = statusColors[v.status] || statusColors['Recommended'];
    let linkHtml = '';
    if (v.link) {
      const href = v.link.startsWith('http') ? v.link : (v.link.startsWith('@') ? 'https://instagram.com/' + v.link.slice(1) : 'https://' + v.link);
      linkHtml = `<div style="margin-top: 6px; font-size: 13px;"><strong>🔗</strong> <a href="${escapeHtml(href)}" target="_blank" rel="noopener">${escapeHtml(v.link)}</a></div>`;
    }
    const phoneHtml = v.phone ? `<div style="margin-top: 6px; font-size: 13px;"><strong>📞</strong> <a href="tel:${escapeHtml(v.phone)}">${escapeHtml(v.phone)}</a></div>` : '';
    const locHtml = v.location ? `<span style="background: var(--ivory-warm); border: 1px solid var(--line); padding: 2px 8px; border-radius: 999px; font-size: 11px;">📍 ${escapeHtml(v.location)}</span>` : '';
    const priceHtml = v.price ? `<span style="background: #fff8e1; border: 1px solid #ffe082; padding: 2px 8px; border-radius: 999px; font-size: 11px; color: #8c5b00; font-weight: 600;">💰 ${escapeHtml(v.price)}</span>` : '';
    const recByHtml = v.recBy ? `<div style="margin-top: 6px; font-size: 12px; color: var(--muted); font-style: italic;">Recommended by ${escapeHtml(v.recBy)}</div>` : '';
    const notesHtml = v.notes ? `<div style="margin-top: 10px; padding: 8px 10px; background: var(--ivory); border-radius: 8px; font-family: var(--font-serif); font-size: 13.5px; color: var(--ink-soft);">${escapeHtml(v.notes)}</div>` : '';

    return `
      <div class="vendor-card" style="display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
            <div style="font-family: var(--font-marc); font-size: 10px; letter-spacing: 1.4px; text-transform: uppercase; color: var(--muted);">${escapeHtml(v.category)}</div>
            <button onclick="deleteVendorRec('${v.id}')" title="Remove recommendation" style="color: var(--muted); font-size: 14px; padding: 2px 4px;">✕</button>
          </div>
          <div style="font-family: var(--font-display); font-size: 19px; font-weight: 700; color: var(--forest); margin-top: 4px;">${escapeHtml(v.name)}</div>
          <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px;">
            ${locHtml}
            ${priceHtml}
          </div>
          ${phoneHtml}
          ${linkHtml}
          ${notesHtml}
          ${recByHtml}
        </div>
        <div style="margin-top: 14px; padding-top: 10px; border-top: 1px dashed var(--line); display: flex; align-items: center; justify-content: space-between; gap: 8px;">
          <span style="font-family: var(--font-marc); font-size: 10px; letter-spacing: 1.2px; text-transform: uppercase; color: var(--muted);">Status:</span>
          <select onchange="updateVendorRecStatus('${v.id}', this.value)" style="padding: 5px 10px; border-radius: 8px; border: 1px solid ${sc.border}; background: ${sc.bg}; color: ${sc.text}; font-family: var(--font-marc); font-size: 11px; font-weight: 600; cursor: pointer;">
            <option value="Recommended" ${v.status === 'Recommended' ? 'selected' : ''}>💡 Recommended</option>
            <option value="Contacted" ${v.status === 'Contacted' ? 'selected' : ''}>📞 Contacted</option>
            <option value="Shortlisted" ${v.status === 'Shortlisted' ? 'selected' : ''}>⭐ Shortlisted</option>
            <option value="Booked" ${v.status === 'Booked' ? 'selected' : ''}>✅ Booked</option>
            <option value="Skipped" ${v.status === 'Skipped' ? 'selected' : ''}>❌ Skipped</option>
          </select>
        </div>
      </div>
    `;
  }).join('');
}

// ========================================================
// 10. SUPABASE LIVE RSVPS, WISHES & PHOTOS + BACKUP / RESTORE
// ========================================================
const SUPABASE_URL = 'https://mihauijfzmvasqwhmdmm.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1paGF1aWpmem12YXNxd2htZG1tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA1NjA2NjcsImV4cCI6MjEwNjEzNjY2N30.2Yn6L4DnH4WkmaakNMzb0KF_H5zoJ_G03kXdBt2JmlQ';

let rsvpsCache = [];
const CLOUD_SYNC_TAG = '__PLANNER_SYNC_V3__';

function parseRsvpMeta(r) {
  const wm = r.wish_message || '';
  if (wm.startsWith('[META]')) {
    try {
      return JSON.parse(wm.slice(6));
    } catch (e) {}
  }
  return {
    group: 'Friends',
    transportMode: r.traveling_from_outside ? 'Flight (Own Plane)' : 'Local Jabalpur',
    ticketStatus: r.traveling_from_outside
      ? ((r.arrival_date || r.arrival_time) ? 'Ticket Booked' : 'Follow-up Needed')
      : 'N/A',
    flightTrainNo: '',
    needCab: !!r.traveling_from_outside,
    note: ''
  };
}

// Pulls (flightTrainNo, arrivalDate, arrivalTime) off a master-guest record,
// falling back to parsing the legacy " · "-joined travelDetails string so old
// data continues to render correctly in the split-column table.
function splitTravelDetails(g) {
  if (!g) return { flightTrainNo: '', arrivalDate: '', arrivalTime: '' };
  if (g.flightTrainNo !== undefined || g.arrivalDate !== undefined || g.arrivalTime !== undefined) {
    return {
      flightTrainNo: g.flightTrainNo || '',
      arrivalDate:   g.arrivalDate   || '',
      arrivalTime:   g.arrivalTime   || ''
    };
  }
  const raw = (g.travelDetails || '').trim();
  if (!raw) return { flightTrainNo: '', arrivalDate: '', arrivalTime: '' };
  const parts = raw.split(/\s*·\s*/).map(s => s.trim()).filter(Boolean);
  let flight = '', date = '', time = '';
  parts.forEach(p => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(p))        date = p;
    else if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(p)) time = p.slice(0, 5);
    else if (!flight)                            flight = p;
  });
  return { flightTrainNo: flight, arrivalDate: date, arrivalTime: time };
}

function dedupCouples(rows) {
  const seen = new Set();
  const result = [];
  const sorted = [...rows].sort((a, b) => new Date(a.submitted_at) - new Date(b.submitted_at));
  for (const r of sorted) {
    if (r.rsvp !== 'yes' || !r.spouse_name || !r.spouse_name.trim()) {
      result.push(r);
      continue;
    }
    const myName = `${r.first_name || ''} ${r.last_name || ''}`.toLowerCase().trim().replace(/\s+/g, ' ');
    const spouseName = r.spouse_name.toLowerCase().trim().replace(/\s+/g, ' ');
    const coupleKey = [myName, spouseName].sort().join(' <+> ');
    if (seen.has(coupleKey)) continue;
    seen.add(coupleKey);
    result.push(r);
  }
  return result.sort((a, b) => new Date(b.submitted_at) - new Date(a.submitted_at));
}

async function fetchRsvps() {
  const statusEl = document.getElementById('rsvp-sync-status');
  if (statusEl) statusEl.textContent = 'syncing…';
  try {
    const res = await fetch(SUPABASE_URL + '/rest/v1/rsvps?select=*&order=submitted_at.desc', {
      headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + SUPABASE_ANON_KEY }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    rsvpsCache = await res.json();
    syncOnlineRsvpsToMaster(false);
    renderRsvps();
    if (statusEl) statusEl.innerHTML = '<span style="color: #16a765;">● connected</span>';
  } catch (err) {
    if (statusEl) statusEl.innerHTML = '<span style="color: #8B1638;">● offline</span>';
  }
}

// Automatically merge online RSVPs (Yes) into the Owner's Master Triage Table
function syncOnlineRsvpsToMaster(showToast = false) {
  const deduped = dedupCouples(rsvpsCache).filter(r => r.rsvp === 'yes');
  if (!deduped.length) {
    if (showToast) alert('No online YES RSVPs found in Supabase yet.');
    return;
  }
  data.masterGuests = data.masterGuests || [];
  let addedCount = 0;

  deduped.forEach(r => {
    const meta = parseRsvpMeta(r);
    const fullName = `${r.first_name || ''} ${r.last_name || ''}`.trim() + (r.spouse_name ? ` & ${r.spouse_name.trim()}` : '');
    const heads = 1 + (r.spouse_name && r.spouse_name.trim() ? 1 : 0) + (r.kids_count || 0);
    const rsvpKey = r.id ? ('sb_' + r.id) : (fullName.toLowerCase() + '_' + (r.phone || ''));

    const existing = data.masterGuests.find(g =>
      g.supabaseId === rsvpKey ||
      (g.name && g.name.toLowerCase() === fullName.toLowerCase()) ||
      (g.phone && r.phone && g.phone.replace(/\D/g,'').slice(-10) === r.phone.replace(/\D/g,'').slice(-10) && g.phone.replace(/\D/g,'').length >= 10)
    );

    const arrivalStr = [
      meta.flightTrainNo || '',
      r.arrival_date || '',
      r.arrival_time ? r.arrival_time.slice(0, 5) : ''
    ].filter(Boolean).join(' · ');

    if (!existing) {
      data.masterGuests.unshift({
        id: 'g_sb_' + (r.id || Date.now() + '_' + Math.random().toString(36).slice(2, 5)),
        supabaseId: rsvpKey,
        name: fullName || 'Guest',
        side: r.side === 'groom' ? 'Groom' : 'Bride',
        bucket: meta.group || 'Friends',
        heads,
        attendingJabalpur: meta.attendingJabalpur !== undefined ? !!meta.attendingJabalpur : (meta.transportMode !== 'Faridabad Reception Only'),
        attendingReception: meta.attendingReception !== undefined ? !!meta.attendingReception : (meta.transportMode === 'Faridabad Reception Only' || r.side === 'groom'),
        travelMode: meta.transportMode || 'Flight (Own Plane)',
        ticketStatus: meta.ticketStatus || 'Follow-up Needed',
        flightTrainNo: meta.flightTrainNo || '',
        arrivalDate:   r.arrival_date || '',
        arrivalTime:   r.arrival_time ? r.arrival_time.slice(0, 5) : '',
        travelDetails: arrivalStr,   // kept for legacy renderers / search
        needCab: !!meta.needCab,
        cabAssigned: meta.needCab ? '🚕 Cab Pending Assignment' : '',
        room: '',
        status: meta.ticketStatus === 'Follow-up Needed' ? 'Ticket Follow-up Needed' : 'Confirmed',
        phone: r.phone || '',
        city: '',
        notes: meta.note || 'Synced from Online RSVP'
      });
      addedCount++;
    } else {
      // Enrich missing travel details if guest updated online RSVP
      if (!existing.travelDetails && arrivalStr) existing.travelDetails = arrivalStr;
      if (!existing.flightTrainNo && meta.flightTrainNo) existing.flightTrainNo = meta.flightTrainNo;
      if (!existing.arrivalDate   && r.arrival_date)      existing.arrivalDate   = r.arrival_date;
      if (!existing.arrivalTime   && r.arrival_time)      existing.arrivalTime   = r.arrival_time.slice(0, 5);
      if (!existing.phone && r.phone) existing.phone = r.phone;
    }
  });

  if (addedCount > 0) {
    saveData();
    renderMasterGuests();
  }
  if (showToast) {
    alert(addedCount > 0 ? `✅ Synced ${addedCount} new online RSVP(s) into your Master Guest & Travel Triage Table!` : '✅ Master Triage Table is already up to date with all online RSVPs.');
  }
}

function renderRsvps() {
  const tbody = document.getElementById('rsvp-tbody');
  if (!tbody) return;
  const dedupedCache = dedupCouples(rsvpsCache);
  const yes = dedupedCache.filter(r => r.rsvp === 'yes');
  const no = dedupedCache.filter(r => r.rsvp === 'no');
  const isCouple = r => r.spouse_name && r.spouse_name.trim();
  let heads = 0;
  yes.forEach(r => { heads += 1 + (isCouple(r) ? 1 : 0) + (r.kids_count || 0); });

  setText('rsvp-total', dedupedCache.length);
  setText('rsvp-yes', yes.length);
  setText('rsvp-no', no.length);
  setText('rsvp-heads', heads);
  renderWishes();

  if (dedupedCache.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="padding: 24px; text-align: center; color: var(--muted); font-style: italic;">No online website responses yet.</td></tr>';
    return;
  }

  tbody.innerHTML = dedupedCache.map(r => {
    const meta = parseRsvpMeta(r);
    const when = new Date(r.submitted_at).toLocaleString('en-IN', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    const rsvpBadge = r.rsvp === 'yes'
      ? '<span style="padding: 3px 10px; background: var(--forest); color: var(--champagne); border-radius: 12px; font-size: 11px;">YES</span>'
      : '<span style="padding: 3px 10px; background: #8B1638; color: var(--paper); border-radius: 12px; font-size: 11px;">NO</span>';
    const sideLabel = (r.side === 'bride' ? '👰 Bride' : '🤵 Groom') + ' · ' + (meta.group || 'Friends');
    const ticketDisplay = r.rsvp === 'yes'
      ? `${meta.ticketStatus === 'Follow-up Needed' ? '<span style="color:#b7791f;font-weight:700;">⏳ Follow-up Needed</span>' : escapeHtml(meta.flightTrainNo || '')} ${escapeHtml(r.arrival_date || '')} ${escapeHtml((r.arrival_time || '').slice(0,5))}`.trim() || '—'
      : '—';
    const partyDisplay = r.rsvp === 'yes'
      ? `${r.spouse_name ? '💑 ' + escapeHtml(r.spouse_name) : 'Single'}${r.kids_count ? ' · +' + r.kids_count + ' kids/fam' : ''}`
      : '—';

    return `
      <tr style="border-bottom: 1px solid var(--line);">
        <td style="padding: 10px; color: var(--muted); font-size: 12px;">${when}</td>
        <td style="padding: 10px;"><strong>${escapeHtml(r.first_name)} ${escapeHtml(r.last_name)}</strong></td>
        <td style="padding: 10px;">${sideLabel}</td>
        <td style="padding: 10px; text-align: center;">${rsvpBadge}</td>
        <td style="padding: 10px;">${escapeHtml(r.phone || '—')}</td>
        <td style="padding: 10px;">${r.rsvp === 'yes' ? escapeHtml(meta.transportMode) : '—'}</td>
        <td style="padding: 10px;">${ticketDisplay}</td>
        <td style="padding: 10px;">${partyDisplay}</td>
      </tr>
    `;
  }).join('');
}

// ========================================================
// 11. SUPABASE CLOUD SYNC (Multi-Device Sync for Owner)
// ========================================================
async function pushPlannerStateToCloud(showToast = false) {
  const badge = document.getElementById('cloudSyncBadge');
  if (badge) badge.textContent = '☁️ Saving…';
  try {
    const snapshot = {
      updatedAt: new Date().toISOString(),
      data,
      payments: loadPayments(),
      vendorRecs: loadVendorRecs()
    };
    const res = await fetch(SUPABASE_URL + '/rest/v1/wishes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({
        first_name: CLOUD_SYNC_TAG,
        message: JSON.stringify(snapshot)
      })
    });
    if (!res.ok) throw new Error(await res.text());
    if (badge) badge.innerHTML = '<span style="color:#16a765;">☁️ Cloud Synced</span>';
    if (showToast) alert('☁️ Planner state saved to Supabase Cloud! You and Mitali can pull these exact changes on any phone or laptop.');
  } catch (err) {
    if (badge) badge.innerHTML = '<span style="color:#a93226;">☁️ Local Only</span>';
    if (showToast) alert('Could not push to cloud: ' + err.message);
  }
}

async function pullPlannerStateFromCloud(showToast = false) {
  const badge = document.getElementById('cloudSyncBadge');
  if (badge) badge.textContent = '☁️ Pulling…';
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/wishes?first_name=eq.${CLOUD_SYNC_TAG}&select=*&order=created_at.desc&limit=1`, {
      headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + SUPABASE_ANON_KEY }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const rows = await res.json();
    if (!rows.length) {
      if (badge) badge.textContent = '☁️ Local + Cloud';
      if (showToast) alert('No cloud snapshot pushed yet. Click "☁️ Push Cloud" first to save your current planner state to the cloud.');
      return;
    }
    const snap = JSON.parse(rows[0].message);
    const curRole = getRole();
    if (snap.data) {
      data = { ...defaultData(), ...snap.data };
      if (curRole) data.role = { type: curRole, name: curRole };
      saveData();
    }
    if (snap.payments) savePayments(snap.payments);
    if (snap.vendorRecs) saveVendorRecs(snap.vendorRecs);
    renderAllManagers();
    if (badge) badge.innerHTML = '<span style="color:#16a765;">☁️ Cloud Synced</span>';
    if (showToast) alert('✅ Latest planner state pulled from Supabase Cloud!');
  } catch (err) {
    if (badge) badge.textContent = '☁️ Local Only';
    if (showToast) alert('Could not pull from cloud: ' + err.message);
  }
}

let wishesCache = [];
async function fetchWishes() {
  try {
    const res = await fetch(SUPABASE_URL + '/rest/v1/wishes?select=*&order=created_at.desc', {
      headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + SUPABASE_ANON_KEY }
    });
    if (res.ok) wishesCache = await res.json();
  } catch (e) {}
  renderWishes();
}

async function submitWish(event) {
  event.preventDefault();
  const nameEl = document.getElementById('wishName');
  const textEl = document.getElementById('wishText');
  const errEl = document.getElementById('wishError');
  const okEl = document.getElementById('wishSuccess');
  const btn = document.getElementById('wishSubmitBtn');
  errEl.style.display = 'none'; okEl.style.display = 'none';
  btn.disabled = true; btn.textContent = 'Sending…';
  try {
    const res = await fetch(SUPABASE_URL + '/rest/v1/wishes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + SUPABASE_ANON_KEY, 'Prefer': 'return=minimal' },
      body: JSON.stringify({ first_name: nameEl.value.trim(), message: textEl.value.trim() })
    });
    if (!res.ok) throw new Error(await res.text());
    okEl.style.display = 'block';
    nameEl.value = ''; textEl.value = '';
    await fetchWishes();
  } catch (err) {
    errEl.textContent = 'Could not send: ' + err.message;
    errEl.style.display = 'block';
  } finally {
    btn.disabled = false; btn.textContent = 'Send Wish';
  }
}

function renderWishes() {
  const grid = document.getElementById('wishes-grid');
  if (!grid) return;
  const declined = rsvpsCache.filter(r => r.rsvp === 'no' && r.wish_message && r.wish_message.trim() && !r.wish_message.startsWith('[META]'));
  const publicWishes = wishesCache.filter(w => w.first_name !== CLOUD_SYNC_TAG);
  const combined = [
    ...declined.map(r => ({ message: r.wish_message, name: `${r.first_name || ''} ${r.last_name || ''}`.trim(), side: r.side, when: r.submitted_at })),
    ...publicWishes.map(w => ({ message: w.message, name: w.first_name, side: w.side, when: w.created_at }))
  ].sort((a, b) => new Date(b.when) - new Date(a.when));

  setText('wishes-count', combined.length);
  setText('wishes-declined', declined.length);
  setText('wishes-guests', publicWishes.length);

  if (combined.length === 0) {
    grid.innerHTML = '<div style="padding: 40px; text-align: center; color: var(--muted); font-style: italic; grid-column: 1 / -1;">No wishes yet — be the first to leave one above 🌸</div>';
    return;
  }
  grid.innerHTML = combined.map(w => `
    <div style="background: linear-gradient(135deg, #fdf2e9, #fae5d3); border-radius: 20px; padding: 22px 20px; box-shadow: var(--shadow-sm); border: 1px solid rgba(212,163,89,0.35);">
      <blockquote style="font-family: var(--font-serif); font-style: italic; font-size: 16px; color: var(--ink); margin: 0 0 12px 0;">&ldquo;${escapeHtml(w.message)}&rdquo;</blockquote>
      <div style="font-family: var(--font-display); font-size: 16px; font-weight: 700; color: var(--forest);">— ${escapeHtml(w.name || 'Guest')}</div>
    </div>
  `).join('');
}

let photosCache = [];
async function fetchPhotos() {
  try {
    const res = await fetch(SUPABASE_URL + '/storage/v1/object/list/wedding-photos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + SUPABASE_ANON_KEY },
      body: JSON.stringify({ prefix: '', limit: 500, offset: 0, sortBy: { column: 'created_at', order: 'desc' } })
    });
    if (res.ok) photosCache = await res.json();
  } catch (e) {}
  renderPhotos();
}

function renderPhotos() {
  const grid = document.getElementById('photos-grid');
  if (!grid) return;
  setText('photos-count', photosCache.length);
  if (photosCache.length === 0) {
    grid.innerHTML = '<div style="padding: 40px; text-align: center; color: var(--muted); font-style: italic; grid-column: 1 / -1;">No photos yet — add the first one above! 📸</div>';
    return;
  }
  grid.innerHTML = photosCache.map(p => {
    const url = SUPABASE_URL + '/storage/v1/object/public/wedding-photos/' + encodeURIComponent(p.name);
    return `<a href="${url}" target="_blank" style="display: block; aspect-ratio: 1; overflow: hidden; border-radius: 14px; border: 2px solid var(--gold);"><img loading="lazy" src="${url}" style="width: 100%; height: 100%; object-fit: cover;"></a>`;
  }).join('');
}

async function uploadPhoto(event) {
  event.preventDefault();
  const fileEl = document.getElementById('photoFile');
  const fileElCam = document.getElementById('photoFileCam');
  const nameEl = document.getElementById('photoName');
  const errEl = document.getElementById('photoError');
  const okEl = document.getElementById('photoSuccess');
  const btn = document.getElementById('photoSubmitBtn');
  const nameLabel = document.getElementById('photoFileName');
  errEl.style.display = 'none'; okEl.style.display = 'none';
  const file = fileEl.files[0] || (fileElCam && fileElCam.files[0]);
  if (!file) {
    errEl.textContent = 'Please take a photo or choose a file first.';
    errEl.style.display = 'block';
    return;
  }
  btn.disabled = true; btn.textContent = 'Uploading…';
  try {
    const safeName = nameEl.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 30);
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
    const key = `${Date.now()}_${safeName}.${ext}`;
    const res = await fetch(SUPABASE_URL + '/storage/v1/object/wedding-photos/' + key, {
      method: 'POST',
      headers: { 'Content-Type': file.type, 'apikey': SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + SUPABASE_ANON_KEY },
      body: file
    });
    if (!res.ok) throw new Error(await res.text());
    okEl.style.display = 'block';
    fileEl.value = '';
    if (fileElCam) fileElCam.value = '';
    if (nameLabel) nameLabel.textContent = 'No file chosen yet';
    await fetchPhotos();
  } catch (err) {
    errEl.textContent = 'Upload failed: ' + err.message;
    errEl.style.display = 'block';
  } finally {
    btn.disabled = false; btn.textContent = 'Upload Photo';
  }
}

// Show selected filename + source (camera vs device) under the two upload buttons
document.addEventListener('DOMContentLoaded', () => {
  const nameLabel = document.getElementById('photoFileName');
  const fileEl = document.getElementById('photoFile');
  const fileElCam = document.getElementById('photoFileCam');
  if (fileEl && nameLabel) {
    fileEl.addEventListener('change', e => {
      const f = e.target.files[0];
      if (f) { nameLabel.textContent = '🖼️ ' + f.name; if (fileElCam) fileElCam.value = ''; }
    });
  }
  if (fileElCam && nameLabel) {
    fileElCam.addEventListener('change', e => {
      const f = e.target.files[0];
      if (f) { nameLabel.textContent = '📸 ' + (f.name || 'Photo captured'); if (fileEl) fileEl.value = ''; }
    });
  }
});

function exportRsvpsCsv() {
  if (!rsvpsCache.length) { alert('No online RSVP responses to export yet.'); return; }
  const headers = ['submitted_at', 'side', 'rsvp', 'first_name', 'last_name', 'phone', 'traveling_from_outside', 'arrival_date', 'arrival_time', 'spouse_name', 'kids_count', 'wish_message'];
  const rows = rsvpsCache.map(r => headers.map(h => {
    const v = r[h] == null ? '' : String(r[h]).replace(/"/g, '""');
    return /[",\n]/.test(v) ? `"${v}"` : v;
  }).join(','));
  const csv = headers.join(',') + '\n' + rows.join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `online-rsvps-${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function updateQrCards() {
  const rsvpUrl = document.getElementById('qrRsvpUrlInput')?.value || 'https://mitali-animesh-wedding.netlify.app';
  const guestUrl = document.getElementById('qrGuestAppUrlInput')?.value || 'https://mitali-animesh-wedding.netlify.app/planner/?role=viewer';
  const img1 = document.getElementById('qrImgRsvp');
  const img2 = document.getElementById('qrImgGuestApp');
  if (img1) img1.src = 'https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=' + encodeURIComponent(rsvpUrl);
  if (img2) img2.src = 'https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=' + encodeURIComponent(guestUrl);
}

// Backup & Restore JSON
document.getElementById('exportBtn')?.addEventListener('click', () => {
  const fullSnapshot = {
    data,
    payments: loadPayments(),
    vendorRecs: loadVendorRecs()
  };
  const blob = new Blob([JSON.stringify(fullSnapshot, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `saatphere-full-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

function importBackupJson(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed.data) {
        data = { ...defaultData(), ...parsed.data };
        saveData();
      }
      if (parsed.payments) savePayments(parsed.payments);
      if (parsed.vendorRecs) saveVendorRecs(parsed.vendorRecs);
      applyWeddingProfile();
      renderAllManagers();
      alert('✅ Backup restored successfully!');
    } catch (err) {
      alert('Invalid backup JSON file: ' + err.message);
    }
  };
  reader.readAsText(file);
}

// ===========================================================================
//  GUEST VIEW — "Your Room" card + "Who's Joining Us" traveler board
//  Pulls the public subset of masterGuests from the latest Push-Cloud snapshot.
//  Never surfaces budget, tasks, phone numbers, or private notes.
// ===========================================================================
async function pullPublicGuestRoster() {
  try {
    // 1. LIVE SOURCE OF TRUTH — every YES RSVP from public.rsvps, always current.
    const headers = { 'apikey': SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + SUPABASE_ANON_KEY };
    const rsvpRes = await fetch(SUPABASE_URL + '/rest/v1/rsvps?select=*&order=submitted_at.desc', { headers });
    if (!rsvpRes.ok) return null;
    const rsvpRows = await rsvpRes.json();
    const yesRsvps = dedupCouples(rsvpRows).filter(r => r.rsvp === 'yes');

    // 2. OPTIONAL ENRICHMENT — latest Push-Cloud snapshot for room assignments
    //    and any owner-added annotations keyed by name. Never the source of
    //    attendance truth: only used to decorate matching rows.
    let snapshotByName = {};
    try {
      const snapRes = await fetch(
        `${SUPABASE_URL}/rest/v1/wishes?first_name=eq.${CLOUD_SYNC_TAG}&select=*&order=created_at.desc&limit=1`,
        { headers }
      );
      if (snapRes.ok) {
        const snapRows = await snapRes.json();
        if (snapRows.length) {
          const snap = JSON.parse(snapRows[0].message);
          const list = (snap.data && Array.isArray(snap.data.masterGuests)) ? snap.data.masterGuests : [];
          list.forEach(g => {
            if (g.name) snapshotByName[g.name.toLowerCase().trim()] = g;
          });
        }
      }
    } catch (e) { /* enrichment is best-effort */ }

    // 3. BUILD public roster rows from every YES RSVP.
    const seenNames = new Set();
    const rosterFromRsvps = yesRsvps.map(r => {
      const meta = parseRsvpMeta(r);
      const fullName = `${r.first_name || ''} ${r.last_name || ''}`.trim()
                     + (r.spouse_name ? ` & ${r.spouse_name.trim()}` : '');
      const arrivalStr = [
        meta.flightTrainNo || '',
        r.arrival_date || '',
        r.arrival_time ? r.arrival_time.slice(0, 5) : ''
      ].filter(Boolean).join(' · ');

      // Attendance comes from RSVP meta first, then from transportMode fallback
      // (mirrors syncOnlineRsvpsToMaster so owner & guest views stay consistent).
      const attendingJabalpur  = meta.attendingJabalpur  !== undefined
        ? !!meta.attendingJabalpur
        : (meta.transportMode !== 'Faridabad Reception Only');
      const attendingReception = meta.attendingReception !== undefined
        ? !!meta.attendingReception
        : (meta.transportMode === 'Faridabad Reception Only' || r.side === 'groom');

      // Owner-side snapshot overrides the live RSVP row for fields the owner
      // typically edits after the fact (travel mode, flight no, arrival, side
      // reclassification, attendance toggles, room). The RSVP row stays the
      // source of truth only when the snapshot has nothing for that field.
      const nameKey = fullName.toLowerCase().trim();
      seenNames.add(nameKey);
      const enriched = snapshotByName[nameKey] || {};
      const pick = (snapVal, liveVal) =>
        (snapVal !== undefined && snapVal !== null && snapVal !== '') ? snapVal : liveVal;
      return {
        name:               fullName || 'Guest',
        side:               pick(enriched.side, r.side === 'groom' ? 'Groom' : 'Bride'),
        bucket:             pick(enriched.bucket, meta.group || 'Friends'),
        attendingJabalpur:  (enriched.attendingJabalpur  !== undefined) ? !!enriched.attendingJabalpur  : attendingJabalpur,
        attendingReception: (enriched.attendingReception !== undefined) ? !!enriched.attendingReception : attendingReception,
        travelMode:         pick(enriched.travelMode,    meta.transportMode || ''),
        flightTrainNo:      pick(enriched.flightTrainNo, meta.flightTrainNo || ''),
        arrivalDate:        pick(enriched.arrivalDate,   r.arrival_date || ''),
        arrivalTime:        pick(enriched.arrivalTime,   r.arrival_time ? r.arrival_time.slice(0, 5) : ''),
        travelDetails:      pick(enriched.travelDetails, arrivalStr),
        room:               enriched.room || ''
      };
    }).filter(g => g.name);

    // 4. Append owner-added guests that have no linked RSVP row — e.g., guests
    //    the owner typed in manually or imported via bulk paste. They show up
    //    in the owner's Master Triage but never submitted an online RSVP.
    const rosterFromSnapshot = Object.values(snapshotByName)
      .filter(g => {
        if (!g || !g.name) return false;
        if (g.status === 'Declined') return false;
        const nameKey = g.name.toLowerCase().trim();
        return !seenNames.has(nameKey);
      })
      .map(g => ({
        name:               g.name || 'Guest',
        side:               g.side || 'Groom',
        bucket:             g.bucket || 'Friends',
        attendingJabalpur:  g.attendingJabalpur !== false,
        attendingReception: g.attendingReception === true,
        travelMode:         g.travelMode || '',
        flightTrainNo:      g.flightTrainNo || '',
        arrivalDate:        g.arrivalDate || '',
        arrivalTime:        g.arrivalTime || '',
        travelDetails:      g.travelDetails || '',
        room:               g.room || ''
      }));

    return rosterFromRsvps.concat(rosterFromSnapshot);
  } catch (e) { return null; }
}

function travelModeBadge(mode) {
  const m = mode || '';
  if (m.includes('Train (Thu Jan 21')) return '<span style="display:inline-block; padding:2px 8px; border-radius:999px; background:#e3f2fd; color:#0d47a1; border:1px solid #90caf9; font-size:11px; font-weight:700; white-space:nowrap;">🚆 Family Train</span>';
  if (m.includes('Flight'))             return '<span style="display:inline-block; padding:2px 8px; border-radius:999px; background:#fff8e1; color:#8c5b00; border:1px solid #ffe082; font-size:11px; font-weight:700; white-space:nowrap;">✈️ Flight</span>';
  if (m.includes('Own Train') || m.includes('Car')) return '<span style="display:inline-block; padding:2px 8px; border-radius:999px; background:#e8f5e9; color:#1b5e20; border:1px solid #a5d6a7; font-size:11px; font-weight:700; white-space:nowrap;">🚆 Own Train / Car</span>';
  if (m.includes('Local'))              return '<span style="display:inline-block; padding:2px 8px; border-radius:999px; background:#f3e5f5; color:#6a1b9a; border:1px solid #ce93d8; font-size:11px; font-weight:700; white-space:nowrap;">🏠 Local Jabalpur</span>';
  if (m.includes('Reception Only'))     return '<span style="display:inline-block; padding:2px 8px; border-radius:999px; background:#fce4ec; color:#880e4f; border:1px solid #f48fb1; font-size:11px; font-weight:700; white-space:nowrap;">🥂 Reception Only</span>';
  return '<span style="color: var(--muted); font-size: 11px;">—</span>';
}

function prettyArrivalDate(d) {
  if (!d) return '—';
  try {
    const dt = new Date(d + 'T00:00:00');
    if (isNaN(dt)) return d;
    return dt.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  } catch (e) { return d; }
}

function prettyArrivalTime(t) {
  if (!t) return '—';
  const m = /^(\d{1,2}):(\d{2})/.exec(t);
  if (!m) return t;
  let h = parseInt(m[1], 10);
  const min = m[2];
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${min} ${ampm}`;
}

function renderGuestList(list, namesOnly = false) {
  if (!list.length) return `
    <div style="padding: 10px 12px; background: var(--peach-mist); border: 1px dashed var(--line); border-radius: 10px; font-size: 12.5px; color: var(--muted); font-style: italic; text-align: center;">
      No one yet — be the first!
    </div>`;
  if (namesOnly) {
    // Compact name chips — no travel columns. Used for the Reception where
    // most guests are local and travel details don't apply.
    return `
      <div style="padding: 10px 12px; background: var(--card); border: 1px solid var(--line); border-radius: 10px; box-shadow: var(--shadow-sm); display: flex; flex-wrap: wrap; gap: 6px;">
        ${list.map(g => `<span style="display: inline-block; padding: 4px 10px; background: var(--peach-mist); border: 1px solid var(--line); border-radius: 999px; font-size: 12.5px; font-weight: 600; color: var(--ink);">${escapeHtml(g.name)}</span>`).join('')}
      </div>`;
  }
  const rows = list.map(g => {
    const p = splitTravelDetails(g);
    // Family-train group has an implicit arrival = Fri Jan 22, 7 AM.
    const isTrain = (g.travelMode || '').includes('Train (Thu Jan 21');
    const dateCell = p.arrivalDate ? prettyArrivalDate(p.arrivalDate) : (isTrain ? 'Fri, 22 Jan' : '—');
    const timeCell = p.arrivalTime ? prettyArrivalTime(p.arrivalTime) : (isTrain ? '7:00 AM' : '—');
    const flightCell = p.flightTrainNo || (isTrain ? 'Family Train' : '—');
    return `
      <tr style="border-bottom: 1px solid var(--line);">
        <td style="padding: 8px 10px; font-weight: 700; color: var(--ink); font-size: 13px; vertical-align: middle;">${escapeHtml(g.name)}</td>
        <td style="padding: 8px 10px; vertical-align: middle;">${travelModeBadge(g.travelMode)}</td>
        <td style="padding: 8px 10px; font-size: 12.5px; color: var(--ink-soft); vertical-align: middle; white-space: nowrap;">${escapeHtml(flightCell)}</td>
        <td style="padding: 8px 10px; font-size: 12.5px; color: var(--ink-soft); vertical-align: middle; white-space: nowrap;">${escapeHtml(dateCell)}</td>
        <td style="padding: 8px 10px; font-size: 12.5px; color: var(--ink-soft); vertical-align: middle; white-space: nowrap;">${escapeHtml(timeCell)}</td>
      </tr>`;
  }).join('');
  return `
    <div style="overflow-x: auto; border: 1px solid var(--line); border-radius: 10px; background: var(--card); box-shadow: var(--shadow-sm);">
      <table style="width: 100%; border-collapse: collapse; font-family: inherit; min-width: 540px;">
        <thead>
          <tr style="background: var(--peach-mist); border-bottom: 1.5px solid var(--line);">
            <th style="padding: 9px 10px; text-align: left; font-family: var(--font-marc, inherit); font-size: 10.5px; letter-spacing: 1px; color: var(--forest); text-transform: uppercase;">Name</th>
            <th style="padding: 9px 10px; text-align: left; font-family: var(--font-marc, inherit); font-size: 10.5px; letter-spacing: 1px; color: var(--forest); text-transform: uppercase;">Mode</th>
            <th style="padding: 9px 10px; text-align: left; font-family: var(--font-marc, inherit); font-size: 10.5px; letter-spacing: 1px; color: var(--forest); text-transform: uppercase;">Flight / Coach No.</th>
            <th style="padding: 9px 10px; text-align: left; font-family: var(--font-marc, inherit); font-size: 10.5px; letter-spacing: 1px; color: var(--forest); text-transform: uppercase;">Arrival Date</th>
            <th style="padding: 9px 10px; text-align: left; font-family: var(--font-marc, inherit); font-size: 10.5px; letter-spacing: 1px; color: var(--forest); text-transform: uppercase;">Arrival Time</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

function renderGuestSubgroup(label, accent, list, namesOnly = false) {
  return `
    <div>
      <div style="font-size: 10.5px; font-weight: 800; letter-spacing: 0.7px; text-transform: uppercase; color: ${accent}; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
        <span>${label}</span>
        <span style="background: var(--sage-lt); color: #9A5B06; font-size: 10px; font-weight: 800; padding: 2px 8px; border-radius: 999px;">${list.length}</span>
      </div>
      ${renderGuestList(list, namesOnly)}
    </div>`;
}

function renderEventFullCard(icon, title, dates, guests, namesOnly = false) {
  const g_fam = guests.filter(g => (g.side||'').toLowerCase().startsWith('g') && (g.bucket||'').toLowerCase() === 'family');
  const g_fri = guests.filter(g => (g.side||'').toLowerCase().startsWith('g') && (g.bucket||'').toLowerCase() !== 'family');
  const b_fam = guests.filter(g => (g.side||'').toLowerCase().startsWith('b') && (g.bucket||'').toLowerCase() === 'family');
  const b_fri = guests.filter(g => (g.side||'').toLowerCase().startsWith('b') && (g.bucket||'').toLowerCase() !== 'family');
  // Each sub-group is a full-width table (or compact name chips in namesOnly
  // mode, used for the Reception), stacked vertically.
  return `
    <div class="invite-card" style="padding: 22px 20px;">
      <div class="invite-title">${icon} ${escapeHtml(title)}</div>
      <div style="font-size: 12.5px; color: var(--muted); margin: -4px 0 16px;">${escapeHtml(dates)} · <strong style="color: var(--forest);">${guests.length}</strong> guest${guests.length === 1 ? '' : 's'} confirmed</div>
      <div style="display: flex; flex-direction: column; gap: 18px;">
        ${renderGuestSubgroup('🤵 Groom · Family',  'var(--forest)',  g_fam, namesOnly)}
        ${renderGuestSubgroup('🤵 Groom · Friends', 'var(--forest)',  g_fri, namesOnly)}
        ${renderGuestSubgroup('👰 Bride · Family',  'var(--sage-dk)', b_fam, namesOnly)}
        ${renderGuestSubgroup('👰 Bride · Friends', 'var(--sage-dk)', b_fri, namesOnly)}
      </div>
    </div>`;
}

async function renderGuestRoomAndTravelerBoard() {
  if (getRole() !== 'viewer') return;
  const roomEl   = document.getElementById('guestMyRoomCard');
  const listEl   = document.getElementById('guestAttendingList');
  if (!roomEl && !listEl) return;

  const roster = await pullPublicGuestRoster();
  if (!roster || !roster.length) {
    if (listEl) {
      listEl.innerHTML = `
        <div style="background: var(--peach-mist); border: 1px dashed var(--line); border-radius: 14px; padding: 22px; text-align: center; color: var(--muted); font-style: italic;">
          The guest list will appear here once RSVPs start coming in. Check back soon!
        </div>`;
    }
    return;
  }

  // 1. "Your Room at Vijan Mahal" — matched by first name from ?guest= URL token
  const myName = (data && data.role && data.role.name) ? data.role.name.trim().toLowerCase() : '';
  if (roomEl && myName) {
    const me = roster.find(g => {
      const parts = (g.name || '').toLowerCase().split(/[\s&,]+/);
      return parts.some(p => p === myName) || (g.name || '').toLowerCase().includes(myName);
    });
    if (me && me.room) {
      roomEl.style.display = 'block';
      roomEl.innerHTML = `
        <div style="background: linear-gradient(135deg, var(--forest-dk), var(--forest)); color: var(--champagne); border: 1.5px solid var(--gold); border-radius: 18px; padding: 20px 22px; margin-bottom: 20px; box-shadow: var(--shadow-md); display: flex; align-items: center; gap: 18px; flex-wrap: wrap;">
          <div style="font-size: 44px; flex-shrink: 0;">🏨</div>
          <div style="flex: 1; min-width: 200px;">
            <div style="font-size: 10.5px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: var(--gold-lt); margin-bottom: 4px;">Your Stay at Vijan Mahal</div>
            <div style="font-family: var(--font-display); font-size: 22px; font-weight: 700; color: var(--champagne);">${escapeHtml(me.room)}</div>
            <div style="font-size: 12.5px; color: rgba(255,255,255,0.78); margin-top: 4px; font-family: var(--font-serif); font-style: italic;">Check-in Fri Jan 22 · 12 PM · Check-out Sun Jan 24 · 11 AM · Mandla Rd, Tilhari, Jabalpur</div>
          </div>
        </div>`;
    } else {
      roomEl.style.display = 'none';
    }
  }

  // 2. "Who's Attending" roster — in its own dedicated tab, grouped by event + side + family/friends
  if (listEl) {
    const jbp = roster.filter(g => g.attendingJabalpur);
    const rec = roster.filter(g => g.attendingReception);
    const sections = [];
    // Jabalpur = full table (guests like seeing who arrives when).
    // Reception = names-only (no travel coordination needed).
    if (jbp.length) sections.push(renderEventFullCard('🏰', 'Jabalpur Wedding', 'Jan 22–24 · Vijan Mahal', jbp, false));
    if (rec.length) sections.push(renderEventFullCard('🥂', 'Faridabad Reception', 'Mon Jan 25 · 7–11 PM · Om Sweets, Sector 16', rec, true));
    listEl.innerHTML = sections.length
      ? `<div style="display: flex; flex-direction: column; gap: 18px;">${sections.join('')}</div>`
      : `<div style="padding: 22px; text-align: center; color: var(--muted); font-style: italic;">No confirmed RSVPs yet.</div>`;
  }
}

// ---------- URL AUTO-LOGIN FOR GUEST PORTAL HANDOFF (?role=viewer&guest=Name) ----------
function checkUrlAutoRole() {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlRole = params.get('role');
    const guestName = params.get('guest');
    if (urlRole === 'viewer' || params.get('guest')) {
      localStorage.setItem('saatphere_role', 'viewer');
      data.role = { type: 'viewer', name: guestName || 'Guest' };
      saveData(data);
      if (guestName) {
        setTimeout(() => {
          setText('greetName', guestName);
          const wishNameInput = document.getElementById('wishName');
          if (wishNameInput && !wishNameInput.value) wishNameInput.value = guestName;
          const photoNameInput = document.getElementById('photoName');
          if (photoNameInput && !photoNameInput.value) photoNameInput.value = guestName;
        }, 50);
      }
    }
  } catch (e) {}
}

// ---------- INITIALIZE ALL MANAGERS ----------
function renderAllManagers() {
  applyWeddingProfile();
  updateCountdown();
  renderVenuesManager();
  renderEventsManager();
  renderMasterGuests();
  renderRoomsManager();
  renderVendorRecommendations();
  renderTasksManager();
  mountPaymentTrackers();
  renderBudgetSummary();
  renderUpcomingPayments();
  renderDashboard();
  renderCommsManager();
  renderIdeasManager();
  renderLivestreamManager();
}

checkUrlAutoRole();

if (getRole()) {
  applyRole();
  hideGate();
} else {
  showGate();
}

renderAllManagers();
fetchRsvps();
renderGuestRoomAndTravelerBoard();
setInterval(fetchRsvps, 30000);
// Guests also get a live refresh of the "Who's Attending" board every 30s
// so new YES RSVPs appear without needing a page reload or Push-Cloud push.
setInterval(() => { if (getRole() === 'viewer') renderGuestRoomAndTravelerBoard(); }, 30000);
