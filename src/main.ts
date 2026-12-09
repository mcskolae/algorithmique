import { startApp } from "./app/index.ts";

const container = document.getElementById("root");
if (!container) {
  throw new Error("Élément #root introuvable");
}

startApp(container);
