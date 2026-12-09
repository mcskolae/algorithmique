import type { ProductListState, SearchAlgorithm, SortDirection, SortKey } from "../types/index.ts";
import { SORT_ALGORITHM_NAMES } from "../algorithms/index.ts";

export const DEFAULT_LIST_STATE: ProductListState = {
  q: "",
  search: "linear",
  algo: "quick",
  sort: "id",
  dir: "asc",
};

export const SORT_KEYS: readonly SortKey[] = ["id", "name", "category", "price", "stock", "rating"];
const SEARCH_ALGORITHMS: readonly SearchAlgorithm[] = ["linear", "binary"];
const DIRECTIONS: readonly SortDirection[] = ["asc", "desc"];

function oneOf<T extends string>(value: string | null, allowed: readonly T[], fallback: T): T {
  return allowed.includes(value as T) ? (value as T) : fallback;
}

/** Lit l'état de la page liste depuis les query params ; toute valeur inconnue retombe sur la valeur par défaut. */
export function readListState(query: URLSearchParams): ProductListState {
  return {
    q: query.get("q") ?? "",
    search: oneOf(query.get("search"), SEARCH_ALGORITHMS, DEFAULT_LIST_STATE.search),
    algo: oneOf(query.get("algo"), SORT_ALGORITHM_NAMES, DEFAULT_LIST_STATE.algo),
    sort: oneOf(query.get("sort"), SORT_KEYS, DEFAULT_LIST_STATE.sort),
    dir: oneOf(query.get("dir"), DIRECTIONS, DEFAULT_LIST_STATE.dir),
  };
}

/** Sérialise l'état en URL, en omettant les valeurs par défaut pour garder des URL courtes. */
export function listStateToUrl(state: ProductListState): string {
  const params = new URLSearchParams();
  if (state.q) {
    params.set("q", state.q);
  }
  if (state.search !== DEFAULT_LIST_STATE.search) {
    params.set("search", state.search);
  }
  if (state.algo !== DEFAULT_LIST_STATE.algo) {
    params.set("algo", state.algo);
  }
  if (state.sort !== DEFAULT_LIST_STATE.sort) {
    params.set("sort", state.sort);
  }
  if (state.dir !== DEFAULT_LIST_STATE.dir) {
    params.set("dir", state.dir);
  }

  const queryString = params.toString();
  return queryString ? `/products?${queryString}` : "/products";
}
