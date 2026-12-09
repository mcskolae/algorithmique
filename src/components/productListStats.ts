import type { ProductListResult, ProductListState, VirtualNode } from "../types/index.ts";
import { h } from "../framework/index.ts";
import { normalize, SORT_ALGORITHMS } from "../algorithms/index.ts";
import { formatMs } from "../utils/index.ts";

export function productListStats(state: ProductListState, result: ProductListResult): VirtualNode {
  const algo = SORT_ALGORITHMS[state.algo];
  const { search } = result;

  return h(
    "div",
    { class: "stats" },
    h(
      "span",
      null,
      h("strong", null, String(result.matches.length)),
      ` produit(s) sur ${result.total}`,
    ),
    normalize(state.q) !== ""
      ? h(
          "span",
          { class: "metric" },
          state.search === "linear" ? "Recherche linéaire : " : "Recherche binaire : ",
          h("strong", null, formatMs(search.ms)),
        )
      : null,
    search.presortMs !== undefined
      ? h(
          "span",
          { class: "metric muted" },
          `(+ tri fusion préalable par nom : ${formatMs(search.presortMs)})`,
        )
      : null,
    h(
      "span",
      { class: "metric" },
      `${algo.label} ${algo.complexity} : `,
      h("strong", null, formatMs(result.sortMs)),
    ),
  );
}
