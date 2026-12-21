/**
 * The date on the type plate of the starter (TypePlate.astro), written as on
 * a plate: "TT.MM.JJJJ", e.g. "21.12.2026". The page is static, so the build
 * writes its own day and a small inline script in the component writes the
 * visitor's day over it; both use this format (the script carries its own
 * copy, tests/starter-schild.spec.ts compares the two).
 */
const twoDigits = (value: number) => String(value).padStart(2, '0');

/** "TT.MM.JJJJ" in local time. */
export function formatPlateDate(date: Date): string {
  return `${twoDigits(date.getDate())}.${twoDigits(date.getMonth() + 1)}.${date.getFullYear()}`;
}

/** "JJJJ-MM-TT" in local time, for `<time datetime>`. */
export function plateDateTime(date: Date): string {
  return `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`;
}
