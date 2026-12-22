const EURO = /(\d{1,3}(?:\.\d{3})+|\d+),(\d{2})\s?€/g;

/** "1.234,50 €" -> 1234.5 */
export function allEuro(text: string): number[] {
  return [...text.matchAll(EURO)].map((m) => Number(`${m[1]!.replace(/\./g, '')}.${m[2]}`));
}

export function firstEuro(text: string): number {
  const [value] = allEuro(text);
  if (value === undefined) throw new Error(`No euro amount found in "${text}"`);
  return value;
}
