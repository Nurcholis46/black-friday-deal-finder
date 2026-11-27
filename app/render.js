/* Bargain Beacon — HTML rendering for the board and deal pages.
   Every value from the data file is escaped before it reaches the
   page. Store links are plain anchors: the only way off this site. */

import { CHECKED } from "./deals.js";
import { SIGNAL_LABEL, categoriesOf, dealScore, percentOff, saving, storesOf } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
const checkedDay = () => new Date(CHECKED + "T12:00:00Z").toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "UTC" });

function signalBadge(deal) {
  return `<span class="badge badge-${deal.signal}">${SIGNAL_LABEL[deal.signal]}</span>`;
}

export function dealCard(deal) {
  const off = percentOff(deal);
  return `<article class="card">
  <div class="card-top">
    <span class="card-store">${escape(deal.store)}</span>
    <span class="card-off">-${off}%</span>
  </div>
  <h3 class="card-title"><a href="#/deal/${encodeURIComponent(deal.id)}">${escape(deal.title)}</a></h3>
  <p class="card-price"><strong>${usd(deal.price)}</strong> <s>${usd(deal.was)}</s> <span class="card-save">save ${usd(saving(deal))}</span></p>
  <p class="card-meta">${escape(deal.category)} · Score ${dealScore(deal)}/100</p>
  <p class="card-signal">${signalBadge(deal)}</p>
  <p class="card-checked">Checked ${checkedDay()} · ${escape(deal.source)}</p>
  <p class="card-actions"><a class="btn" href="${escape(deal.url)}" rel="noopener" aria-label="View ${escape(deal.title)} at ${escape(deal.store)}">View at ${escape(deal.store)}</a> <a class="btn btn-ghost" href="#/deal/${encodeURIComponent(deal.id)}">Why this price?</a></p>
</article>`;
}

export function board(deals, state, shown) {
  const cats = categoriesOf(deals);
  const stores = storesOf(deals);
  const catOptions = [`<option value="all"${state.category === "all" ? " selected" : ""}>All categories</option>`]
    .concat(cats.map((c) => `<option value="${escape(c)}"${state.category === c ? " selected" : ""}>${escape(c)}</option>`)).join("");
  const storeOptions = [`<option value="all"${state.store === "all" ? " selected" : ""}>All stores</option>`]
    .concat(stores.map((s) => `<option value="${escape(s)}"${state.store === s ? " selected" : ""}>${escape(s)}</option>`)).join("");
  const grid = shown.length === 0
    ? `<p class="empty">No deal matches those filters. <button type="button" id="reset-filters">Clear filters</button></p>`
    : shown.map(dealCard).join("");
  return `<section class="hero">
  <h1>Black Friday deals, checked by hand</h1>
  <p>${deals.length} real deals across ${stores.length} stores, every price read on ${checkedDay()} — with an honest signal on each one, so a routine sale never dresses up as a steal.</p>
</section>
<section class="controls" aria-label="Search and filters">
  <label class="ctl ctl-search">Search <input id="f-query" type="search" value="${escape(state.query)}" placeholder="Product, store, category…"></label>
  <label class="ctl">Category <select id="f-category">${catOptions}</select></label>
  <label class="ctl">Store <select id="f-store">${storeOptions}</select></label>
  <label class="ctl">Signal <select id="f-signal">
    <option value="all"${state.signal === "all" ? " selected" : ""}>Any signal</option>
    <option value="low"${state.signal === "low" ? " selected" : ""}>New low</option>
    <option value="strong"${state.signal === "strong" ? " selected" : ""}>Strong price</option>
    <option value="routine"${state.signal === "routine" ? " selected" : ""}>Routine sale</option>
  </select></label>
  <label class="ctl">Min. discount <select id="f-minoff">
    <option value="0"${state.minOff === 0 ? " selected" : ""}>Any discount</option>
    <option value="25"${state.minOff === 25 ? " selected" : ""}>25% off or more</option>
    <option value="40"${state.minOff === 40 ? " selected" : ""}>40% off or more</option>
    <option value="50"${state.minOff === 50 ? " selected" : ""}>50% off or more</option>
  </select></label>
  <label class="ctl">Sort <select id="f-sort">
    <option value="score"${state.sort === "score" ? " selected" : ""}>Best deal score</option>
    <option value="discount"${state.sort === "discount" ? " selected" : ""}>Biggest % off</option>
    <option value="saving"${state.sort === "saving" ? " selected" : ""}>Biggest $ saving</option>
    <option value="price"${state.sort === "price" ? " selected" : ""}>Price: low to high</option>
  </select></label>
</section>
<p class="count" id="result-count">Showing ${shown.length} of ${deals.length} deals</p>
<section class="grid" id="deal-grid">${grid}</section>`;
}

export function dealPage(deal, elsewhere) {
  const compare = elsewhere.length === 0 ? "" : `<h2>Same product elsewhere</h2>
<ul class="compare">${elsewhere.map((d) => `<li><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)} at ${escape(d.store)}</a> — ${usd(d.price)} (${percentOff(d)}% off)</li>`).join("")}</ul>`;
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(deal.title)}</h1>
<p class="detail-price"><strong>${usd(deal.price)}</strong> <s>${usd(deal.was)}</s> <span class="card-off">-${percentOff(deal)}%</span> <span class="card-save">you save ${usd(saving(deal))}</span></p>
<dl class="detail">
  <dt>Store</dt><dd>${escape(deal.store)}</dd>
  <dt>Category</dt><dd>${escape(deal.category)}</dd>
  <dt>Deal score</dt><dd>${dealScore(deal)}/100</dd>
  <dt>Signal</dt><dd>${signalBadge(deal)}</dd>
  <dt>Why</dt><dd>${escape(deal.evidence)}</dd>
  <dt>Price checked</dt><dd>${checkedDay()}</dd>
  <dt>Read in</dt><dd>${escape(deal.source)}</dd>
</dl>
<p><a class="btn" href="${escape(deal.url)}" rel="noopener">View this deal at ${escape(deal.store)}</a></p>
${compare}`;
}

export function missingPage() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
