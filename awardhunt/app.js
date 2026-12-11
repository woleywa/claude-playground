// ── Awardhunt app ────────────────────────────────────────────────────────────
// State, persistence, rendering. All costing logic lives in points.js.

const state = {
  tab: 'balances',
  originMode: 'country',   // 'country' | 'airport'
  origin: null,            // country name or IATA code, depending on mode
  destRegion: 'NA',
  tripType: 'oneway',
  pax: 1,
  balances: { amex: 0, airline: {} },
  results: null,
};

// Programs we can actually cost — no point asking for a balance we can't use.
const CHARTED_PARTNERS = AMEX_PARTNERS.filter(p => CHARTS[p.id]);

// ── Persistence ──────────────────────────────────────────────────────────────

function loadBalances() {
  try {
    const raw = JSON.parse(localStorage.getItem('awardhunt_balances') || '{}');
    return { amex: raw.amex || 0, airline: raw.airline || {} };
  } catch {
    return { amex: 0, airline: {} };
  }
}

function saveBalances() {
  localStorage.setItem('awardhunt_balances', JSON.stringify(state.balances));
}

function loadRecent() {
  try {
    return JSON.parse(localStorage.getItem('awardhunt_recent') || '[]');
  } catch {
    return [];
  }
}

function pushRecent(entry) {
  const recent = loadRecent().filter(r => r.key !== entry.key);
  recent.unshift(entry);
  localStorage.setItem('awardhunt_recent', JSON.stringify(recent.slice(0, 10)));
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function parseNumber(value) {
  const digits = String(value).replace(/[^\d]/g, '');
  return digits ? parseInt(digits, 10) : 0;
}

function countries() {
  return [...new Set(AIRPORTS.map(a => a.country))].sort();
}

function regionForOrigin() {
  if (state.originMode === 'country') {
    const match = AIRPORTS.find(a => a.country === state.origin);
    return match ? match.region : null;
  }
  const match = AIRPORTS.find(a => a.iata === state.origin);
  return match ? match.region : null;
}

function originLabel() {
  if (state.originMode === 'country') return state.origin;
  const match = AIRPORTS.find(a => a.iata === state.origin);
  return match ? `${match.iata} · ${match.city}` : state.origin;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// ── Tabs ─────────────────────────────────────────────────────────────────────

function showTab(name) {
  state.tab = name;
  ['balances', 'search', 'results', 'reference'].forEach(t => {
    document.getElementById(`tab-${t}`).classList.toggle('hidden', t !== name);
  });
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === name);
  });
  window.scrollTo(0, 0);
}

// ── Balances tab ─────────────────────────────────────────────────────────────

function renderBalances() {
  document.getElementById('balance-amex').value =
    state.balances.amex ? formatNumber(state.balances.amex) : '';

  const list = document.getElementById('airline-balances');
  list.innerHTML = '';

  CHARTED_PARTNERS.forEach(partner => {
    const row = el('div', 'balance-row');
    row.appendChild(el('span', 'balance-name', partner.name));

    const input = el('input', 'num-input');
    input.type = 'text';
    input.inputMode = 'numeric';
    input.autocomplete = 'off';
    input.placeholder = '0';
    input.dataset.partner = partner.id;
    const held = state.balances.airline[partner.id];
    input.value = held ? formatNumber(held) : '';

    row.appendChild(input);
    list.appendChild(row);
  });
}

function saveBalancesFromForm() {
  state.balances.amex = parseNumber(document.getElementById('balance-amex').value);

  const airline = {};
  document.querySelectorAll('#airline-balances input').forEach(input => {
    const value = parseNumber(input.value);
    if (value > 0) airline[input.dataset.partner] = value;
  });
  state.balances.airline = airline;

  saveBalances();
  renderBalances();

  const status = document.getElementById('balances-status');
  status.textContent = 'Saved to this browser.';
  setTimeout(() => { status.textContent = ''; }, 2500);
}

// ── Search tab ───────────────────────────────────────────────────────────────

