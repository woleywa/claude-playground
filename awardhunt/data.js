// ── Awardhunt reference data ─────────────────────────────────────────────────
// Static, hand-maintained. Nothing here is fetched live — see providers.js for
// why. Every figure carries a source; re-check them against DATA_CHECKED.

const DATA_CHECKED = '2026-07-31';

// ── Regions ──────────────────────────────────────────────────────────────────

const REGIONS = {
  NA:    'North America',
  EU:    'Europe',
  ME:    'Middle East',
  JP:    'Japan',
  NEA:   'North Asia',
  SEA:   'Southeast Asia',
  SA:    'South Asia',
  OC:    'Oceania',
  AF:    'Africa',
  LATAM: 'Latin America',
};

// ── Departure gateways ───────────────────────────────────────────────────────
// Major long-haul business class gateways only, not a full airport database.

const AIRPORTS = [
  { iata: 'FRA', city: 'Frankfurt',     country: 'Germany',        region: 'EU' },
  { iata: 'MUC', city: 'Munich',        country: 'Germany',        region: 'EU' },
  { iata: 'BER', city: 'Berlin',        country: 'Germany',        region: 'EU' },
  { iata: 'DUS', city: 'Düsseldorf',    country: 'Germany',        region: 'EU' },
  { iata: 'HAM', city: 'Hamburg',       country: 'Germany',        region: 'EU' },
  { iata: 'LHR', city: 'London',        country: 'United Kingdom', region: 'EU' },
  { iata: 'MAN', city: 'Manchester',    country: 'United Kingdom', region: 'EU' },
  { iata: 'CDG', city: 'Paris',         country: 'France',         region: 'EU' },
  { iata: 'AMS', city: 'Amsterdam',     country: 'Netherlands',    region: 'EU' },
  { iata: 'ZRH', city: 'Zurich',        country: 'Switzerland',    region: 'EU' },
  { iata: 'GVA', city: 'Geneva',        country: 'Switzerland',    region: 'EU' },
  { iata: 'VIE', city: 'Vienna',        country: 'Austria',        region: 'EU' },
  { iata: 'CPH', city: 'Copenhagen',    country: 'Denmark',        region: 'EU' },
  { iata: 'ARN', city: 'Stockholm',     country: 'Sweden',         region: 'EU' },
  { iata: 'OSL', city: 'Oslo',          country: 'Norway',         region: 'EU' },
  { iata: 'HEL', city: 'Helsinki',      country: 'Finland',        region: 'EU' },
  { iata: 'MAD', city: 'Madrid',        country: 'Spain',          region: 'EU' },
  { iata: 'BCN', city: 'Barcelona',     country: 'Spain',          region: 'EU' },
  { iata: 'LIS', city: 'Lisbon',        country: 'Portugal',       region: 'EU' },
  { iata: 'FCO', city: 'Rome',          country: 'Italy',          region: 'EU' },
  { iata: 'MXP', city: 'Milan',         country: 'Italy',          region: 'EU' },
  { iata: 'BRU', city: 'Brussels',      country: 'Belgium',        region: 'EU' },
  { iata: 'DUB', city: 'Dublin',        country: 'Ireland',        region: 'EU' },
  { iata: 'IST', city: 'Istanbul',      country: 'Turkey',         region: 'EU' },
  { iata: 'ATH', city: 'Athens',        country: 'Greece',         region: 'EU' },
  { iata: 'WAW', city: 'Warsaw',        country: 'Poland',         region: 'EU' },
  { iata: 'PRG', city: 'Prague',        country: 'Czechia',        region: 'EU' },

  { iata: 'JFK', city: 'New York',      country: 'United States',  region: 'NA' },
  { iata: 'EWR', city: 'Newark',        country: 'United States',  region: 'NA' },
  { iata: 'BOS', city: 'Boston',        country: 'United States',  region: 'NA' },
  { iata: 'IAD', city: 'Washington',    country: 'United States',  region: 'NA' },
  { iata: 'ORD', city: 'Chicago',       country: 'United States',  region: 'NA' },
  { iata: 'MIA', city: 'Miami',         country: 'United States',  region: 'NA' },
  { iata: 'DFW', city: 'Dallas',        country: 'United States',  region: 'NA' },
  { iata: 'LAX', city: 'Los Angeles',   country: 'United States',  region: 'NA' },
  { iata: 'SFO', city: 'San Francisco', country: 'United States',  region: 'NA' },
  { iata: 'SEA', city: 'Seattle',       country: 'United States',  region: 'NA' },
  { iata: 'YYZ', city: 'Toronto',       country: 'Canada',         region: 'NA' },
  { iata: 'YVR', city: 'Vancouver',     country: 'Canada',         region: 'NA' },
  { iata: 'YUL', city: 'Montreal',      country: 'Canada',         region: 'NA' },
  { iata: 'MEX', city: 'Mexico City',   country: 'Mexico',         region: 'NA' },

  { iata: 'DXB', city: 'Dubai',         country: 'UAE',            region: 'ME' },
  { iata: 'AUH', city: 'Abu Dhabi',     country: 'UAE',            region: 'ME' },
  { iata: 'DOH', city: 'Doha',          country: 'Qatar',          region: 'ME' },
  { iata: 'TLV', city: 'Tel Aviv',      country: 'Israel',         region: 'ME' },

  { iata: 'NRT', city: 'Tokyo Narita',  country: 'Japan',          region: 'JP' },
  { iata: 'HND', city: 'Tokyo Haneda',  country: 'Japan',          region: 'JP' },
  { iata: 'KIX', city: 'Osaka',         country: 'Japan',          region: 'JP' },
  { iata: 'HKG', city: 'Hong Kong',     country: 'Hong Kong',      region: 'NEA' },
  { iata: 'ICN', city: 'Seoul',         country: 'South Korea',    region: 'NEA' },
  { iata: 'PVG', city: 'Shanghai',      country: 'China',          region: 'NEA' },
  { iata: 'PEK', city: 'Beijing',       country: 'China',          region: 'NEA' },
  { iata: 'TPE', city: 'Taipei',        country: 'Taiwan',         region: 'NEA' },

  { iata: 'SIN', city: 'Singapore',     country: 'Singapore',      region: 'SEA' },
  { iata: 'BKK', city: 'Bangkok',       country: 'Thailand',       region: 'SEA' },
  { iata: 'KUL', city: 'Kuala Lumpur',  country: 'Malaysia',       region: 'SEA' },
  { iata: 'CGK', city: 'Jakarta',       country: 'Indonesia',      region: 'SEA' },
  { iata: 'MNL', city: 'Manila',        country: 'Philippines',    region: 'SEA' },
  { iata: 'SGN', city: 'Ho Chi Minh',   country: 'Vietnam',        region: 'SEA' },

  { iata: 'DEL', city: 'Delhi',         country: 'India',          region: 'SA' },
  { iata: 'BOM', city: 'Mumbai',        country: 'India',          region: 'SA' },

  { iata: 'SYD', city: 'Sydney',        country: 'Australia',      region: 'OC' },
  { iata: 'MEL', city: 'Melbourne',     country: 'Australia',      region: 'OC' },
  { iata: 'AKL', city: 'Auckland',      country: 'New Zealand',    region: 'OC' },

  { iata: 'JNB', city: 'Johannesburg',  country: 'South Africa',   region: 'AF' },
  { iata: 'CPT', city: 'Cape Town',     country: 'South Africa',   region: 'AF' },
  { iata: 'CAI', city: 'Cairo',         country: 'Egypt',          region: 'AF' },
  { iata: 'NBO', city: 'Nairobi',       country: 'Kenya',          region: 'AF' },

  { iata: 'GRU', city: 'São Paulo',     country: 'Brazil',         region: 'LATAM' },
  { iata: 'EZE', city: 'Buenos Aires',  country: 'Argentina',      region: 'LATAM' },
  { iata: 'SCL', city: 'Santiago',      country: 'Chile',          region: 'LATAM' },
  { iata: 'BOG', city: 'Bogotá',        country: 'Colombia',       region: 'LATAM' },
];

