/**
 * Pose un attribut. Pour "value" et "checked", on met aussi à jour la propriété DOM,
 * car après une saisie utilisateur l'attribut HTML ne reflète plus l'état affiché.
 */
export function setAttribute(element: Element, name: string, value: string): void {
  if (name === "value" && "value" in element) {
    const field = element as HTMLInputElement;
    if (field.value !== value) {
      field.value = value;
    }
  }
  if (name === "checked" && element instanceof HTMLInputElement) {
    element.checked = true;
  }
  element.setAttribute(name, value);
}

export function removeAttribute(element: Element, name: string): void {
  if (name === "checked" && element instanceof HTMLInputElement) {
    element.checked = false;
  }
  if (name === "value" && "value" in element) {
    (element as HTMLInputElement).value = "";
  }
  element.removeAttribute(name);
}
