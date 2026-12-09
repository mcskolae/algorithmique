export type CompareFn<T> = (a: T, b: T) => number;

export type SortAlgorithm = "insertion" | "quick" | "merge";

export type SearchAlgorithm = "linear" | "binary";

export type SortDirection = "asc" | "desc";

export type SortKey = "id" | "name" | "category" | "price" | "stock" | "rating";

export interface Measured<T> {
  result: T;
  ms: number;
  runs: number;
}