function renderOriginOptions() {
  const select = document.getElementById('origin-select');
  select.innerHTML = '';

  if (state.originMode === 'country') {
    document.getElementById('origin-label').textContent = 'Departure country';
    countries().forEach(country => {
      const option = el('option', null, country);
      option.value = country;
      select.appendChild(option);
    });
  } else {
    document.getElementById('origin-label').textContent = 'Departure airport';
    AIRPORTS.slice()
      .sort((a, b) => a.city.localeCompare(b.city))
      .forEach(airport => {
        const option = el('option', null,
          `${airport.iata} · ${airport.city}, ${airport.country}`);
        option.value = airport.iata;
        select.appendChild(option);
      });
  }

  // Keep the previous choice if it still exists, else fall back to the first.
  const values = [...select.options].map(o => o.value);
  state.origin = values.includes(state.origin) ? state.origin : values[0];
  select.value = state.origin;
}

function renderDestOptions() {
  const select = document.getElementById('dest-select');
  select.innerHTML = '';
  Object.keys(REGIONS).forEach(code => {
    const option = el('option', null, REGIONS[code]);
    option.value = code;
    select.appendChild(option);
  });
  select.value = state.destRegion;
}

function renderRecent() {
  const recent = loadRecent();
  const section = document.getElementById('recent-section');
  const list = document.getElementById('recent-list');

  section.classList.toggle('hidden', recent.length === 0);
  list.innerHTML = '';

  recent.forEach(entry => {
    const li = el('li');
    const button = el('button', null, entry.label);
    button.type = 'button';
    button.addEventListener('click', () => {
      state.originMode = entry.originMode;
      state.origin = entry.origin;
      state.destRegion = entry.destRegion;
      state.tripType = entry.tripType;
      state.pax = entry.pax;
      syncSearchForm();
      runSearch();
    });
    li.appendChild(button);
    list.appendChild(li);
  });
}

function syncSearchForm() {
  document.querySelectorAll('[data-origin-mode]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.originMode === state.originMode);
  });
  renderOriginOptions();
  document.getElementById('dest-select').value = state.destRegion;
  document.getElementById('trip-select').value = state.tripType;
  document.getElementById('pax-select').value = String(state.pax);
}

// ── Results tab ──────────────────────────────────────────────────────────────

async function runSearch() {
  const originRegion = regionForOrigin();
  if (!originRegion) return;

  state.results = rankOptions({
    originRegion,
    destRegion: state.destRegion,
    tripType: state.tripType,
    pax: state.pax,
    balances: state.balances,
  });

  const label = `${originLabel()} → ${REGIONS[state.destRegion]}` +
    `${state.tripType === 'roundtrip' ? ' · return' : ''}` +
    `${state.pax > 1 ? ` · ${state.pax} pax` : ''}`;

  pushRecent({
    key: [state.originMode, state.origin, state.destRegion, state.tripType, state.pax].join('|'),
    label,
    originMode: state.originMode,
    origin: state.origin,
    destRegion: state.destRegion,
    tripType: state.tripType,
    pax: state.pax,
  });

  const availability = await searchAvailability({ originRegion, destRegion: state.destRegion });

  renderResults(label, availability);
  renderRecent();
  showTab('results');
}

