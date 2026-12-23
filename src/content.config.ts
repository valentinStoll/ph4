// Content collections (SPEC §9): recipes (BR-*), the starter (ST-00) and the general FAQ.
// Frontmatter is validated at build time; any schema violation fails
// `astro build` and `astro check`.
import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { photoFileName } from './lib/photos';
import { EQUIPMENT_KINDS } from './lib/equipment';
import { FAQ_REF_PATTERN, GENERAL_FAQ_TOPICS, compareFaqRefs } from './lib/faqTopics';
import { SCHEDULE_DAYS, SEGMENT_KINDS } from './lib/schedule';

// PH4_CONTENT_DIR and PH4_FAQ_DIR let scripts/check-content-invalid.mjs point
// the recipe and FAQ loaders at a temporary folder with broken frontmatter.
const RECIPES_DIR = process.env.PH4_CONTENT_DIR ?? 'src/content/recipes';
const FAQ_DIR = process.env.PH4_FAQ_DIR ?? 'src/content/faq';
const STARTER_DIR = 'src/content/starter';
// Photos are referenced as "/photos/<file>" and resolved from src/assets/photos
// for astro:assets (see resolvePhoto in src/lib/photos.ts).
const PHOTO_SOURCE_DIR = resolve('src/assets/photos');
const PHOTO_PATH = /^\/photos\/([\w.-]+\.(?:jpe?g|png|webp|avif))$/;

const codeSchema = z.string().regex(/^[A-Z]{2}-\d{2}$/, 'code must look like "BR-01"');

const photoPathSchema = z
  .string()
  .regex(PHOTO_PATH, 'photo must be "/photos/<file>.jpg|png|webp|avif"')
  .refine((path) => existsSync(join(PHOTO_SOURCE_DIR, photoFileName(path))), {
    message: 'photo file not found in src/assets/photos',
  });

const ingredientSchema = z.object({
  amount: z.number().nonnegative(),
  unit: z.string().min(1),
  name: z.string().min(1),
  // Round 5, block 14: a rough amount ("1 Handvoll") that scaling leaves alone.
  fixed: z.boolean().optional(),
});

// Round 5: flour variants. `label` is the working title (easy to rename in
// the recipe file), `flours` the small line under it on the toggle button.
// Round 7: no "tested" flag any more (Valentin: "noch nicht gebacken" is
// gone from the data and the pages); `note` holds the
// variant's own particulars (from incoming/rezept-varianten.md). `axes` puts
// the variant on a two-row toggle (recipe `variantAxes`), e.g.
// { basis: mild, vollkorn: weizen }.
const variantSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  flours: z.string().min(1).optional(),
  note: z.string().min(1).optional(),
  // The description line of this bread in the home overview "Welches Mehl
  // ergibt welches Brot?" (round 7, block 41: Valentin's exact wording).
  taste: z.string().min(1).optional(),
  axes: z.record(z.string(), z.string()).optional(),
  // The bread in the crumb caption ("krume vom <crumbName>") where the label
  // names a flour, not a bread (BR-05 "Dinkelvollkorn": "dinkelvollkorn-toast",
  // Valentin's text pass, 2026-12-22). Without it the label stands there.
  crumbName: z.string().min(1).optional(),
  // Own loaf photo; without it the recipe photo shows with a "foto folgt" note.
  photo: photoPathSchema.optional(),
  // Round 6, block 34: crumb photo of this bread for the picture icon in
  // "Welches Mehl ergibt welches Brot?"; without it no icon is shown.
  crumbPhoto: photoPathSchema.optional(),
  ingredients: z.array(ingredientSchema).min(1),
});

const variantAxisSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  options: z
    .array(z.object({ id: z.string().min(1), label: z.string().min(1), flours: z.string().min(1) }))
    .min(2),
});

// Durations read like "45 min", "3–4 h", "1–1,5 h", "ca. 24 h", "mind. 2 h" or
// "über nacht" ("mind." since Valentin's text pass, 2026-12-22: "mind. 2 h" auskühlen).
// Unquoted YAML flow values break at the comma ("1–1,5 h" -> "1–1"), so a value
// without a unit fails the build instead of printing wrong.
const DURATION_PATTERN = /^(über nacht|(ca\. |mind\. )?\d+(,\d+)?(–\d+(,\d+)?)? (min|h))$/;
const durationSchema = z
  .string()
  .regex(
    DURATION_PATTERN,
    'duration must look like "45 min", "3–4 h", "1–1,5 h" (quote values with a comma)',
  );

