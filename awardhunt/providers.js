// ── Availability providers ───────────────────────────────────────────────────
// Awardhunt costs a redemption from published charts. Knowing whether a seat is
// actually open on a given date is a separate problem, and there is no free,
// reliable source for it:
//
//   - seats.aero's free tier is website-only; the Partner API needs a paid plan.
//   - PointsYeah / Roame / AwardFares / point.me expose no free public API.
//   - Scraping airlines directly means defeating bot protection and rebreaking
//     on every markup change.
//
// So availability sits behind this interface, and ships with a provider that
// admits it has no data rather than inventing seats. Anything conforming to
//
//   async search(query) -> { seats, source, checkedAt } | { unavailable, reason }
//
// can be dropped in without touching the UI.

const PROVIDERS = {

  none: {
    id: 'none',
    label: 'No live source',
    async search() {
      return {
        unavailable: true,
        reason:
          'Awardhunt has no live seat feed, so the costs below are what each ' +
          'program charges — not proof a seat is open. Use the links to check ' +
          'availability on the program that looks best.',
      };
    },
  },

};

const activeProvider = PROVIDERS.none;

function searchAvailability(query) {
  return activeProvider.search(query);
}
