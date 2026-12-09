import type {
  EventHandler,
  Patch,
  RecordPatch,
  VirtualElement,
  VirtualNode,
} from "../types/index.ts";
import { createElement } from "../framework/renderer.ts";
import { removeAttribute, removeEvent, setAttribute, setEvent } from "../framework/dom/index.ts";

/**
 * Diffing / patching du Virtual DOM (Séance 3, récursivité).
 *
 * diff()  compare deux arbres virtuels et produit un arbre de « patchs » de même forme ;
 * patch() applique ce patch au vrai DOM, en ne touchant que ce qui a changé.
 * Les enfants sont comparés par position (pas de clés).
 */

/** Patch partagé signifiant « rien à faire ». */
const NONE: Patch = { type: "none" };

/**
 * Compare récursivement `oldNode` et `newNode` :
 *  - deux textes          → "text" si le contenu change, sinon "none" ;
 *  - deux éléments même tag → "update" (attributs, événements, enfants), ou "none" si identiques ;
 *  - sinon (tag ou type différent) → "replace" : on reconstruit ce sous-arbre.
 */
export function diff(oldNode: VirtualNode, newNode: VirtualNode): Patch {
  if (oldNode.type === "string" && newNode.type === "string") {
    return oldNode.content === newNode.content ? NONE : { type: "text", content: newNode.content };
  }

  if (oldNode.type === "element" && newNode.type === "element" && oldNode.name === newNode.name) {
    return diffElement(oldNode, newNode);
  }

  return { type: "replace", node: newNode };
}

/** Diff de deux éléments de même tag. Appelle diff() sur chaque enfant → récursion. */
function diffElement(oldNode: VirtualElement, newNode: VirtualElement): Patch {
  const attributes = diffRecord(oldNode.attributes, newNode.attributes);
  const events = diffRecord(oldNode.events, newNode.events);

  const children: Patch[] = [];
  const common = Math.min(oldNode.children.length, newNode.children.length);

  // Enfants présents des deux côtés : diff récursif position par position.
  for (let i = 0; i < common; i++) {
    children.push(diff(oldNode.children[i], newNode.children[i]));
  }
  // Enfants en trop dans l'ancien arbre : à supprimer.
  for (let i = common; i < oldNode.children.length; i++) {
    children.push({ type: "remove" });
  }
  // Enfants en plus dans le nouvel arbre : à créer et ajouter à la fin.
  const additions = newNode.children.slice(oldNode.children.length);

  const unchanged =
    isEmpty(attributes) &&
    isEmpty(events) &&
    additions.length === 0 &&
    children.every((child) => child.type === "none");

  return unchanged ? NONE : { type: "update", attributes, events, children, additions };
}

/** Diff de deux dictionnaires (attributs ou événements) : clés à (re)définir et clés à supprimer. */
function diffRecord<V>(oldRecord: Record<string, V>, newRecord: Record<string, V>): RecordPatch<V> {
  const set: Record<string, V> = {};
  const remove: string[] = [];

  for (const key in newRecord) {
    if (oldRecord[key] !== newRecord[key]) {
      set[key] = newRecord[key];
    }
  }
  for (const key in oldRecord) {
    if (!(key in newRecord)) {
      remove.push(key);
    }
  }

  return { set, remove };
}

/** Vrai si le diff de dictionnaire ne contient aucun changement. */
function isEmpty<V>(recordPatch: RecordPatch<V>): boolean {
  return recordPatch.remove.length === 0 && Object.keys(recordPatch.set).length === 0;
}

/**
 * Applique un patch produit par diff() au nœud DOM réel `node`.
 * Renvoie le nœud DOM qui occupe désormais cette place (différent en cas de "replace").
 */
export function patch(node: Node, change: Patch): Node {
  switch (change.type) {
    case "none":
      return node;

    case "text":
      node.textContent = change.content;
      return node;

    case "replace": {
      const replacement = createElement(change.node);
      (node as ChildNode).replaceWith(replacement);
      return replacement;
    }

    case "remove":
      (node as ChildNode).remove();
      return node;

    case "update": {
      const element = node as HTMLElement;

      // Copie avant modification : remplacer ou supprimer un enfant décale les positions dans childNodes.
      const childNodes = Array.from(element.childNodes);
      change.children.forEach((childPatch, index) => {
        const childNode = childNodes[index];
        if (childNode) {
          patch(childNode, childPatch);
        }
      });
      for (const added of change.additions) {
        element.appendChild(createElement(added));
      }

      for (const [name, value] of Object.entries(change.attributes.set)) {
        setAttribute(element, name, value);
      }
      for (const name of change.attributes.remove) {
        removeAttribute(element, name);
      }

      for (const [name, handler] of Object.entries(change.events.set)) {
        setEvent(element, name, handler as EventHandler);
      }
      for (const name of change.events.remove) {
        removeEvent(element, name);
      }

      return element;
    }

    default: {
      const unhandled: never = change;
      throw new Error(`Patch inconnu : ${JSON.stringify(unhandled)}`);
    }
  }
}
