import type { CompareFn, Product, SearchAlgorithm, SearchOutcome } from "../types/index.ts";
import {
  binarySearchPrefix,
  compareText,
  linearSearchAll,
  mergeSort,
  normalize,
} from "../algorithms/index.ts";
import { measure } from "../utils/index.ts";

const searchKey = (product: Product): string => normalize(product.name);

const byNormalizedName: CompareFn<Product> = (a, b) => compareText(searchKey(a), searchKey(b));

/**
 * Filtre les produits selon le texte saisi.
 *  - linéaire : parcourt tout le tableau, garde les noms qui CONTIENNENT le texte — O(n) ;
 *  - binaire  : exige un tableau trié par nom ; on le trie d'abord (tri fusion, chronométré à part),
 *               puis on cherche le bloc des noms qui COMMENCENT par le texte — O(log n).
 * La recherche binaire ne peut pas faire de « contient » : seul un préfixe préserve l'ordre de tri.
 */
export function searchProducts(
  items: readonly Product[],
  text: string,
  algorithm: SearchAlgorithm,
): SearchOutcome {
  const query = normalize(text);
  if (query === "") {
    return { items: items.slice(), ms: 0 };
  }

  if (algorithm === "linear") {
    const found = measure(() =>
      linearSearchAll(items, (product) => searchKey(product).includes(query)),
    );
    return { items: found.result, ms: found.ms };
  }

  const presorted = measure(() => mergeSort(items, byNormalizedName));
  const found = measure(() => binarySearchPrefix(presorted.result, query, searchKey));
  return { items: found.result, ms: found.ms, presortMs: presorted.ms };
}