/** Factors of "andere menge" other than 1× (src/lib/scaling.ts, SCALE_FACTORS). */
const OTHER_FACTORS = ['0.5', '0.75', '1.5', '2'];
const stepWordingByFactorSchema = z
  .record(z.string(), z.string().min(1))
  .refine((wordings) => Object.keys(wordings).every((factor) => OTHER_FACTORS.includes(factor)), {
    message: `wording by factor: the keys must be factors other than 1 (${OTHER_FACTORS.join(', ')})`,
  });

/**
 * The amounts at which a note shows, where it does not fit every amount
 * (Valentin, 2026-12-20: the ciabatta's "teilen" notes fall away where the
 * dough is not divided). Without the field a note shows at every amount.
 */
const noteFactorsSchema = z
  .array(z.number())
  .min(1)
  .refine(
    (factors) => factors.every((factor) => ['1', ...OTHER_FACTORS].includes(String(factor))),
    {
      message: `note factors: only the factors of "andere menge" (1, ${OTHER_FACTORS.join(', ')})`,
    },
  );

const stepSchema = z.object({
  phase: z.string().min(1),
  text: z.string().min(1),
  // Empty while a placeholder step has no duration yet.
  duration: z.union([z.literal(''), durationSchema]),
  note: z.string().optional(),
  // The amounts at which `note` shows (src/lib/stepVersions.ts, noteShowsAt).
  noteFactors: noteFactorsSchema.optional(),
  // Round 5, block 19: a second margin note on the same step, optionally only
  // for some flour variants (e.g. the Dinkel note on BR-02).
  extraNote: z
    .object({ text: z.string().min(1), variants: z.array(z.string().min(1)).optional() })
    .optional(),
  // Own short wording for the PDF sheet line (B-092); without it the sheet
  // shows the full step text. Never cut automatically.
  pdf: z.string().min(1).optional(),
  // Valentin's text pass (2026-12-22, answer 3): a short handwritten note under
  // the duration, the room temperature the time holds at ("bei etwa 22 °C"),
  // once per plan at its Stockgare. The wording is the one of his text pass
  // (part 1, question 3), so no draft.
  durationNote: z.string().min(1).optional(),
  // Bake step: the hint for other amounts ("andere menge") sits next to its time.
  bake: z.boolean().optional(),
  // Wording at other amounts where the step itself changes, not only its grams
  // (Valentin, 2026-12-19: the ciabatta is divided into as many pieces as the
  // amount gives). `text` and `pdf` are the 1× wording; a factor without an
  // entry keeps them (src/lib/stepVersions.ts).
  textByFactor: stepWordingByFactorSchema.optional(),
  pdfByFactor: stepWordingByFactorSchema.optional(),
});

const scheduleSegmentSchema = z
  .object({
    from: z.number().nonnegative(),
    to: z.number(),
    kind: z.enum(SEGMENT_KINDS),
    label: z.string().min(1),
    duration: durationSchema,
  })
  .refine((s) => s.to > s.from, { message: 'segment "to" must be greater than "from"' });

const scheduleNoteSchema = z.object({
  at: z.number().nonnegative(),
  text: z.string().min(1),
  row: z.number().int().min(0).max(2),
  align: z.enum(['left', 'right']),
  // The amounts at which the note shows (its tick stays).
  factors: noteFactorsSchema.optional(),
});

const scheduleSchema = z
  .object({
    start: z.object({
      day: z.enum(SCHEDULE_DAYS),
      clock: z.string().regex(/^\d{2}:\d{2}$/, 'clock must be "HH:MM"'),
    }),
    // Hours from start.
    segments: z.array(scheduleSegmentSchema),
    ticks: z.array(z.number()),
    notes: z.array(scheduleNoteSchema),
  })
  .superRefine((value, ctx) => {
    const { segments, ticks, notes } = value;
    for (let i = 1; i < segments.length; i++) {
      if (segments[i].from < segments[i - 1].to) {
        ctx.addIssue({
          code: 'custom',
          path: ['segments', i],
          message: 'segments must be ascending and must not overlap',
        });
      }
    }
    // With no segments yet (placeholder plan) there is no range to check.
    if (segments.length === 0) {
      if (ticks.length > 0 || notes.length > 0) {
        ctx.addIssue({ code: 'custom', message: 'ticks/notes need at least one segment' });
      }
      return;
    }
    const start = segments[0].from;
    const end = segments[segments.length - 1].to;
    const inRange = (hour: number) => hour >= start && hour <= end;
    ticks.forEach((tick, i) => {
      if (!inRange(tick)) {
        ctx.addIssue({
          code: 'custom',
          path: ['ticks', i],
          message: `tick ${tick} is outside ${start}–${end}`,
        });
      }
    });
    notes.forEach((note, i) => {
      if (!inRange(note.at)) {
        ctx.addIssue({
          code: 'custom',
          path: ['notes', i, 'at'],
          message: `note at ${note.at} is outside ${start}–${end}`,
        });
      }
    });
  });

const planSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  duration: durationSchema,
  // Round 8, block 51: handwritten note beside the plan button on hover or tap
  // (lowercase, Valentin's wording). The recommended plan's note starts with
  // "meine empfehlung" (added by RecipeToggles).
  choiceNote: z.string().min(1).optional(),
  steps: z.array(stepSchema).min(1),
  schedule: scheduleSchema,
});

/**
 * FAQ tags (SPEC §3): the kind of a question, in sort order. Tag.astro maps
 * them to its visual modifiers. FAQ revision FQ1 (2026-12-22): "faustregel"
 * added for questions answered by a rule of thumb or a sign to look for.
 *   ging schief = something went wrong; the answer says why and what helps.
 *   abkürzung   = it also works simpler, or without a step or a tool.
 *   faustregel  = a rule of thumb, or how to tell that something is ready.
 */
export const FAQ_TAGS = ['ging schief', 'abkürzung', 'faustregel'] as const;

const hasUniqueIds = (items: { id: string }[]) =>
  new Set(items.map((item) => item.id)).size === items.length;

const recipeSchema = z
  .object({
    code: codeSchema,
    title: z.string().min(1),
    // Round 7, block 41: card heading in "Welches Mehl ergibt welches Brot?"
    // when it differs from the title (BR-05: "Toast").
    overviewTitle: z.string().min(1).optional(),
    // Round 7, block 44: row order in that overview when it differs from the
    // variant order (BR-02: Hell before Dunkel, as in Valentin's list).
    overviewOrder: z.array(z.string().min(1)).optional(),
    subtitle: z.string().min(1),
    order: z.number().int().nonnegative(),
    // Optional "stand" date (YYYY-MM-DD); falls back to the git commit date.
    updated: z.coerce.date().optional(),
    loaf: z.object({
      lengthCm: z.number().positive(),
      widthCm: z.number().positive(),
      // lengthCm/widthCm are placeholders (TODO in the frontmatter): the page
      // shows "TODO(valentin): maße" instead of the numbers (B-110).
      sizePlaceholder: z.boolean().default(false),
      // Valentin, 2026-12-19: height beside length and width; `sizeApprox`
      // puts "ca." before the measures (a loaf), `sizeOf` names what was
      // measured when it is not the bread itself (the tin of the toast).
      heightCm: z.number().positive().optional(),
      sizeApprox: z.boolean().default(false),
      sizeOf: z.string().min(1).optional(),
      basket: z.string().min(1),
      // Yield label at 1x for the parts list header and the PDF; default "1 laib".
      yieldLabel: z.string().min(1).optional(),
      // Round 8, block 52: header text at the other factors (keys 0.5, 1.5, 2;
      // Valentin's wording) instead of "<factor> menge". With yieldLabel only.
      scaledYields: z.record(z.string(), z.string().min(1)).optional(),
    }),
    // Optional while a recipe has no photos yet (placeholder frames are shown);
    // a published recipe needs them (see refine below).
    photos: z.object({ loaf: photoPathSchema, crumb: photoPathSchema }).optional(),
    // First plan is the default. The preselected variant is the first one of
    // the toggle bar (Valentin, 2026-12-20; getDefaultVariant in
    // src/lib/recipes.ts): the first variant, or with `variantAxes` the one of
    // the first option of every axis. Only a variant link (?variante=…) opens
    // another one.
    variants: z
      .array(variantSchema)
      .min(1)
      .refine(hasUniqueIds, { message: 'variant ids must be unique' }),
    // Two-row variant toggle (BR-02): every variant names one option per axis.
    variantAxes: z.array(variantAxisSchema).optional(),
    plans: z.array(planSchema).min(1).refine(hasUniqueIds, { message: 'plan ids must be unique' }),
    // Round 6, block 33: the plan the recipe recommends; its toggle button
    // said "empfohlen"; round 8, block 51: its hover/tap note starts with
    // "meine empfehlung". Without it no plan is marked.
    recommendedPlan: z.string().min(1).optional(),
    // The bake-time hint for other amounts (BAKE_TIME_HINTS) under the bake
    // step. Its values are for a loaf; false for tin and tray bakes until
    // Valentin gives their values (B-103).
    bakeTimeHint: z.boolean().default(true),
    // Texts are still a draft (placeholders / unreviewed). Round 6, block 29:
    // removed from BR-01 to BR-07; it has no effect on the site.
    draft: z.boolean().optional(),
    // Only published recipes are built (src/lib/recipes.ts). Round 6, block 29:
    // a published recipe may still lack photos ("foto folgt" frames).
    published: z.boolean(),
  })
  .refine(
    (recipe) =>
      !recipe.recommendedPlan || recipe.plans.some((plan) => plan.id === recipe.recommendedPlan),
    { path: ['recommendedPlan'], message: 'recommendedPlan must name one of the plans' },
  )
  .refine(
    (recipe) =>
      !recipe.variantAxes ||
      recipe.variants.every((variant) =>
        recipe.variantAxes!.every((axis) =>
          axis.options.some((option) => option.id === variant.axes?.[axis.id]),
        ),
      ),
    { path: ['variants'], message: 'with variantAxes every variant needs one option per axis' },
  )
  .refine(
    (recipe) =>
      !recipe.variantAxes ||
      recipe.variants.some((variant) =>
        recipe.variantAxes!.every((axis) => variant.axes?.[axis.id] === axis.options[0]?.id),
      ),
    {
      path: ['variants'],
      message: 'with variantAxes a variant must have the first option of every axis (the default)',
    },
  );

