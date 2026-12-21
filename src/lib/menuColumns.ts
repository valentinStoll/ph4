/**
 * Two columns of menu cards on wide screens (flour page round 2, 2026-12-21:
 * "Die drei Abschnitte sind noch zu lang"). The cards keep their order: the
 * first column takes the first cards, the second the rest, split where the
 * two columns come out most even. On phones the columns simply stack, so the
 * reading order is the same at every width.
 */
export function splitIntoColumns<Card>(
  cards: readonly Card[],
  weight: (card: Card) => number,
): [Card[], Card[]] {
  const weights = cards.map(weight);
  const total = weights.reduce((sum, value) => sum + value, 0);
  let best = cards.length;
  let bestTaller = total;
  let first = 0;
  for (let split = 1; split < cards.length; split += 1) {
    first += weights[split - 1];
    const taller = Math.max(first, total - first);
    if (taller < bestTaller) {
      bestTaller = taller;
      best = split;
    }
  }
  return [cards.slice(0, best), cards.slice(best)];
}
