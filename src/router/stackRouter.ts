import type { Navigator, Route, RouteMatch } from "../types/index.ts";
import { currentLocation, readHistoryState, writeHistoryState } from "./historyState.ts";
import { interceptLinks } from "./linkInterceptor.ts";
import { matchRoute } from "./matchRoute.ts";

/**
 * Routeur à pile (Séance 2).
 *
 * `entries` est une pile d'URL : le sommet (dernier élément) est la page affichée.
 *  - navigate() = push   : on empile une URL ;
 *  - back()     = pop    : on dépile pour revenir à la précédente ;
 *  - replace()  = on remplace le sommet sans empiler (utilisé pour la recherche/le tri,
 *                 pour ne pas créer une entrée d'historique par frappe clavier).
 *
 * La pile est synchronisée avec l'History API : chaque entrée de l'historique du navigateur
 * stocke dans `history.state` une copie de la pile à ce moment-là. Ainsi les boutons
 * précédent/suivant du navigateur et le rechargement de la page restaurent la bonne pile.
 */
export class StackRouter implements Navigator {
  private readonly routes: Route[];
  private entries: string[] = [];
  private onChange: () => void = () => {};

  constructor(routes: Route[]) {
    this.routes = routes;
  }

  /** Copie en lecture seule de la pile (affichée dans le bandeau). */
  get stack(): readonly string[] {
    return this.entries;
  }

  /** Sommet de la pile = URL courante. */
  get current(): string {
    return this.entries[this.entries.length - 1] ?? "/";
  }

  get pathname(): string {
    return this.current.split(/[?#]/)[0];
  }

  get query(): URLSearchParams {
    return new URLSearchParams(this.current.split("#")[0].split("?")[1] ?? "");
  }

  /**
   * Démarre le routeur : reconstitue la pile (depuis history.state si la page a été rechargée),
   * écoute popstate (boutons du navigateur), intercepte les clics sur les liens internes,
   * puis effectue le premier rendu.
   */
  start(onChange: () => void): void {
    this.onChange = onChange;

    const path = currentLocation();
    const saved = readHistoryState(history.state);
    this.entries = saved !== null && saved[saved.length - 1] === path ? saved : [path];
    writeHistoryState(this.entries, "replace");

    window.addEventListener("popstate", (event) => this.handlePopState(event));
    interceptLinks((href) => this.navigate(href));

    this.onChange();
  }

  /** Push : empile une nouvelle URL, l'ajoute à l'historique et re-rend. */
  navigate(path: string): void {
    if (path === this.current) {
      return;
    }

    this.entries.push(path);
    writeHistoryState(this.entries, "push");
    this.onChange();
  }

  /**
   * Pop : revient à l'URL précédente.
   * On dépile, puis history.back() déclenche un événement popstate dont le handler
   * resynchronise la pile et lance le rendu (un seul rendu par retour).
   * Pile d'un seul élément : rien à dépiler, on se rabat sur l'accueil.
   */
  back(): void {
    if (this.entries.length <= 1) {
      if (this.pathname !== "/") {
        this.replace("/");
      }
      return;
    }

    this.entries.pop();
    history.back();
  }

  /** Remplace le sommet de la pile (sans nouvelle entrée d'historique) et re-rend. */
  replace(path: string): void {
    this.entries[this.entries.length - 1] = path;
    writeHistoryState(this.entries, "replace");
    this.onChange();
  }

  /** Trouve la route correspondant à l'URL, avec ses paramètres (ex. { id: "7" }). */
  match(url: string): RouteMatch | null {
    return matchRoute(this.routes, url);
  }

  /**
   * Bouton précédent/suivant du navigateur (ou history.back()) :
   * la pile enregistrée dans l'entrée d'historique atteinte devient la pile courante.
   * Si l'entrée n'a pas d'état (ex. #ancre), on empile simplement la nouvelle URL.
   */
  private handlePopState(event: PopStateEvent): void {
    const saved = readHistoryState(event.state);
    const path = currentLocation();

    if (saved !== null) {
      this.entries = saved;
      this.entries[this.entries.length - 1] = path;
    } else {
      this.entries.push(path);
      writeHistoryState(this.entries, "replace");
    }

    this.onChange();
  }
}
