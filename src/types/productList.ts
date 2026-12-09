import type { Product } from "./product.ts";
import type { SearchAlgorithm, SortAlgorithm, SortDirection, SortKey } from "./algorithms.ts";

export interface ProductListState {
  q: string;
  search: SearchAlgorithm;
  algo: SortAlgorithm;
  sort: SortKey;
  dir: SortDirection;
}

export type ProductListUpdate = (changes: Partial<ProductListState>) => void;

export interface SearchOutcome {
  items: Product[];
  ms: number;
  presortMs?: number;
}

export interface ProductListResult {
  total: number;
  matches: Product[];
  search: SearchOutcome;
  sortMs: number;
}
