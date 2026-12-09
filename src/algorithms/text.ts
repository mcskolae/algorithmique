/** Normalise un texte pour la recherche : sans accents, en minuscules, sans espaces autour. */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}
