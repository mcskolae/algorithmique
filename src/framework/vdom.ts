import type {
  Attributes,
  Child,
  EventHandlers,
  Props,
  VirtualElement,
  VirtualNode,
  VirtualString,
} from "../types/index.ts";

/**
 * Hyperscript : crée un nœud virtuel (objet JS décrivant un élément DOM).
 * Exemple : h("a", { href: "/", onClick: fn }, "Accueil")
 *
 * Les props sont triées en deux familles :
 *  - fonctions dont le nom commence par "on" → événements ("onClick" → "click") ;
 *  - autres valeurs → attributs (true → attribut booléen "", false/null/undefined → absent).
 */
export function h(name: string, props: Props | null = null, ...children: Child[]): VirtualElement {
  const attributes: Attributes = {};
  const events: EventHandlers = {};

  for (const [key, value] of Object.entries(props ?? {})) {
    if (value === null || value === undefined || value === false) {
      continue;
    }

    if (typeof value === "function") {
      if (key.startsWith("on")) {
        events[key.slice(2).toLowerCase()] = value;
      }
      continue;
    }

    attributes[key] = value === true ? "" : String(value);
  }

  return { type: "element", name, attributes, events, children: flattenChildren(children) };
}

/** Crée un nœud texte virtuel. */
export function text(content: string | number): VirtualString {
  return { type: "string", content: String(content) };
}

/**
 * Aplatit récursivement les enfants (tableaux imbriqués, ex. issus d'un .map()),
 * ignore null/undefined/booléens (rendu conditionnel « cond && h(...) ») et
 * convertit chaînes et nombres en nœuds texte.
 */
function flattenChildren(children: Child[], output: VirtualNode[] = []): VirtualNode[] {
  for (const child of children) {
    if (child === null || child === undefined || typeof child === "boolean") {
      continue;
    }

    if (Array.isArray(child)) {
      flattenChildren(child, output);
    } else if (typeof child === "string" || typeof child === "number") {
      output.push(text(child));
    } else {
      output.push(child);
    }
  }
  return output;
}