// ── Amex Membership Rewards transfer partners ────────────────────────────────
// ratio: airline miles received per 1 MR point.
// chart: 'fixed'   — published award chart, costs can be estimated
//        'dynamic' — priced off cash fares, no chart to quote
// surcharge: carrier-imposed fees on award tickets, the thing that quietly
//            wrecks an otherwise cheap redemption.
// Source: https://upgradedpoints.com/credit-cards/amex-membership-rewards-transfer-partners/

const AMEX_PARTNERS = [
  {
    id: 'EI', name: 'Aer Lingus AerClub', ratio: 1, alliance: 'none',
    chart: 'fixed', transferHours: 48, min: 1000, surcharge: 'medium',
    searchUrl: 'https://www.aerlingus.com/',
  },
  {
    id: 'AM', name: 'Aeromexico Rewards', ratio: 1.6, alliance: 'skyteam',
    chart: 'dynamic', transferHours: 48, min: 1000, surcharge: 'low',
    searchUrl: 'https://www.aeromexico.com/',
  },
  {
    id: 'AC', name: 'Air Canada Aeroplan', ratio: 1, alliance: 'star',
    chart: 'fixed', transferHours: 48, min: 1000, surcharge: 'low',
    searchUrl: 'https://www.aircanada.com/aeroplan',
    note: 'Distance-based partner chart. Own-metal awards price dynamically.',
  },
  {
    id: 'AF', name: 'Air France-KLM Flying Blue', ratio: 1, alliance: 'skyteam',
    chart: 'dynamic', transferHours: 48, min: 1000, surcharge: 'high',
    searchUrl: 'https://www.flyingblue.com/',
    note: 'Watch for monthly Promo Rewards — up to 50% off select routes.',
  },
  {
    id: 'NH', name: 'ANA Mileage Club', ratio: 1, alliance: 'star',
    chart: 'fixed', transferHours: 96, min: 1000, surcharge: 'low',
    roundTripOnly: true,
    searchUrl: 'https://www.ana.co.jp/en/us/amc/',
    note: 'Round-trip only. Seasonal pricing — low/regular/high season varies.',
  },
  {
    id: 'AV', name: 'Avianca LifeMiles', ratio: 1, alliance: 'star',
    chart: 'fixed', transferHours: 72, min: 1000, surcharge: 'none',
    searchUrl: 'https://www.lifemiles.com/',
    note: 'No carrier surcharges on any partner — usually the cheapest all-in.',
  },
  {
    id: 'BA', name: 'British Airways Club', ratio: 1, alliance: 'oneworld',
    chart: 'fixed', transferHours: 48, min: 1000, surcharge: 'high',
    searchUrl: 'https://www.britishairways.com/',
    note: 'Avios are cheap, but surcharges ex-London are brutal.',
  },
  {
    id: 'CX', name: 'Cathay', ratio: 0.8, alliance: 'oneworld',
    chart: 'fixed', transferHours: 48, min: 1000, surcharge: 'medium',
    searchUrl: 'https://www.cathaypacific.com/',
  },
  {
    id: 'DL', name: 'Delta SkyMiles', ratio: 1, alliance: 'skyteam',
    chart: 'dynamic', transferHours: 48, min: 1000, surcharge: 'low',
    searchUrl: 'https://www.delta.com/',
  },
  {
    id: 'EK', name: 'Emirates Skywards', ratio: 0.8, alliance: 'none',
    chart: 'dynamic', transferHours: 48, min: 1000, surcharge: 'high',
    searchUrl: 'https://www.emirates.com/',
  },
  {
    id: 'IB', name: 'Iberia Club', ratio: 1, alliance: 'oneworld',
    chart: 'fixed', transferHours: 48, min: 1000, surcharge: 'low',
    searchUrl: 'https://www.iberia.com/',
    note: 'Same Avios as BA but far lower surcharges on Iberia metal.',
  },
  {
    id: 'B6', name: 'JetBlue TrueBlue', ratio: 0.8, alliance: 'none',
    chart: 'dynamic', transferHours: 48, min: 250, surcharge: 'low',
    searchUrl: 'https://www.jetblue.com/',
  },
  {
    id: 'QF', name: 'Qantas Frequent Flyer', ratio: 1, alliance: 'oneworld',
    chart: 'fixed', transferHours: 48, min: 500, surcharge: 'medium',
    searchUrl: 'https://www.qantas.com/',
  },
  {
    id: 'QR', name: 'Qatar Privilege Club', ratio: 1, alliance: 'oneworld',
    chart: 'dynamic', transferHours: 48, min: 1000, surcharge: 'medium',
    searchUrl: 'https://www.qatarairways.com/',
  },
  {
    id: 'SQ', name: 'Singapore KrisFlyer', ratio: 1, alliance: 'star',
    chart: 'fixed', transferHours: 48, min: 1000, surcharge: 'medium',
    searchUrl: 'https://www.singaporeair.com/krisflyer',
    note: 'Best availability on Singapore metal is KrisFlyer-only — worth it.',
  },
  {
    id: 'VS', name: 'Virgin Atlantic Flying Club', ratio: 1, alliance: 'none',
    chart: 'fixed', transferHours: 48, min: 1000, surcharge: 'high',
    searchUrl: 'https://www.virginatlantic.com/',
    note: 'Partner sweet spots are excellent; own-metal surcharges are not.',
  },
];