function renderResults(label, availability) {
  const { options, dynamic, unavailable } = state.results;

  document.getElementById('results-empty').classList.add('hidden');

  const notice = document.getElementById('availability-notice');
  if (availability && availability.unavailable) {
    notice.innerHTML = '';
    notice.appendChild(el('strong', null, 'Costs only — availability not checked. '));
    notice.appendChild(document.createTextNode(availability.reason));
    notice.classList.remove('hidden');
  } else {
    notice.classList.add('hidden');
  }

  const list = document.getElementById('results-list');
  list.innerHTML = '';

  const heading = el('section', 'panel');
  heading.appendChild(el('h2', null, label));
  heading.appendChild(el('p', 'dim small',
    options.length
      ? `${options.length} program${options.length === 1 ? '' : 's'} publish a chart for this route, cheapest first.`
      : 'No program in Awardhunt publishes a business class chart for this region pair yet.'));

  // Ranking is by points alone, so the top result can still be the worse deal
  // once surcharges land. Say so rather than letting the badge imply otherwise.
  if (options.length > 1 && options[0].partner.surcharge === 'high') {
    const cleaner = options.find(o => o.partner.surcharge === 'none' || o.partner.surcharge === 'low');
    if (cleaner) {
      heading.appendChild(el('p', 'dim small',
        `${options[0].partner.name} needs the fewest points but carries high surcharges. ` +
        `${cleaner.partner.name} costs ${formatNumber(cleaner.mrEquivalent - options[0].mrEquivalent)} MR more ` +
        `and may still be cheaper all-in — compare the cash figures below.`));
    }
  }

  list.appendChild(heading);

  options.forEach((option, index) => {
    list.appendChild(renderOptionCard(option, index === 0));
  });

  unavailable.forEach(item => {
    const card = el('section', 'panel');
    card.appendChild(el('h3', null, item.partner.name));
    card.appendChild(el('p', 'dim small',
      `Excluded — ${item.partner.name} ${item.reason}. Switch to a return trip to compare it.`));
    list.appendChild(card);
  });

  const dynamicSection = document.getElementById('results-dynamic');
  const dynamicList = document.getElementById('dynamic-list');
  dynamicList.innerHTML = '';
  dynamic.forEach(partner => {
    dynamicList.appendChild(el('span', 'chip', partner.name));
  });
  dynamicSection.classList.toggle('hidden', dynamic.length === 0);
}

function renderOptionCard(option, isBest) {
  const { partner, afford, bonusPct } = option;
  const card = el('section', `result-card${isBest ? ' best' : ''}`);

  // Head: program name + miles required
  const head = el('div', 'result-head');
  const left = el('div');
  left.appendChild(el('div', 'result-program', partner.name));

  const badges = el('div');
  if (isBest) badges.appendChild(el('span', 'badge best', 'Fewest points'));
  if (bonusPct) badges.appendChild(el('span', 'badge bonus', `+${bonusPct}% bonus`));
  if (partner.roundTripOnly) badges.appendChild(el('span', 'badge rt', 'Round trip only'));
  left.appendChild(badges);
  head.appendChild(left);

  const display = PARTNER_DISPLAY[partner.id];

  const miles = el('div', 'result-miles');
  miles.appendChild(document.createTextNode(formatNumber(option.milesNeeded)));
  miles.appendChild(el('span', 'unit', ` ${display.currency}`));
  head.appendChild(miles);
  card.appendChild(head);

  // Transfer path
  const path = el('div', 'result-path');
  if (afford.status === 'direct') {
    path.appendChild(document.createTextNode(
      `You already hold ${formatNumber(afford.held)} — no transfer needed.`));
  } else {
    path.appendChild(document.createTextNode(`${formatNumber(afford.mrToTransfer)} Amex MR`));
    path.appendChild(el('span', 'arrow', '→'));
    path.appendChild(document.createTextNode(
      `${formatNumber(afford.shortfall)} ${display.short} ${display.currency} ` +
      `(${option.ratioLabel}${bonusPct ? ` +${bonusPct}%` : ''})`));
    if (afford.held > 0) {
      path.appendChild(el('div', 'dim small',
        `Topping up the ${formatNumber(afford.held)} you already hold.`));
    }
  }
  card.appendChild(path);

  // Meta rows
  const meta = el('div', 'result-meta');
  meta.appendChild(metaRow('Covers', `${option.tripNote}${option.pax > 1 ? ` × ${option.pax} passengers` : ''}`));

  const surcharge = option.surcharge;
  const surchargeRow = metaRow('Cash on top', surcharge.text);
  if (surcharge.tone === 'bad') surchargeRow.querySelector('.meta-val').classList.add('afford-no');
  if (surcharge.tone === 'good') surchargeRow.querySelector('.meta-val').classList.add('afford-yes');
  meta.appendChild(surchargeRow);

  meta.appendChild(metaRow('Transfer time',
    `${partner.transferHours >= 96 ? '~4 days' : `up to ${partner.transferHours}h`} · min ${formatNumber(partner.min)} MR`));

  const affordRow = metaRow('Your position', affordText(option));
  const affordVal = affordRow.querySelector('.meta-val');
  if (afford.status === 'direct') affordVal.classList.add('afford-direct');
  if (afford.status === 'yes') affordVal.classList.add('afford-yes');
  if (afford.status === 'no') affordVal.classList.add('afford-no');
  meta.appendChild(affordRow);

  if (partner.note) meta.appendChild(metaRow('Note', partner.note));
  card.appendChild(meta);

  const link = el('a', 'result-link', 'Check availability →');
  link.href = partner.searchUrl;
  link.target = '_blank';
  link.rel = 'noopener';
  card.appendChild(link);

  return card;
}

