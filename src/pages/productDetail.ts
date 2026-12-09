import type { Product, RouteContext, VirtualNode } from "../types/index.ts";
import { h } from "../framework/index.ts";
import { findProductById } from "../services/index.ts";
import { formatPrice, stars } from "../utils/index.ts";

export function productDetailPage({ params, router }: RouteContext): VirtualNode {
  const id = /^\d+$/.test(params.id ?? "") ? Number(params.id) : NaN;
  const product = findProductById(id);

  if (product === undefined) {
    return productNotFound(params.id);
  }

  return h(
    "section",
    { class: "page detail" },
    productSheet(product, () => router.back()),
  );
}

function productSheet(product: Product, onBack: () => void): VirtualNode {
  return h(
    "article",
    { class: "product-card" },
    h("span", { class: "badge" }, product.category),
    h("h1", null, product.name),
    h("p", { class: "price" }, formatPrice(product.price)),
    h("p", { class: "description" }, product.description),
    h(
      "dl",
      { class: "specs" },
      h("dt", null, "Référence"),
      h("dd", null, `#${product.id}`),
      h("dt", null, "Catégorie"),
      h("dd", null, product.category),
      h("dt", null, "Stock"),
      h(
        "dd",
        { class: product.stock === 0 ? "out" : null },
        product.stock === 0 ? "Rupture de stock" : `${product.stock} en stock`,
      ),
      h("dt", null, "Note"),
      h("dd", { class: "stars" }, stars(product.rating)),
    ),
    h(
      "div",
      { class: "actions" },
      h("button", { type: "button", class: "btn", onClick: onBack }, "← Retour"),
    ),
  );
}

function productNotFound(rawId: string | undefined): VirtualNode {
  return h(
    "section",
    { class: "page" },
    h("h1", null, "Produit introuvable"),
    h("p", null, `Aucun produit ne porte l'identifiant « ${rawId ?? ""} ».`),
    h("a", { href: "/products", class: "btn primary" }, "Voir tous les produits"),
  );
}
