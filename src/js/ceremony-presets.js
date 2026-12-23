// Saathphere ceremony preset library.
//
// 6 religious / cultural wedding templates. The signup wizard (Task 6)
// uses these to seed `weddings.ceremonies_json` for a new tenant; the
// planner reads `cfg.ceremonies ?? CEREMONY_PRESETS[cfg.ceremonyPreset]`
// at boot so tenants who don't customize still get a sensible schedule.
//
// Each event: { id, name, dayBadge, time, venue, dress, style, desc, todo }
// `style` names one of the preset accent colours in theme.css (mehndi,
// sangeet, haldi, mandap, train, reception).
//
// Loaded as a classic script tag — exposes window.CEREMONY_PRESETS.

(function () {
  'use strict';

  var CEREMONY_PRESETS = {

    // --- Hindu (7 events — matches the inherited wedding template) ---------
    hindu: [
      { id: 'ev_train',    name: '🚆 Family Train & Arrivals',       dayBadge: 'DAY BEFORE · EVE → DAY 1 · 7 AM',
        time: 'Overnight',  venue: '{groom_city} → {main_city}',
        dress: 'Comfortable Travel Wear', style: 'train',
        desc: 'Groom-side family overnight travel; friends arrive on their own schedule.',
        todo: 'Finalize passenger list · book tickets · station transfers' },
      { id: 'ev_mehndi',   name: '🌿 Welcome Party & Mehndi',        dayBadge: 'DAY 1 · FRI',
        time: '11:00 AM / 12:00 PM', venue: '{main_venue}',
        dress: 'Vibrant Daytime Festive / Greens & Pastels', style: 'mehndi',
        desc: 'Welcome party at the venue after check-in & rest, paired with the Mehndi ceremony and lunch.',
        todo: 'Mehndi artists · welcome dhol · daytime playlist' },
      { id: 'ev_sangeet',  name: '💃 Sangeet & Engagement',          dayBadge: 'DAY 1 · FRI',
        time: '7:00 PM onwards', venue: '{main_venue}',
        dress: 'Indo-Western / Evening Wear', style: 'sangeet',
        desc: 'Ring exchange / Engagement ceremony followed by family & friends Sangeet dance performances, games, DJ, and dinner.',
        todo: 'Engagement rings · dance tracks · anchor script · DJ cues' },
      { id: 'ev_haldi',    name: '🟡 Haldi Party',                    dayBadge: 'DAY 2 · SAT',
        time: '11:00 AM / 12:00 PM', venue: '{main_venue}',
        dress: 'Shades of Yellow, Marigold & White', style: 'haldi',
        desc: 'Morning turmeric ceremony with marigold flower showers, upbeat dhol, and festive fun.',
        todo: 'Haldi bowls & turmeric paste · marigold petals · yellow outfits' },
      { id: 'ev_shaadi',   name: '🐎 Baraat & Shaadi',                dayBadge: 'DAY 2 · SAT',
        time: '6:00 PM onwards', venue: '{main_venue}',
        dress: 'Indian Traditional · Sherwani & Lehenga', style: 'mandap',
        desc: 'Sehra Bandi, Baraat procession, Milni ceremony, Var Mala (Jaimala), and wedding feast.',
        todo: 'Safa tying · Baraat band & dhol · Milni garlands & Lifafas · Jaimala stage' },
      { id: 'ev_pheras',   name: '🔥 Saat Pheras & Vidaai',           dayBadge: 'DAY 3 · SUN',
        time: '5:00 AM – 7:00 AM', venue: '{main_venue}',
        dress: 'Traditional Mandap Attire', style: 'mandap',
        desc: 'Early morning sacred Mandap ceremony, Kanyadaan, Saat Pheras, Sindoor, Mangalsutra, Ashirwad, and Vidaai.',
        todo: 'Pandit samagri · Joota Chupai · Vidaai & return travel' },
      { id: 'ev_reception', name: '🥂 Reception',                    dayBadge: 'DAY 4 · MON',
        time: '7:00 PM – 11:00 PM', venue: '{reception_venue}',
        dress: 'Evening Formal / Reception Gowns, Suits & Sarees', style: 'reception',
        desc: 'Reception welcoming the newlyweds with family, friends, dinner & music.',
        todo: 'Confirm reception venue · stage decor · return gifts & mithai distribution' }
    ],

    // --- Sikh (4 events) ---------------------------------------------------
    sikh: [
      { id: 'ev_milni',       name: '🤝 Milni',                      dayBadge: 'DAY 1',
        time: 'Morning', venue: '{main_venue}', dress: 'Festive Traditional', style: 'mehndi',
        desc: 'Formal meeting of the two families with exchange of garlands and blessings.',
        todo: 'Garlands · tea & refreshments' },
      { id: 'ev_anand_karaj', name: '📖 Anand Karaj',                dayBadge: 'DAY 1',
        time: '9:00 AM – 12:00 PM', venue: 'Gurudwara', dress: 'Traditional (Head Covered)', style: 'mandap',
        desc: 'Sikh wedding ceremony performed in the Gurudwara with four Lavaan and Ardas.',
        todo: 'Coordinate with Gurudwara committee · prasad · kirtani jatha' },
      { id: 'ev_langar',      name: '🍲 Langar',                     dayBadge: 'DAY 1',
        time: '12:00 PM – 2:00 PM', venue: 'Gurudwara / {main_venue}', dress: 'Casual Traditional', style: 'haldi',
        desc: 'Community langar meal served to all guests — equality before the Guru.',
        todo: 'Coordinate with Gurudwara langar seva · dietary count' },
      { id: 'ev_reception',   name: '🥂 Reception',                  dayBadge: 'DAY 2',
        time: '7:00 PM – 11:00 PM', venue: '{reception_venue}', dress: 'Evening Formal', style: 'reception',
        desc: 'Reception celebration with family, friends, dinner, and music.',
        todo: 'Stage · music · return gifts' }
    ],

    // --- Muslim (3 events) -------------------------------------------------
    muslim: [
      { id: 'ev_mangni',   name: '💍 Mangni (Engagement)',           dayBadge: 'DAY 1',
        time: 'Evening', venue: '{main_venue}', dress: 'Festive Traditional', style: 'sangeet',
        desc: 'Engagement ceremony with ring exchange and family blessings.',
        todo: 'Rings · exchange gifts · dinner' },
      { id: 'ev_nikah',    name: '📜 Nikah',                        dayBadge: 'DAY 2',
        time: 'Afternoon', venue: '{main_venue}', dress: 'Traditional Formal', style: 'mandap',
        desc: 'The marriage contract — Nikah performed by the Imam, witnesses, and signing of the Nikahnama.',
        todo: 'Nikahnama · mehr · witnesses · Imam coordination' },
      { id: 'ev_walima',   name: '🥂 Walima (Reception)',            dayBadge: 'DAY 3',
        time: '7:00 PM – 11:00 PM', venue: '{reception_venue}', dress: 'Evening Formal', style: 'reception',
        desc: 'Walima feast hosted by the groom\'s family to announce the marriage.',
        todo: 'Venue · catering · seating · music' }
    ],

    // --- Christian (3 events) ---------------------------------------------
    christian: [
      { id: 'ev_rehearsal', name: '🕯️ Rehearsal Dinner',              dayBadge: 'DAY 1 · EVE',
        time: '7:00 PM onwards', venue: '{main_venue} or Restaurant', dress: 'Cocktail Attire', style: 'sangeet',
        desc: 'Pre-wedding dinner with the wedding party and close family to practice the ceremony order.',
        todo: 'Venue · toasts · ceremony walkthrough' },
      { id: 'ev_ceremony',  name: '⛪ Wedding Ceremony',              dayBadge: 'DAY 2',
        time: '3:00 PM – 5:00 PM', venue: 'Church', dress: 'Formal / Suits & Floor-Length Dresses', style: 'mandap',
        desc: 'Church ceremony with exchange of vows, rings, and blessings.',
        todo: 'Officiant · hymns · readings · floral arrangements' },
      { id: 'ev_reception', name: '🥂 Reception',                    dayBadge: 'DAY 2 · EVE',
        time: '7:00 PM – 12:00 AM', venue: '{reception_venue}', dress: 'Formal / Cocktail', style: 'reception',
        desc: 'Reception celebration with dinner, toasts, first dance, cake cutting, and dancing.',
        todo: 'Seating chart · first dance song · cake · DJ · bouquet toss' }
    ],

    // --- Interfaith (Hindu + Christian combined) ---------------------------
    interfaith: [
      { id: 'ev_mehndi',    name: '🌿 Mehndi & Sangeet',             dayBadge: 'DAY 1',
        time: 'Evening', venue: '{main_venue}', dress: 'Festive Traditional', style: 'mehndi',
        desc: 'Mehndi + Sangeet combined — music, dance, henna.', todo: 'Mehndi artist · DJ' },
      { id: 'ev_ceremony',  name: '💍 Combined Wedding Ceremony',    dayBadge: 'DAY 2',
        time: 'Afternoon', venue: '{main_venue}', dress: 'Traditional + Western Mix', style: 'mandap',
        desc: 'Mandap ceremony followed by vows & ring exchange — elements of both traditions.',
        todo: 'Officiant for Western · Pandit for Mandap · coordinate flow' },
      { id: 'ev_reception', name: '🥂 Reception',                   dayBadge: 'DAY 2 · EVE',
        time: '7:00 PM – 12:00 AM', venue: '{reception_venue}', dress: 'Cocktail / Formal', style: 'reception',
        desc: 'Reception with dinner, toasts, first dance, mithai + wedding cake.',
        todo: 'Seating · playlist mix · dual dessert spread' }
    ],

    // --- Custom (empty — user builds from scratch in the signup wizard) ---
    custom: []
  };

  // Hydrate placeholders ({main_venue}, {reception_venue}, etc.) with real
  // values from a config object. Useful at render time when the planner
  // merges a tenant's ceremonies with the preset defaults.
  function hydrate(preset, cfg) {
    if (!Array.isArray(preset) || !cfg) return preset || [];
    var mainVenue = (cfg.mainVenue && cfg.mainVenue.name) || '';
    var recVenue  = (cfg.receptionVenue && cfg.receptionVenue.name) || mainVenue;
    var brideCity = cfg.brideSide || '';
    var groomCity = cfg.groomSide || '';
    var mainCity  = cfg.mainVenue && cfg.mainVenue.address
      ? (cfg.mainVenue.address.split(',').slice(-2, -1)[0] || '').trim()
      : brideCity;
    var subs = {
      '{main_venue}':      mainVenue,
      '{reception_venue}': recVenue,
      '{groom_city}':      groomCity,
      '{bride_city}':      brideCity,
      '{main_city}':       mainCity
    };
    return preset.map(function (ev) {
      var out = Object.assign({}, ev);
      Object.keys(subs).forEach(function (key) {
        if (typeof out.venue === 'string') out.venue = out.venue.split(key).join(subs[key]);
        if (typeof out.desc  === 'string') out.desc  = out.desc.split(key).join(subs[key]);
      });
      return out;
    });
  }

  window.CEREMONY_PRESETS = CEREMONY_PRESETS;
  window.hydrateCeremonies = hydrate;
})();