function affordText(option) {
  const { afford } = option;
  if (afford.status === 'direct') {
    return 'Covered by miles you already hold.';
  }
  if (afford.status === 'yes') {
    return `Affordable — leaves ${formatNumber(state.balances.amex - afford.mrToTransfer)} MR.`;
  }
  return `Short by ${formatNumber(afford.mrShort)} MR.`;
}

function metaRow(key, value) {
  const row = el('div', 'meta-row');
  row.appendChild(el('span', 'meta-key', key));
  row.appendChild(el('span', 'meta-val', value));
  return row;
}

// ── Reference tab ────────────────────────────────────────────────────────────

function renderReference() {
  document.getElementById('reference-checked').textContent =
    `Ratios and bonuses last checked ${DATA_CHECKED}. Transfers are one-way and ` +
    `irreversible — confirm on Amex before moving anything.`;

  const bonusList = document.getElementById('bonus-list');
  bonusList.innerHTML = '';
  const today = new Date().toISOString().slice(0, 10);
  const live = TRANSFER_BONUSES.filter(b => b.expires >= today);

  if (live.length === 0) {
    bonusList.appendChild(el('p', 'dim small', 'No active transfer bonuses on record.'));
  } else {
    live.forEach(bonus => {
      const partner = findPartner(bonus.partner);
      const item = el('div', 'bonus-item');
      item.appendChild(el('span', 'bonus-pct', `+${bonus.pct}%`));
      item.appendChild(document.createTextNode(
        `${partner ? partner.name : bonus.partner} — through ${bonus.expires}`));
      bonusList.appendChild(item);
    });
  }

  const list = document.getElementById('partner-list');
  list.innerHTML = '';

  AMEX_PARTNERS.forEach(partner => {
    const card = el('section', 'partner-card');

    const head = el('div', 'partner-head');
    head.appendChild(el('span', 'partner-name', partner.name));
    const ratio = el('span', `partner-ratio${partner.ratio !== 1 ? ' off' : ''}`, ratioLabel(partner));
    head.appendChild(ratio);
    card.appendChild(head);

    const meta = el('div', 'partner-meta');
    meta.appendChild(el('span', null, partner.chart === 'fixed' ? 'Published chart' : 'Dynamic pricing'));
    meta.appendChild(el('span', null, SURCHARGE_LABELS[partner.surcharge].text));
    meta.appendChild(el('span', null, `Min ${formatNumber(partner.min)}`));
    card.appendChild(meta);

    list.appendChild(card);
  });
}

// ── Wiring ───────────────────────────────────────────────────────────────────

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => showTab(btn.dataset.tab));
});

document.querySelectorAll('[data-origin-mode]').forEach(btn => {
  btn.addEventListener('click', () => {
    state.originMode = btn.dataset.originMode;
    state.origin = null;
    syncSearchForm();
  });
});

document.getElementById('origin-select').addEventListener('change', e => {
  state.origin = e.target.value;
});
document.getElementById('dest-select').addEventListener('change', e => {
  state.destRegion = e.target.value;
});
document.getElementById('trip-select').addEventListener('change', e => {
  state.tripType = e.target.value;
});
document.getElementById('pax-select').addEventListener('change', e => {
  state.pax = parseInt(e.target.value, 10);
});

document.getElementById('search-btn').addEventListener('click', runSearch);
document.getElementById('balances-save').addEventListener('click', saveBalancesFromForm);

state.balances = loadBalances();
renderBalances();
renderDestOptions();
syncSearchForm();
renderRecent();
renderReference();