// ── Display names ────────────────────────────────────────────────────────────
// Short names for the transfer-path line, plus what each program actually calls
// its currency. Truncating the full name gives "80,000 Air" and "150,000
// British"; quoting Avios as "miles" is just wrong.

const PARTNER_DISPLAY = {
  EI: { short: 'Aer Lingus',      currency: 'Avios' },
  AM: { short: 'Aeromexico',      currency: 'points' },
  AC: { short: 'Aeroplan',        currency: 'points' },
  AF: { short: 'Flying Blue',     currency: 'miles' },
  NH: { short: 'ANA',             currency: 'miles' },
  AV: { short: 'Avianca',         currency: 'miles' },
  BA: { short: 'British Airways', currency: 'Avios' },
  CX: { short: 'Cathay',          currency: 'Asia Miles' },
  DL: { short: 'Delta',           currency: 'miles' },
  EK: { short: 'Emirates',        currency: 'miles' },
  IB: { short: 'Iberia',          currency: 'Avios' },
  B6: { short: 'JetBlue',         currency: 'points' },
  QF: { short: 'Qantas',          currency: 'points' },
  QR: { short: 'Qatar',           currency: 'Avios' },
  SQ: { short: 'Singapore',       currency: 'miles' },
  VS: { short: 'Virgin Atlantic', currency: 'points' },
};

