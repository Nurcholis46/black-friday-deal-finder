/* Bargain Beacon — filtering, sorting and scoring.
   Pure functions over the deal list: the board view, the search box
   and every filter control read their state through applyFilters. */

export const SIGNAL_LABEL = {
  low: "New low",
  strong: "Strong price",
  routine: "Routine sale",
};

export function percentOff(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.max(0, Math.round((1 - deal.price / deal.was) * 100));
}

export function saving(deal) {
  return deal.was - deal.price;
}

/* A simple, explainable deal score out of 100: mostly the discount,
   nudged by the honest signal, so a routine sale never outranks a
   genuine low at the same percentage. */
export function dealScore(deal) {
  const base = percentOff(deal);
  const nudge = deal.signal === "low" ? 12 : deal.signal === "strong" ? 6 : -8;
  return Math.max(1, Math.min(100, base + nudge));
}

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function storesOf(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function matchesQuery(deal, query) {
  const q = query.trim().toLowerCase();
  if (q === "") return true;
  return `${deal.title} ${deal.store} ${deal.category}`.toLowerCase().includes(q);
}

export function applyFilters(deals, state) {
  const shown = deals.filter((d) =>
    matchesQuery(d, state.query) &&
    (state.category === "all" || d.category === state.category) &&
    (state.store === "all" || d.store === state.store) &&
    (state.signal === "all" || d.signal === state.signal) &&
    percentOff(d) >= state.minOff,
  );
  const by = {
    score: (a, b) => dealScore(b) - dealScore(a) || saving(b) - saving(a),
    discount: (a, b) => percentOff(b) - percentOff(a) || saving(b) - saving(a),
    saving: (a, b) => saving(b) - saving(a),
    price: (a, b) => a.price - b.price,
  };
  return shown.sort(by[state.sort] ?? by.score);
}

/* The same product at more than one store, for the compare note. */
export function sameProductElsewhere(deals, deal) {
  return deals.filter((d) => d.id !== deal.id && d.title === deal.title);
}
