/**
 * Intercepte les clics sur les <a href="/..."> internes pour naviguer sans recharger la page.
 * Un seul listener sur document (délégation) : fonctionne aussi pour les liens créés plus tard.
 */
export function interceptLinks(onNavigate: (href: string) => void): void {
  document.addEventListener("click", (event) => {
    const href = internalHref(event);
    if (href === null) {
      return;
    }

    event.preventDefault();
    onNavigate(href);
  });
}

/** Renvoie le href si le clic doit être géré par le routeur ; null pour les clics à laisser au navigateur (Ctrl+clic, lien externe, _blank…). */
function internalHref(event: MouseEvent): string | null {
  if (event.defaultPrevented || event.button !== 0) {
    return null;
  }
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return null;
  }
  if (!(event.target instanceof Element)) {
    return null;
  }

  const anchor = event.target.closest("a");
  const href = anchor?.getAttribute("href");
  if (!anchor || !href || !href.startsWith("/") || href.startsWith("//")) {
    return null;
  }
  if (
    anchor.target === "_blank" ||
    anchor.hasAttribute("download") ||
    anchor.origin !== location.origin
  ) {
    return null;
  }

  return href;
}
