import type {
  ProductListState,
  ProductListUpdate,
  SearchAlgorithm,
  SortAlgorithm,
  VirtualNode,
} from "../types/index.ts";
import { h } from "../framework/index.ts";
import { SORT_ALGORITHM_NAMES, SORT_ALGORITHMS } from "../algorithms/index.ts";
import { field, select } from "./form.ts";

export function productListControls(
  state: ProductListState,
  update: ProductListUpdate,
): VirtualNode {
  return h(
    "div",
    { class: "controls" },
    field(
      "Rechercher un produit",
      h("input", {
        type: "search",
        value: state.q,
        placeholder: state.search === "linear" ? "Le nom contient…" : "Le nom commence par…",
        onInput: (event: Event) => update({ q: (event.target as HTMLInputElement).value }),
      }),
      true,
    ),
    field(
      "Algorithme de recherche",
      select(
        state.search,
        [
          { value: "linear", label: "Linéaire — O(n)" },
          { value: "binary", label: "Binaire — O(log n)" },
        ],
        (value) => update({ search: value as SearchAlgorithm }),
      ),
    ),
    field(
      "Algorithme de tri",
      select(
        state.algo,
        SORT_ALGORITHM_NAMES.map((algo) => ({
          value: algo,
          label: `${SORT_ALGORITHMS[algo].label} — ${SORT_ALGORITHMS[algo].complexity}`,
        })),
        (value) => update({ algo: value as SortAlgorithm }),
      ),
    ),
  );
}
