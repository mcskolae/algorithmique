import type { Navigator, VirtualNode } from "../types/index.ts";
import { h } from "../framework/index.ts";

export function createLayout(router: Navigator): (page: VirtualNode) => VirtualNode {
  const navLink = (href: string, label: string): VirtualNode => {
    const active =
      href === "/" ? router.pathname === "/" : router.pathname.startsWith(href.slice(0, -1));
    return h("a", { href, class: active ? "nav-link active" : "nav-link" }, label);
  };

  return (page) => {
    const stack = router.stack;

    return h(
      "div",
      { class: "app" },
      h(
        "header",
        { class: "topbar" },
        h("a", { href: "/", class: "brand" }, "Algorithmique"),
        h("nav", { class: "nav" }, navLink("/", "Accueil"), navLink("/products", "Produits")),
      ),
      h(
        "div",
        { class: "stack", title: "Pile de navigation" },
        h("span", null, `Pile (${stack.length}) :`),
        h(
          "button",
          {
            type: "button",
            disabled: stack.length <= 1 && router.pathname === "/",
            onClick: () => router.back(),
          },
          "← Retour",
        ),
        stack.map((entry, index) =>
          h("code", { class: index === stack.length - 1 ? "stack-item top" : "stack-item" }, entry),
        ),
      ),
      h("main", { class: "content" }, page),
    );
  };
}
