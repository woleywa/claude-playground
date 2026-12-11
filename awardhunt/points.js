// ── Awardhunt conversion + ranking ───────────────────────────────────────────
// Pure functions only: no DOM, no localStorage, no fetch. Everything needed to
// answer "which program should I transfer to, and can I afford it" lives here.

// Region pairs are stored sorted so 'NA-EU' and 'EU-NA' hit the same entry.
function regionPairKey(a, b) {
  return [a, b].sort().join('-');
}

function findPartner(id) {
  return AMEX_PARTNERS.find(p => p.id === id) || null;
}

// A bonus only counts while it's live. Transfers are irreversible, so an
// expired bonus quietly inflating a quote would be the worst kind of bug.
function activeBonusPct(partnerId, today) {
  const now = today || new Date().toISOString().slice(0, 10);
  const bonus = TRANSFER_BONUSES.find(
    b => b.partner === partnerId && b.expires >= now
  );
  return bonus ? bonus.pct : 0;
}

// Miles received per MR point, once the partner ratio and any live bonus apply.
function effectiveRatio(partner, bonusPct) {
  return partner.ratio * (1 + (bonusPct || 0) / 100);
}

function milesFromPoints(mrPoints, partner, bonusPct) {
  return Math.floor(mrPoints * effectiveRatio(partner, bonusPct));
}

function pointsForMiles(miles, partner, bonusPct) {
  const needed = Math.ceil(miles / effectiveRatio(partner, bonusPct));
  return Math.max(needed, partner.min);
}

// Chart figures are one-way, except for partners flagged roundTripOnly (ANA),
// where the published number already covers the return. Getting this wrong
// makes ANA look twice as expensive as it is.
function tripCost(chartValue, partner, tripType) {
  if (partner.roundTripOnly) {
    return { miles: chartValue, note: 'round-trip fare' };
  }
  if (tripType === 'roundtrip') {
    return { miles: chartValue * 2, note: 'two one-ways' };
  }
  return { miles: chartValue, note: 'one way' };
}

function affordability(milesNeeded, partner, bonusPct, balances) {
  const held = (balances.airline && balances.airline[partner.id]) || 0;
  const amex = balances.amex || 0;

  if (held >= milesNeeded) {
    return { status: 'direct', held, mrToTransfer: 0 };
  }

  const shortfall = milesNeeded - held;
  const mrToTransfer = pointsForMiles(shortfall, partner, bonusPct);

  if (amex >= mrToTransfer) {
    return { status: 'yes', held, shortfall, mrToTransfer };
  }

  return {
    status: 'no',
    held,
    shortfall,
    mrToTransfer,
    mrShort: mrToTransfer - amex,
  };
}

// Main entry point. Returns fixed-chart options ranked cheapest-first by the
// MR points it would take to buy the whole redemption outright, plus the
// dynamic-pricing programs we deliberately refuse to quote.
function rankOptions(query) {
  const { originRegion, destRegion, tripType, pax, balances, today } = query;
  const pairKey = regionPairKey(originRegion, destRegion);
  const travellers = pax || 1;
  const bal = balances || {};

  const options = [];
  const dynamic = [];
  const unavailable = [];

  AMEX_PARTNERS.forEach(partner => {
    if (partner.chart === 'dynamic') {
      dynamic.push(partner);
      return;
    }

    const chart = CHARTS[partner.id];
    const chartValue = chart && chart[pairKey];
    if (!chartValue) return;

    // ANA sells round trips only — a one-way search can't use it at all.
    if (partner.roundTripOnly && tripType === 'oneway') {
      unavailable.push({ partner, reason: 'sells round trips only' });
      return;
    }

    const bonusPct = activeBonusPct(partner.id, today);
    const trip = tripCost(chartValue, partner, tripType);
    const milesNeeded = trip.miles * travellers;

    options.push({
      partner,
      bonusPct,
      milesNeeded,
      milesPerPax: trip.miles,
      tripNote: trip.note,
      pax: travellers,
      mrEquivalent: pointsForMiles(milesNeeded, partner, bonusPct),
      ratioLabel: ratioLabel(partner),
      afford: affordability(milesNeeded, partner, bonusPct, bal),
      surcharge: SURCHARGE_LABELS[partner.surcharge],
    });
  });

  options.sort((a, b) => a.mrEquivalent - b.mrEquivalent);

  return { options, dynamic, unavailable, pairKey };
}

// Amex publishes these as transfer ratios, so show them the way the user will
// see them on the Amex site rather than as a decimal multiplier.
function ratioLabel(partner) {
  if (partner.ratio === 1) return '1:1';
  if (partner.ratio === 0.8) return '5:4';
  if (partner.ratio === 1.6) return '1:1.6';
  return `1:${partner.ratio}`;
}

function formatNumber(n) {
  return Math.round(n).toLocaleString('en-US');
}
