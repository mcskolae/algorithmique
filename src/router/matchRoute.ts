import type { Params, Route, RouteMatch } from "../types/index.ts";

/**
 * Parcourt les routes dans l'ordre et renvoie la première qui correspond à l'URL.
 * La query (?…) et le hash (#…) sont ignorés. "*" est la route joker (404), à placer en dernier.
 */
export function matchRoute(routes: readonly Route[], url: string): RouteMatch | null {
  const segments = splitPath(url.split(/[?#]/)[0]);

  for (const route of routes) {
    if (route.path === "*") {
      return { route, params: {} };
    }

    const params = matchSegments(splitPath(route.path), segments);
    if (params !== null) {
      return { route, params };
    }
  }

  return null;
}

function splitPath(path: string): string[] {
  return path.split("/").filter((segment) => segment.length > 0);
}

/**
 * Compare segment par segment ("/product/:id" vs "/product/7").
 * Un segment ":nom" capture la valeur dans params.nom ; les autres doivent être identiques.
 */
function matchSegments(pattern: string[], segments: string[]): Params | null {
  if (pattern.length !== segments.length) {
    return null;
  }

  const params: Params = {};
  for (let i = 0; i < pattern.length; i++) {
    const part = pattern[i];
    if (part.startsWith(":")) {
      const value = safeDecode(segments[i]);
      if (value === null) {
        return null;
      }
      params[part.slice(1)] = value;
    } else if (part !== segments[i]) {
      return null;
    }
  }
  return params;
}

/** Décode %xx ; une séquence invalide fait échouer la correspondance au lieu de planter. */
function safeDecode(segment: string): string | null {
  try {
    return decodeURIComponent(segment);
  } catch {
    return null;
  }
}
