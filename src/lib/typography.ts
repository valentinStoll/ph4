const NBSP = ' ';

/**
 * Keeps a number and its unit on one line ("30 %", "250 °C", "2 h"):
 * replaces the plain space between a digit and a short unit with a
 * non-breaking space. Typographic only, the wording is untouched.
 */
export function glueUnits(text: string): string {
  return text.replace(/(\d) (%|°C|°|h|g|kg|ml|l|min|cm)(?![\p{L}\d])/gu, `$1${NBSP}$2`);
}
