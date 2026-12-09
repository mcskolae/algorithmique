import type { Root, VirtualNode } from "../types/index.ts";
import { diff, patch } from "../algorithms/diff.ts";
import { render } from "./renderer.ts";

/**
 * Racine de l'application : garde en mémoire le dernier arbre virtuel rendu.
 * Premier render() → construction complète ; ensuite → diff(ancien, nouveau) puis patch du DOM,
 * ce qui préserve l'état du navigateur (focus et curseur du champ de recherche, scroll…).
 */
export function createRoot(container: HTMLElement): Root {
  let currentTree: VirtualNode | null = null;
  let currentNode: Node | null = null;

  return {
    render(nextTree: VirtualNode): void {
      if (currentTree === null || currentNode === null) {
        currentNode = render(container, nextTree);
      } else {
        currentNode = patch(currentNode, diff(currentTree, nextTree));
      }
      currentTree = nextTree;
    },
  };
}