const starterSchema = z.object({
  code: codeSchema,
  title: z.string().min(1),
  subtitle: z.string().min(1),
  flour: z.string().min(1),
  feeding: z.object({
    ratio: z.string().min(1),
    schedule: z.string().min(1),
    storage: z.string().min(1).optional(),
  }),
  // Stages of the jar after a feed, in order: fed, doubled, falling
  // (StarterJar rows; the jar animation has exactly these three phases).
  // `time` is the mono time column, e.g. "4–6 h".
  jarStages: z
    .array(
      z.object({
        label: z.string().min(1),
        time: z.string().min(1),
        hint: z.string().min(1),
        // Small handwritten note at the stage row (starter page only).
        note: z.string().min(1).optional(),
      }),
    )
    .length(3),
  // Explanation sections of the starter page (right column); each body entry
  // is one paragraph.
  sections: z
    .array(
      z.object({
        heading: z.string().min(1),
        body: z.array(z.string().min(1)).min(1),
        // Handwritten margin note beside the section text (round 5, block 25:
        // the arrow points at the middle of the paragraph).
        note: z.object({ text: z.string().min(1) }).optional(),
      }),
    )
    .min(1),
  // Merkhilfe table (Stückliste style): when to bake → feed ratio → peak after.
  feedGuide: z
    .array(
      z.object({
        when: z.string().min(1),
        ratio: z.string().min(1),
        peak: z.string().min(1),
        // Value not from Valentin's sources yet: shown with a TODO(valentin) marker.
        unconfirmed: z.boolean().default(false),
      }),
    )
    .optional(),
  // One short line under the Merkhilfe (round 5, block 17).
  feedGuideNote: z.string().min(1).optional(),
  // Framed "detail" photo in the aside, below the Fütterung block.
  photo: z
    .object({ src: photoPathSchema, alt: z.string().min(1), caption: z.string().min(1) })
    .optional(),
});

const recipes = defineCollection({
  loader: glob({ pattern: '*.md', base: RECIPES_DIR }),
  schema: recipeSchema,
});

// Round 5, block 22: the flour table is its own home section, so every
// entry has a text answer.
// A page code a question points to: ST-00, MH-00 or the code of an existing
// recipe file (br-05-… for BR-05).
const RECIPE_FILE_PREFIXES = existsSync(RECIPES_DIR)
  ? readdirSync(RECIPES_DIR).map((file) => file.slice(0, 6))
  : [];
const faqRefSchema = z
  .string()
  .regex(FAQ_REF_PATTERN, 'refs must be codes like "ST-00", "MH-00" or "BR-01"')
  .refine(
    (code) => !code.startsWith('BR-') || RECIPE_FILE_PREFIXES.includes(`${code.toLowerCase()}-`),
    { message: 'refs: no recipe with this code' },
  );

