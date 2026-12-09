import type {
  Product,
  ProductListState,
  ProductListUpdate,
  SortDirection,
  SortKey,
  VirtualNode,
} from "../types/index.ts";
import { h } from "../framework/index.ts";
import { formatPrice, productHref, stars } from "../utils/index.ts";

const PRODUCT_COLUMNS: { key: SortKey; label: string; numeric: boolean }[] = [
  { key: "id", label: "#", numeric: true },
  { key: "name", label: "Nom", numeric: false },
  { key: "category", label: "Catégorie", numeric: false },
  { key: "price", label: "Prix", numeric: true },
  { key: "stock", label: "Stock", numeric: true },
  { key: "rating", label: "Note", numeric: true },
];

export function productTable(
  rows: Product[],
  state: ProductListState,
  update: ProductListUpdate,
): VirtualNode {
  return h(
    "div",
    { class: "table-wrap" },
    h(
      "table",
      { class: "table" },
      h(
        "thead",
        null,
        h(
          "tr",
          null,
          PRODUCT_COLUMNS.map((column) => headerCell(column, state, update)),
        ),
      ),
      h("tbody", null, rows.length === 0 ? emptyRow() : rows.map(productRow)),
    ),
  );
}

function headerCell(
  column: (typeof PRODUCT_COLUMNS)[number],
  state: ProductListState,
  update: ProductListUpdate,
): VirtualNode {
  const active = state.sort === column.key;
  const arrow = active ? (state.dir === "asc" ? " ▲" : " ▼") : "";
  const nextDir: SortDirection = active && state.dir === "asc" ? "desc" : "asc";

  return h(
    "th",
    {
      class: column.numeric ? "num" : null,
      "aria-sort": active ? (state.dir === "asc" ? "ascending" : "descending") : null,
    },
    h(
      "button",
      {
        type: "button",
        class: active ? "th-btn active" : "th-btn",
        title: `Trier par ${column.label}`,
        onClick: () => update({ sort: column.key, dir: nextDir }),
      },
      column.label + arrow,
    ),
  );
}

function productRow(product: Product): VirtualNode {
  return h(
    "tr",
    null,
    h("td", { class: "num muted" }, String(product.id)),
    h("td", null, h("a", { href: productHref(product.id) }, product.name)),
    h("td", null, h("span", { class: "badge" }, product.category)),
    h("td", { class: "num" }, formatPrice(product.price)),
    h(
      "td",
      { class: product.stock === 0 ? "num out" : "num" },
      product.stock === 0 ? "Rupture" : String(product.stock),
    ),
    h("td", { class: "num stars" }, stars(product.rating)),
  );
}

function emptyRow(): VirtualNode {
  return h(
    "tr",
    null,
    h(
      "td",
      { colspan: PRODUCT_COLUMNS.length, class: "empty" },
      "Aucun produit ne correspond à la recherche.",
    ),
  );
}
