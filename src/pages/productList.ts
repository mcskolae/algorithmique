import type { ProductListUpdate, RouteContext, VirtualNode } from "../types/index.ts";
import { h } from "../framework/index.ts";
import { listStateToUrl, readListState } from "../state/index.ts";
import { queryProducts } from "../services/index.ts";
import { productListControls, productListStats, productTable } from "../components/index.ts";

export function productListPage({ query, router }: RouteContext): VirtualNode {
  const state = readListState(query);
  const update: ProductListUpdate = (changes) =>
    router.replace(listStateToUrl({ ...state, ...changes }));
  const result = queryProducts(state);

  return h(
    "section",
    { class: "page" },
    h("h1", null, "Liste des produits"),
    productListControls(state, update),
    productListStats(state, result),
    productTable(result.matches, state, update),
  );
}
