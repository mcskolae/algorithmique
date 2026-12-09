import type { EventHandler } from "../../types/index.ts";

/**
 * Gestion des événements par délégation interne : un seul addEventListener par (élément, type),
 * qui appelle le handler courant stocké dans cette table. Changer de handler à chaque rendu
 * (closures recréées) revient donc à remplacer une entrée de la Map, sans toucher au DOM.
 */
const handlers = new WeakMap<Element, Map<string, EventHandler | null>>();

export function setEvent(element: Element, name: string, handler: EventHandler): void {
  let elementHandlers = handlers.get(element);
  if (!elementHandlers) {
    elementHandlers = new Map();
    handlers.set(element, elementHandlers);
  }

  if (!elementHandlers.has(name)) {
    element.addEventListener(name, (event) => handlers.get(element)?.get(name)?.(event));
  }
  elementHandlers.set(name, handler);
}

/** « Retire » un handler en le remplaçant par null (le listener natif reste, mais ne fait rien). */
export function removeEvent(element: Element, name: string): void {
  handlers.get(element)?.set(name, null);
}
