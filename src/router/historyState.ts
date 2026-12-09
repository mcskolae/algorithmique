import type { HistoryState } from "../types/index.ts";

/** URL courante du navigateur, relative à l'origine. */
export function currentLocation(): string {
  return location.pathname + location.search + location.hash;
}

/** Lit et valide la pile stockée dans history.state (null si absente ou invalide). */
export function readHistoryState(state: unknown): string[] | null {
  if (typeof state !== "object" || state === null || !("stack" in state)) {
    return null;
  }
  const { stack } = state as HistoryState;
  if (
    !Array.isArray(stack) ||
    stack.length === 0 ||
    !stack.every((entry) => typeof entry === "string")
  ) {
    return null;
  }
  return stack.slice();
}

/** Enregistre la pile dans l'historique (pushState ou replaceState) et met à jour l'URL affichée. */
export function writeHistoryState(stack: readonly string[], mode: "push" | "replace"): void {
  const state: HistoryState = { stack: stack.slice() };
  const url = stack[stack.length - 1];
  mode === "push" ? history.pushState(state, "", url) : history.replaceState(state, "", url);
}
