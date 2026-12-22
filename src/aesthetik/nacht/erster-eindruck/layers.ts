/**
 * The layers of the boards: parts of the real pages, cut out on a clear
 * ground by make-layers.mjs, twice as large as they are shown.
 */
const urls = import.meta.glob<string>('./assets/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function layerUrl(name: string): string {
  const url = urls[`./assets/${name}.webp`];
  if (!url) throw new Error(`erster-eindruck: no layer "${name}" in assets/`);
  return url;
}
