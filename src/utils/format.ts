const priceFormat = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

export function formatPrice(price: number): string {
  return priceFormat.format(price);
}

export function formatMs(ms: number): string {
  if (ms < 0.1) {
    return `${(ms * 1000).toFixed(1)} µs`;
  }
  return `${ms.toFixed(2)} ms`;
}

export function stars(rating: number): string {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full) + " " + rating.toFixed(1).replace(".", ",");
}
