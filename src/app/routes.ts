import type { Route } from "../types/index.ts";
import { homePage, notFoundPage, productDetailPage, productListPage } from "../pages/index.ts";

export const routes: Route[] = [
  { path: "/", title: "Accueil", view: homePage },
  { path: "/products", title: "Produits", view: productListPage },
  { path: "/product/:id", title: "Détail produit", view: productDetailPage },
  { path: "*", title: "Page introuvable", view: notFoundPage },
];
