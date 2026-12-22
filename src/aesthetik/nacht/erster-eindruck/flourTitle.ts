/**
 * Test page "Erster Eindruck", N4-05: a word dusted with flour through a
 * stencil. Every canvas[data-flour-title] gets its word as single specks:
 * dense inside the letters, a little flour carried over the edges, a few
 * specks far off. Seeded, so the picture is the same at every visit. Still;
 * nothing moves.
 */

const DENSITY = 2;

/** Small seeded generator (mulberry32). */
function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

function dust(canvas: HTMLCanvasElement): void {
  const context = canvas.getContext('2d');
  const word = canvas.dataset.flourTitle;
  if (!context || !word) return;
  const width = canvas.width / DENSITY;
  const height = canvas.height / DENSITY;
  const style = getComputedStyle(canvas);

  // The stencil: the word in the display face, as a mask.
  const stencil = document.createElement('canvas');
  stencil.width = width;
  stencil.height = height;
  const stencilContext = stencil.getContext('2d', { willReadFrequently: true });
  if (!stencilContext) return;
  stencilContext.font = `${style.fontWeight} ${canvas.dataset.fontSize}px ${style.fontFamily}`;
  stencilContext.fillText(
    word.toUpperCase(),
    Number(canvas.dataset.x),
    Number(canvas.dataset.baseline),
  );
  const mask = stencilContext.getImageData(0, 0, width, height).data;
  const open = (x: number, y: number) =>
    x >= 0 &&
    y >= 0 &&
    x < width &&
    y < height &&
    mask[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] > 128;

  const random = seededRandom(4);
  /** Roughly normal, from three uniform draws. */
  const spread = () => (random() + random() + random() - 1.5) / 0.5;
  context.setTransform(DENSITY, 0, 0, DENSITY, 0, 0);
  context.clearRect(0, 0, width, height);
  context.fillStyle = style.color;
  const speck = (x: number, y: number, radius: number, alpha: number) => {
    context.globalAlpha = alpha;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  };

  const tries = Math.round(width * height * 1.5);
  for (let index = 0; index < tries; index += 1) {
    const x = random() * width;
    const y = random() * height;
    if (!open(x, y)) {
      // A few specks far from the letters: flour is never tidy.
      if (random() < 0.0016) speck(x, y, 0.4 + random() * 0.5, 0.5);
      continue;
    }
    speck(x, y, 0.45 + random() * 0.75, 0.55 + random() * 0.45);
    // Some flour creeps under the edge of the stencil.
    if (random() < 0.16) {
      const driftX = x + spread() * 7;
      const driftY = y + spread() * 7;
      if (!open(driftX, driftY))
        speck(driftX, driftY, 0.35 + random() * 0.5, 0.3 + random() * 0.35);
    }
  }
  context.globalAlpha = 1;
}

export function startFlourTitles(): void {
  const canvases = document.querySelectorAll<HTMLCanvasElement>('canvas[data-flour-title]');
  if (canvases.length === 0) return;
  void document.fonts.load('900 100px "Big Shoulders Display"').then(() => canvases.forEach(dust));
}
