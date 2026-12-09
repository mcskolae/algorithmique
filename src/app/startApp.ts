import type { RouteContext } from "../types/index.ts";
import { createRoot } from "../framework/index.ts";
import { StackRouter } from "../router/index.ts";
import { notFoundPage } from "../pages/index.ts";
import { createLayout } from "./layout.ts";
import { routes } from "./routes.ts";

export function startApp(container: HTMLElement): void {
  const router = new StackRouter(routes);
  const root = createRoot(container);
  const layout = createLayout(router);
  let lastPathname = "";

  // Appelé par le routeur à chaque changement de pile : route → page virtuelle → diff/patch du DOM.
  const renderApp = (): void => {
    const match = router.match(router.current);
    const context: RouteContext = { params: match?.params ?? {}, query: router.query, router };
    const page = match ? match.route.view(context) : notFoundPage();

    document.title = match?.route.title ?? "Page introuvable";
    root.render(layout(page));

    if (router.pathname !== lastPathname) {
      window.scrollTo(0, 0);
      lastPathname = router.pathname;
    }
  };

  router.start(renderApp);
}
