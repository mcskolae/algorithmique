import type { VirtualNode } from "../types/index.ts";
import { setAttribute, setEvent } from "./dom/index.ts";

/**
 * Transforme récursivement un nœud virtuel en vrai nœud DOM :
 * on crée l'élément, puis on appelle createElement() sur chaque enfant.
 */
export function createElement(virtualNode: VirtualNode): Node {
  switch (virtualNode.type) {
    case "string":
      return document.createTextNode(virtualNode.content);

    case "element": {
      const element = document.createElement(virtualNode.name);

      // Enfants avant attributs : un <select> ne peut prendre sa valeur qu'une fois ses <option> présentes.
      for (const child of virtualNode.children) {
        element.appendChild(createElement(child));
      }
      for (const [name, value] of Object.entries(virtualNode.attributes)) {
        setAttribute(element, name, value);
      }
      for (const [name, handler] of Object.entries(virtualNode.events)) {
        setEvent(element, name, handler);
      }

      return element;
    }

    default: {
      const unhandled: never = virtualNode;
      throw new Error(`Nœud virtuel inconnu : ${JSON.stringify(unhandled)}`);
    }
  }
}

/** Premier rendu : remplace tout le contenu du conteneur par l'arbre construit. */
export function render(container: HTMLElement, virtualNode: VirtualNode): Node {
  const node = createElement(virtualNode);
  container.replaceChildren(node);
  return node;
}