const generalFaqEntrySchema = z.object({
  topic: z.enum(GENERAL_FAQ_TOPICS),
  // The kind of question (FAQ_TAGS). Every question outside "Erste Schritte"
  // has one (checked below); the orientation questions there have none.
  tag: z.enum(FAQ_TAGS).optional(),
  // Pages the question belongs to (FQ1), only where it belongs to one page,
  // not to every recipe. Sorted with compareFaqRefs: ST-00, MH-00, BR-xx.
  refs: z
    .array(faqRefSchema)
    .min(1)
    .refine((codes) => new Set(codes).size === codes.length, 'refs: a code appears twice')
    .transform((codes) => [...codes].sort(compareFaqRefs))
    .optional(),
  question: z.string().min(1),
  // Every answer has text since the equipment question is out (Valentin,
  // 2026-12-23: "Das Equipment steht direkt darüber.").
  answer: z.string().refine((answer) => answer.trim() !== '', 'answer: empty'),
  // Question and labels are a draft Valentin has not approved yet: the question
  // carries the small "entwurf" mark. (A single draft paragraph of an answer
  // starts with "Entwurf: " instead, src/lib/answerBlocks.ts.)
  draft: z.boolean().optional(),
  // Line drawings beside sections of the answer: subheading → pieces
  // (src/components/EquipmentFigure.astro). The text stays in the left half.
  figures: z.record(z.string(), z.array(z.enum(EQUIPMENT_KINDS)).min(1)).optional(),
  // Valentin's own equipment, the inventory of the tool wall on the home page
  // (src/lib/tools.ts); the answer ends with a link to it. `width` and
  // `height` are his measures; each becomes a dimension line of the drawing.
  equipment: z
    .array(
      z.object({
        kind: z.enum(EQUIPMENT_KINDS),
        name: z.string().min(1),
        width: z.string().min(1).optional(),
        // Second plan measure, only in the title block (L × B × H of the toast
        // tin, Valentin 2026-12-23, answer 15); it is not drawn.
        depth: z.string().min(1).optional(),
        height: z.string().min(1).optional(),
        detail: z.string().min(1).optional(),
      }),
    )
    .min(1)
    .optional(),
});

// General questions, shown once on the home page (SPEC §9); recipe files only
// carry recipe-specific entries.
// Topic whose orientation questions carry no kind tag (FQ1).
const UNTAGGED_FAQ_TOPIC: (typeof GENERAL_FAQ_TOPICS)[number] = 'Erste Schritte';

const generalFaqSchema = z.object({
  entries: z
    .array(generalFaqEntrySchema)
    .min(1)
    .superRefine((entries, ctx) => {
      entries.forEach((entry, index) => {
        if ((entry.topic === UNTAGGED_FAQ_TOPIC) !== (entry.tag === undefined)) {
          ctx.addIssue({
            code: 'custom',
            path: [index, 'tag'],
            message: `tag: questions in "${UNTAGGED_FAQ_TOPIC}" have none, all others have one`,
          });
        }
      });
    }),
  // Texts are still a draft; remove once checked.
  draft: z.boolean(),
});

const generalFaq = defineCollection({
  loader: glob({ pattern: '*.md', base: FAQ_DIR }),
  schema: generalFaqSchema,
});

// Values per 100 g as display strings: "14,1 g". Round 7, block 49: every
// flour has a protein value (Valentin supplied the Luna e Terra ones).
const flourSchema = z.object({
  name: z.string().min(1),
  protein: z.string().min(1),
  // Kept in the data, never shown on the site (Valentin: values not reliable).
  fiber: z.string().min(1),
  // The italic line under the flour (Valentin's wording).
  description: z.string().min(1),
});

// The flours Valentin uses (one file, replaced as a whole when he updates it).
const floursSchema = z.object({
  draft: z.boolean(),
  intro: z.string().min(1),
  // One card per brand (round 5, block 22; round 7, block 49); `video` is the
  // media stem of the mill loop in public/media/, shown beside the brand's rows.
  groups: z
    .array(
      z.object({
        heading: z.string().min(1),
        video: z.string().min(1).optional(),
        flours: z.array(flourSchema).min(1),
      }),
    )
    .min(1),
  // Round 8, block 54: small print under the cards (was three `rules`).
  finePrint: z.string().min(1),
});

const flours = defineCollection({
  loader: glob({ pattern: '*.yaml', base: 'src/content/flours' }),
  schema: floursSchema,
});

const starter = defineCollection({
  loader: glob({ pattern: '*.md', base: STARTER_DIR }),
  schema: starterSchema,
});

export const collections = { recipes, starter, generalFaq, flours };