// ── Active transfer bonuses ──────────────────────────────────────────────────
// Time-boxed and frequently stale. points.js ignores anything past `expires`.
// Always verify on Amex's own transfer page before moving points — transfers
// are one-way and irreversible.

const TRANSFER_BONUSES = [
  {
    partner: 'VS', pct: 30, expires: '2026-07-31',
    source: 'https://www.nerdwallet.com/travel/learn/credit-card-transfer-bonuses',
  },
];

// ── Business class award charts ──────────────────────────────────────────────
// One-way costs in the program's own miles, keyed by sorted region pair, except
// where roundTripOnly is set on the partner (ANA), where the figure is the full
// round trip. Only programs with a published chart appear here — dynamic
// programs deliberately have no entry rather than a guessed number.
//
// These are regular-season partner-award figures and are estimates: programs
// devalue charts with little notice. Verify before transferring.

const CHARTS = {
  // Avianca LifeMiles — Star Alliance, no surcharges.
  AV: {
    'EU-NA':    63000,
    'EU-ME':    55000,
    'EU-NEA':   75000,
    'EU-JP':    75000,
    'EU-SEA':   78000,
    'EU-AF':    63000,
    'EU-SA':    65000,
    'NA-LATAM': 45000,
    'NA-NEA':   78000,
    'NA-JP':    78000,
    'NA-SEA':   78000,
    'NA-OC':    90000,
    'NA-SA':    78000,
    'NA-ME':    75000,
  },

  // Air Canada Aeroplan — distance-based partner chart.
  AC: {
    'EU-NA':    70000,
    'EU-ME':    60000,
    'EU-NEA':   80000,
    'EU-JP':    80000,
    'EU-SEA':   87500,
    'EU-AF':    70000,
    'EU-SA':    70000,
    'NA-LATAM': 55000,
    'NA-NEA':   75000,
    'NA-JP':    75000,
    'NA-SEA':   87500,
    'NA-OC':    105000,
    'NA-SA':    90000,
    'NA-ME':    85000,
  },

  // ANA Mileage Club — ROUND TRIP figures, regular season.
  NH: {
    'EU-JP':  88000,
    'NA-JP':  85000,
    'EU-NA':  88000,
    'JP-SEA': 60000,
    'JP-OC':  85000,
  },

  // Virgin Atlantic Flying Club — partner sweet spots.
  VS: {
    'EU-NA':  57500,
    'NA-JP':  60000,
    'EU-AF':  57500,
  },

  // Singapore KrisFlyer — Singapore metal.
  SQ: {
    'EU-SEA': 92000,
    'NA-SEA': 99000,
    'SEA-OC': 47000,
    'EU-NA':  99000,
  },

  // Iberia Club — Avios, low surcharges on Iberia metal.
  IB: {
    'EU-NA':    62000,
    'EU-LATAM': 68000,
    'EU-AF':    50000,
  },

  // British Airways Club — Avios, high surcharges.
  BA: {
    'EU-NA':    62000,
    'EU-ME':    42000,
    'EU-AF':    52000,
    'EU-SA':    62000,
    'EU-NEA':   75000,
    'EU-JP':    75000,
    'NA-LATAM': 50000,
  },

  // Cathay — Asia Miles, distance-based.
  CX: {
    'EU-NEA':  85000,
    'NA-NEA':  85000,
    'NEA-SEA': 30000,
    'NEA-OC':  60000,
    'NEA-JP':  30000,
  },

  // Qantas Frequent Flyer — classic reward chart.
  QF: {
    'EU-OC':  144000,
    'NA-OC':  108000,
    'OC-SEA': 68400,
    'OC-JP':  82000,
  },

  // Aer Lingus AerClub — Avios, transatlantic from Dublin.
  EI: {
    'EU-NA': 62500,
  },
};

// ── Surcharge guidance ───────────────────────────────────────────────────────

const SURCHARGE_LABELS = {
  none:   { text: 'No carrier surcharges', tone: 'good' },
  low:    { text: 'Low surcharges (~$50–150)', tone: 'good' },
  medium: { text: 'Moderate surcharges (~$150–400)', tone: 'warn' },
  high:   { text: 'High surcharges (~$400–1,200)', tone: 'bad' },
};
