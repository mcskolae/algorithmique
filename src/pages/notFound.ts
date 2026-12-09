import type { VirtualNode } from "../types/index.ts";
import { h } from "../framework/index.ts";

export function notFoundPage(): VirtualNode {
  return h(
    "section",
    { class: "page" },
    h("h1", null, "404 — Page introuvable"),
    h("p", null, "Cette adresse ne correspond à aucune page."),
    h("a", { href: "/", class: "btn primary" }, "Retour à l'accueil"),
  );
}
