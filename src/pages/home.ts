import type { VirtualNode } from "../types/index.ts";
import { h } from "../framework/index.ts";

export function homePage(): VirtualNode {
  return h(
    "section",
    { class: "page home" },
    h(
      "div",
      { class: "hero" },
      h("h1", null, "Algo Framework"),
      h(
        "p",
        { class: "lead" },
        "Un mini-framework frontend écrit en TypeScript, sans librairie externe : ",
        "Virtual DOM, diffing, navigation en pile, et les algorithmes de tri et de recherche du cours.",
      ),
      h(
        "div",
        { class: "actions" },
        h("a", { href: "/products", class: "btn primary" }, "Voir les produits →"),
      ),
    ),
  );
}
