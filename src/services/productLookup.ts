import type { Product } from "../types/index.ts";
import { linearSearch } from "../algorithms/index.ts";
import { products } from "../data/index.ts";

export function findProductById(id: number): Product | undefined {
  const index = linearSearch(products, (product) => product.id === id);
  return index >= 0 ? products[index] : undefined;
}
