/* Bargain Beacon — entry point and routing.
   Hash routes: #/ is the deal board with search and filters,
   #/deal/<id> is one deal with its evidence and store link.
   window.__shotReady tells a screenshot script when a page is done. */

import { deals } from "./deals.js";
import { applyFilters, sameProductElsewhere } from "./filters.js";
import { board, dealCard, dealPage, missingPage } from "./render.js";

const app = document.getElementById("app");

const state = {
  query: "",
  category: "all",
  store: "all",
  signal: "all",
  minOff: 0,
  sort: "score",
};

function refreshGrid() {
  const shown = applyFilters(deals, state);
  const grid = document.getElementById("deal-grid");
  const count = document.getElementById("result-count");
  if (!grid || !count) return;
  count.textContent = `Showing ${shown.length} of ${deals.length} deals`;
  grid.innerHTML = shown.length === 0
    ? `<p class="empty">No deal matches those filters. <button type="button" id="reset-filters">Clear filters</button></p>`
    : shown.map(dealCard).join("");
  const reset = document.getElementById("reset-filters");
  if (reset) reset.addEventListener("click", resetFilters);
}

function resetFilters() {
  state.query = "";
  state.category = "all";
  state.store = "all";
  state.signal = "all";
  state.minOff = 0;
  state.sort = "score";
  render();
}

function wireControls() {
  const on = (id, event, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener(event, fn);
  };
  on("f-query", "input", (e) => { state.query = e.target.value; refreshGrid(); });
  on("f-category", "change", (e) => { state.category = e.target.value; refreshGrid(); });
  on("f-store", "change", (e) => { state.store = e.target.value; refreshGrid(); });
  on("f-signal", "change", (e) => { state.signal = e.target.value; refreshGrid(); });
  on("f-minoff", "change", (e) => { state.minOff = Number(e.target.value); refreshGrid(); });
  on("f-sort", "change", (e) => { state.sort = e.target.value; refreshGrid(); });
  const reset = document.getElementById("reset-filters");
  if (reset) reset.addEventListener("click", resetFilters);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    let id = match[1];
    try { id = decodeURIComponent(id); } catch { /* keep the raw id */ }
    const found = deals.find((d) => d.id === id);
    document.title = `${found ? found.title : "Not found"} | Bargain Beacon`;
    app.innerHTML = found ? dealPage(found, sameProductElsewhere(deals, found)) : missingPage();
  } else {
    document.title = "Bargain Beacon — Black Friday Deal Finder";
    app.innerHTML = board(deals, state, applyFilters(deals, state));
    wireControls();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
