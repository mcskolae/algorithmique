import type { Product, ProductListResult, ProductListState, SortKey } from "../types/index.ts";
import { compareBy, sortWith } from "../algorithms/index.ts";
import { products } from "../data/index.ts";
import { measure } from "../utils/index.ts";
import { searchProducts } from "./productSearch.ts";

/** Pipeline de la page liste : recherche (linéaire/binaire) puis tri avec l'algorithme choisi, chacun chronométré. */
export function queryProducts(state: ProductListState): ProductListResult {
  const search = searchProducts(products, state.q, state.search);
  const compare = compareBy<Product, SortKey>(state.sort, state.dir);
  const sorting = measure(() => sortWith(state.algo, search.items, compare));

  return { total: products.length, matches: sorting.result, search, sortMs: sorting.ms };
}
