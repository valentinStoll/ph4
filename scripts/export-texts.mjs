// Regenerates docs/TEXTE.md (every user-facing text, grouped by page, with status)
// from src/content, src/pages and the built dist/. Run `npm run build` first,
// then `npm run texte`. `yaml` is a transitive dependency (via Astro).
import { createRequire } from 'node:module';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = process.cwd();
const requireFromRoot = createRequire(join(ROOT, 'package.json'));
const YAML = requireFromRoot('yaml');

const fm = (path) => YAML.parse(readFileSync(path, 'utf8').split(/^---$/m)[1]);
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\u00a0/g, ' ')
    .replace(/[\u2060\u00ad\u200b]/g, '');
const strip = (s) =>
  decode(s.replace(/<br[^>]*>/g, ' / ').replace(/<[^>]+>/g, ''))
    .replace(/\s+/g, ' ')
    .trim();

const TODO = 'TODO(valentin)';
const F = 'fertig',
  E = 'Entwurf',
  T = 'TODO(valentin)',
  FB = 'fertig (bestätigen)';
const auto = (text, fallback = E) => (String(text).includes(TODO) ? T : fallback);

/** Every text, grouped by page: { title, intro?, rows: [ort, text, status] }. Also read by scripts/texte-durchsicht.mjs. */
export const groups = [];
let current;
const group = (title, intro) => {
  current = { title, intro, rows: [] };
  groups.push(current);
};
const row = (ort, text, status) => current.rows.push([ort, String(text), status]);
// FAQ answers: paragraphs split at blank lines, "### " lines are subheadings
// (same rule as src/lib/answerBlocks.ts).
const answerBlocks = (text) =>
  text
    .split(/\n\s*\n|\n(?=### )|(?<=^### .*)\n/m)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) =>
      part.startsWith('### ')
        ? { heading: true, text: part.slice(4).trim() }
        : { heading: false, text: part.replace(/\s*\n\s*/g, ' ') },
    );

const general = fm('src/content/faq/general.md');
const starter = fm('src/content/starter/st-00-starter.md');
const recipeFiles = readdirSync('src/content/recipes')
  .filter((f) => f.endsWith('.md'))
  .sort();
// Round 6, block 29: only published recipes are on the site (BR-08 is not).
const recipes = recipeFiles
  .map((file) => ({
    file,
    slug: file.replace(/\.md$/, ''),
    data: fm(join('src/content/recipes', file)),
  }))
  .filter(({ data }) => data.published);
const fmtNum = (n) => String(n).replace('.', ',');
const pos = (i) => String(i + 1).padStart(2, '0');
/** A note of some amounts only (noteFactors / factors): " (nur bei 1×, 1,5×, 2×)". */
const shownAt = (factors) =>
  factors ? ` (nur bei ${factors.map((factor) => `${fmtNum(factor)}×`).join(', ')})` : '';

// ---------- Überall ----------
group(
  'Überall',
  'Texte, die auf jeder Seite oder auf jeder Rezeptseite gleich sind. Sie stehen hier einmal und werden bei den einzelnen Seiten nicht wiederholt.',
);
row('Sprunglink (nur Tastatur) · BaseLayout.astro', 'Zum Inhalt', F);
row(
  'Browser-Tab und Link-Vorschau · Muster für alle Seiten außer der Startseite · BaseLayout.astro',
  '<Seitenname> · pH4',
  F,
);
row('Navigation · Wortmarke · MorphNav.astro', 'pH4', F);
row('Navigation · Wortmarke, vorgelesen · MorphNav.astro', 'pH4, zur Startseite', F);
row('Navigation · Bereich, vorgelesen · MorphNav.astro', 'Hauptnavigation', F);
row('Navigation · Knopf geschlossen · MorphNav.astro', 'rezepte / +', F);
row('Navigation · Knopf offen · morphNav.ts', 'schließen / ×', F);
row('Navigation · offenes Menü, vorgelesen · morphNav.ts', 'Rezepte', F);
row('Navigation · erster Eintrag · MorphNav.astro', 'Start', F);
row(
  'Navigation · weitere Einträge · MorphNav.astro',
  'Titel von Starter, Mehl und allen Rezepten (siehe dort)',
  F,
);
row('Navigation · Marke bei unveröffentlichten Rezepten · DraftTag.astro', 'entwurf', F);
row(
  'Navigation ohne JavaScript · Zusatz bei unveröffentlichten Rezepten · MorphNav.astro',
  '(entwurf)',
  F,
);
row('Fußzeile · Wortmarke · Footer.astro', 'pH4', F);
row('Fußzeile · Wortmarke, vorgelesen · Footer.astro', 'pH4, zur Startseite', F);
row('Fußzeile · Bereich, vorgelesen · Footer.astro', 'Rechtliches und Quellcode', F);
row('Fußzeile · Link 1 · Footer.astro', 'impressum', F);
row('Fußzeile · Link 2 · Footer.astro', 'datenschutz', F);
row('Fußzeile · Link 3 · Footer.astro', 'github', F);
// Z-05 (Valentin, 2026-12-22): the footer as the sheet's title block.
row(
  'Fußzeile · Schriftfeld · Feldnamen (Blätter wie Starter, Mehl, Rezepte) · Footer.astro',
  'blatt / titel / stand',
  E,
);
row(
  'Fußzeile · Schriftfeld · Inhalt auf einem Blatt · Footer.astro (aus lib/sheets.ts)',
  '‹Code› / ‹Titel› / ‹Stand wie am Anhänger›',
  F,
);
row(
  'Fußzeile · Schriftfeld · Startseite · Footer.astro',
  'blatt: Start / blätter: ‹Anzahl› / stand: ‹Monat des Builds›',
  E,
);
row(
  'Fußzeile · Schriftfeld · andere Seiten (Impressum, Datenschutz, 404) · Footer.astro',
  'blatt: – / titel: ‹Seitenname› / stand: ‹Monat des Builds›',
  E,
);
row('Fußzeile · Liste aller Blätter · Überschrift · Footer.astro', 'alle blätter', E);
row('Fußzeile · Liste aller Blätter, vorgelesen · Footer.astro', 'Alle Blätter', E);
row(
  'Fußzeile · Liste aller Blätter · Einträge · Footer.astro (aus lib/sheets.ts)',
  '‹Code› ‹Titel› je Blatt (Starter, Mehl, alle Rezepte)',
  F,
);
// N9-12: the ASCII title block in the page source and once in the console.
{
  const titleBlock = readFileSync('src/lib/sourceTitleBlock.ts', 'utf8');
  const labels = [
    ...titleBlock.slice(titleBlock.indexOf('const rows')).matchAll(/\['([a-zäöü]+)', /g),
  ].map((m) => m[1]);
  row(
    'Quelltext und Konsole · Schriftfeld · Feldnamen · sourceTitleBlock.ts',
    labels.join(' / '),
    E,
  );
  row(
    'Quelltext und Konsole · Schriftfeld · Zeile werkzeug · sourceTitleBlock.ts',
    /\['werkzeug', '([^']+)'\]/.exec(titleBlock)?.[1] ?? '',
    E,
  );
  row(
    'Quelltext und Konsole · Schriftfeld · code ohne Git · sourceTitleBlock.ts',
    /commitHash\(\) \|\| '([^']+)'/.exec(titleBlock)?.[1] ?? '',
    E,
  );
}
row('Fotoplatzhalter (Rezepte ohne Foto) · PhotoPlaceholder.astro', 'foto folgt', F);
row('Mehle · Mühlen-Video, Platzhalter ohne Datei · OriginVideo.astro', 'video folgt', F);
row(
  'Rezept · Handschrift-Notiz unter der Variantenbeschreibung, kurzer Pfeil auf die Beschreibung, Link zur Übersicht · lib/overviewNote.ts',
  'welches mehl für welches brot',
  F,
);
row(
  'Rezept-Foto · Hinweis bei Mehl-Varianten ohne eigenes Foto · rezepte/[slug].astro',
  'foto folgt',
  F,
);
row('Fragen · Markierung · Tag.astro (Inhalt aus den Fragen)', 'ging schief', F);
row('Fragen · Markierung · Tag.astro (Inhalt aus den Fragen)', 'abkürzung', F);
row('Fragen · Markierung · Tag.astro (Inhalt aus den Fragen)', 'faustregel', F);
row('Fragen · Aufklapp-Zeichen · FaqItem.astro', '+', F);
row('Rezeptseite · Hero · Marke bei unveröffentlichten Rezepten · DraftTag.astro', 'entwurf', F);
row(
  'Rezeptseite · Umschalter · Beschriftung Mehl (nur bei mehr als einer Mehl-Variante) · RecipeToggles.astro',
  'mehl',
  F,
);
row(
  'Rezeptseite · Arbeitsplan-Kopfzeile · Umschalter, Beschriftung Plan (nur bei mehr als einem Plan) · PlanToggle.astro',
  'plan',
  F,
);
row(
  'Rezeptseite · Seitenspalte, vorgelesen · rezepte/[slug].astro',
  'Stückliste und Schriftfeld',
  F,
);
row('Rezeptseite · Stückliste · Überschrift · PartsList.astro', 'Stückliste', F);
row(
  'Rezeptseite · Stückliste · Tabellenbeschriftung, vorgelesen · PartsList.astro',
  'Zutaten <Mehl-Variante>',
  F,
);
row(
  'Rezeptseite · Stückliste · Spaltenköpfe, vorgelesen · PartsList.astro',
  'Pos. / Menge / Zutat',
  F,
);
row('Rezeptseite · Stückliste · Knopf · PartsList.astro', 'andere menge', F);
row('Rezeptseite · Stückliste · Mengen-Auswahl, vorgelesen · PartsList.astro', 'Menge', F);
row('Rezeptseite · Stückliste · Faktoren · scaling.ts', '0,5× / 0,75× / 1× / 1,5× / 2×', F);
row(
  'Rezeptseite · Stückliste · Kopf je Faktor, Laib-Brote (0,5× / 0,75× / 1× / 1,5× / 2×) · scaling.ts › LOAF_YIELDS',
  'mini laib / kleiner laib / 1 laib / großer laib / 2 laibe',
  F,
);
row(
  'Rezeptseite · Stückliste · Kopf bei anderem Faktor, Form/Blech ohne eigene Wörter (zurzeit keins) · scaling.ts',
  '<Faktor> menge (z. B. 2× menge)',
  F,
);
row(
  'Rezeptseite · Stückliste · Fußzeile bei anderem Faktor, Form/Blech/Tuch · scaling.ts',
  'bei 1×: <Form>',
  F,
);
// Valentin, 2026-12-19: the tin line per factor (loaf tin, toast).
for (const [factor, hint] of [
  ['0,5× und 0,75×', 'kleinere form'],
  ['1,5×', 'größere form'],
  ['2×', '2 formen'],
])
  row(
    `Rezeptseite · Stückliste · Fußzeile Kastenform bei ${factor} · scaling.ts › TIN_HINTS`,
    hint,
    F,
  );
// Valentin round 7: the proofing-basket line per factor.
for (const [factor, hint] of [
  ['0,5×', 'kleinerer gärkorb'],
  ['0,75×', 'gärkorb oval 25 × 15 cm'],
  ['1,5×', 'größerer gärkorb'],
  ['2×', '2 gärkörbe'],
])
  row(
    `Rezeptseite · Stückliste · Fußzeile Gärkorb bei ${factor} · scaling.ts › BASKET_HINTS`,
    hint,
    F,
  );
row(
  'Rezeptseite · Stückliste · Standard-Ertrag, wenn das Rezept keinen eigenen nennt · scaling.ts',
  '1 laib',
  F,
);
row('Rezeptseite mobil · Stückliste-Leiste · PartsSheet.astro', 'Stückliste', F);
row('Rezeptseite mobil · Stückliste-Leiste · Zähler · scaling.ts', '<n> zutaten / 1 zutat', F);
row(
  'Rezeptseite mobil · Stückliste-Leiste · Faktor vor dem Zähler (nur bei anderem Faktor) · recipeControls.ts',
  '<Faktor> · (z. B. 2× · )',
  F,
);
row('Rezeptseite mobil · Stückliste-Leiste · Pfeil · PartsSheet.astro', '↑', F);
row(
  'Rezeptseite mobil · offene Stückliste · Kopf · PartsSheet.astro',
  'Stückliste / <Ertrag> · schließen ↓',
  F,
);
row('Rezeptseite · Schriftfeld · vorgelesen · TitleBlock.astro', 'Schriftfeld', F);
row(
  'Rezeptseite · Schriftfeld · Feldnamen · rezepte/[slug].astro',
  'objekt / blatt / plan / dauer / stand',
  F,
);
row('Rezeptseite · Krume · Beschriftung links · rezepte/[slug].astro', 'detail', F);
row('Rezeptseite · Arbeitsplan · Überschrift · rezepte/[slug].astro', 'Arbeitsplan', F);
row(
  'Rezeptseite · Arbeitsplan · Tabellenbeschriftung, vorgelesen · WorkPlan.astro',
  'Arbeitsplan „<Plan>“',
  F,
);
row(
  'Rezeptseite · Arbeitsplan · Spaltenköpfe · WorkPlan.astro',
  'phase / ag / arbeitsgang / dauer',
  F,
);
// Night build-in (Valentin, 2026-12-22): pictures in the head and the work plan.
row(
  'Rezeptseite · Maßblatt statt Laib-Foto (Laibe ohne Foto) · Ansichten · LoafSheet.astro',
  'von vorn, von oben, / von der seite',
  E,
);
row(
  'Rezeptseite · Maßblatt · vorgelesen · LoafSheet.astro',
  'Maßblatt: ‹Brot› von vorn, von oben und von der Seite gezeichnet, ‹etwa› ‹L› cm lang, ‹B› cm breit und ‹H› cm hoch',
  E,
);
row('Rezeptseite · Maßblatt · Hinweis · LoafSheet.astro', 'foto folgt', F);
{
  const recipePage = readFileSync('src/pages/rezepte/[slug].astro', 'utf8');
  const workPlanSource = readFileSync('src/components/WorkPlan.astro', 'utf8');
  row(
    'Rezeptseite · Krume ohne Foto · gezeichneter Film, vorgelesen · rezepte/[slug].astro',
    /draft text alternative of the crumb film\.\s*label:\s*'([^']+)'/.exec(recipePage)?.[1] ?? '',
    E,
  );
  row(
    'Rezeptseite · Arbeitsplan · Backschritt bei Laiben · Einschneide-Film, vorgelesen · WorkPlan.astro',
    /SCORING_FILM_LABEL =\s*'([^']+)'/.exec(workPlanSource)?.[1] ?? '',
    E,
  );
}
row(
  'Rezeptseite · Arbeitsplan · Lesezeichen je Schritt, vorgelesen · workPlanBookmark.ts',
  'lesezeichen: schritt ‹AG› / lesezeichen: schritt ‹AG›, erledigt',
  E,
);
row(
  'Rezeptseite · Arbeitsplan · Hinweis auf den Backmodus (nur Handy mit Touch) · WorkPlan.astro',
  'quer halten: backmodus',
  E,
);
row('Rezeptseite · Backmodus (Handy quer) · vorgelesen · BakeMode.astro', 'Backmodus: ‹Rezept›', E);
row(
  'Rezeptseite · Backmodus · Schritte, vorgelesen · BakeMode.astro',
  'Arbeitsschritte, einer je Bild',
  E,
);
row(
  'Rezeptseite · Backmodus · Schritt, vorgelesen · bakeMode.ts',
  'Schritt ‹n› von ‹m›, ‹Phase› / schritt ‹n› von ‹m›',
  E,
);
row('Rezeptseite · Backmodus · Mengen im Schritt · bakeMode.ts', 'kommt jetzt rein', E);
row('Rezeptseite · Backmodus · Dauer im Schritt · bakeMode.ts', 'dauer ‹Dauer›', E);
row('Rezeptseite · Backmodus · Leiste, vorgelesen · BakeMode.astro', 'Schritt wechseln', E);
row(
  'Rezeptseite · Backmodus · Knopf zurück (vorgelesen) · BakeMode.astro',
  '← / Schritt zurück',
  E,
);
row('Rezeptseite · Backmodus · Knopf vor · BakeMode.astro', 'weiter →', E);
row(
  'Rezeptseite · Backmodus · Bildschirm-Schalter (nur wo der Browser es kann) · bakeMode.ts',
  'bildschirm an lassen / bildschirm bleibt an',
  E,
);
row('Rezeptseite · Backmodus · Schließen · BakeMode.astro', 'zur seite', E);
row('Rezeptseite · Backmodus · Marke · DraftTag.astro', 'entwurf', F);
row(
  'Rezeptseite · Arbeitsplan · Backschritt · Zusatz bei 0,5× · site.ts › BAKE_TIME_HINTS',
  'TODO(valentin): backzeit grob 10–15 min kürzer · schätzung',
  T,
);
row(
  'Rezeptseite · Arbeitsplan · Backschritt · Zusatz bei 0,75× · site.ts › BAKE_TIME_HINTS',
  'TODO(valentin): backzeit etwas kürzer · schätzung',
  T,
);
row(
  'Rezeptseite · Arbeitsplan · Backschritt · Zusatz bei 1,5× · site.ts › BAKE_TIME_HINTS',
  'TODO(valentin): backzeit grob 10 min länger · schätzung',
  T,
);
row(
  'Rezeptseite · Arbeitsplan · Backschritt · Zusatz bei 2× · site.ts › BAKE_TIME_HINTS',
  'TODO(valentin): backzeit grob 15–20 min länger · schätzung',
  T,
);
row(
  'Rezeptseite · Arbeitsplan · Schlusssatz · site.ts › SITE_NOTES.closing',
  'Geh nach dem Teig, nicht nach der Uhr.',
  FB,
);
row('Rezeptseite · Zeitplan · Überschrift · rezepte/[slug].astro', 'Beispiel-Zeitplan', F);
row('Rezeptseite · Zeitplan · Ende der Leiste · ScheduleBarHorizontal.astro', 'genießen', F);
row('Rezeptseite · Zeitplan · Legende · ScheduleBar.astro', 'du', F);
row(
  'Rezeptseite · Zeitplan · Legende (nur die Arten, die im Plan vorkommen) · schedule.ts',
  'starter / teig / kühlschrank / ofen / auskühlen',
  F,
);
row(
  'Rezeptseite · Zeitplan mobil · Pfeil vor jedem Handgriff · ScheduleBarVertical.astro',
  '← <Handgriff>',
  F,
);
row(
  'Rezeptseite · Zeitplan · Platzhalter, solange ein Plan keinen Zeitplan hat · ScheduleBar.astro',
  'zeitplan folgt · TODO(valentin)',
  T,
);
row(
  'Rezeptseite · Zeitplan · vorgelesen · Titel · ScheduleBar.astro',
  'Beispiel-Zeitplan „<Plan>“',
  F,
);
row(
  'Rezeptseite · Zeitplan · vorgelesen · Start · ScheduleBar.astro',
  'Start als Beispiel: <Tag> <Uhrzeit> Uhr.',
  F,
);
row(
  'Rezeptseite · Zeitplan · vorgelesen · je Abschnitt · ScheduleBar.astro',
  '<Abschnitt>, <Dauer>: <Tag> <Uhrzeit> bis <Tag> <Uhrzeit>',
  F,
);
row(
  'Rezeptseite · Zeitplan · vorgelesen · letzter Abschnitt · ScheduleBar.astro',
  'danach: genießen',
  F,
);
row(
  'Rezeptseite · Zeitplan · vorgelesen · Liste der Handgriffe · ScheduleBar.astro',
  'Handgriffe: / <Tag> <Uhrzeit>: <Handgriff>',
  F,
);
row('Rezeptseite · Zeitplan · Tagesnamen · schedule.ts', 'vorabend / tag 1 / tag 2', F);
row('Rezeptseite · PDF-Bereich · Überschrift · rezepte/[slug].astro', 'Rezept zum Mitnehmen', F);
row(
  'Rezeptseite · PDF-Bereich · Text · rezepte/[slug].astro',
  'Stückliste und Ablauf auf einer Seite, zum Ausdrucken oder Aufhängen in der Küche.',
  E,
);
row('Rezeptseite · PDF-Bereich · Knopf · rezepte/[slug].astro', 'PDF laden', F);
// The recipe pages have no question list of their own any more (RecipeFaq.astro is
// gone); they link to the home page with "Noch Fragen? →" (see each recipe).

// ---------- Startseite ----------
group('Startseite');
row('Browser-Tab und Link-Vorschau · Titel · index.astro', 'pH4', F);
row(
  'Suchmaschinen und Link-Vorschau · Beschreibung · site.ts › META_DESCRIPTIONS.home',
  'Mein persönliches Sauerteig-Notizbuch. Wie ich backe, was ich gelernt habe und was dabei schiefgelaufen ist.',
  F,
);
row(
  'Link-Vorschau-Bild · Titel · site.ts › SITE_NOTES.ogDefault.title (auch für 404, Datenschutz)',
  'Sauerteig-Rezepte',
  FB,
);
row(
  'Link-Vorschau-Bild · Zeile · site.ts › SITE_NOTES.ogDefault.meta',
  'stückliste / arbeitsplan / zeitplan (je eine Zeile)',
  FB,
);
row('Link-Vorschau-Bild · Wortmarke · og/[slug].astro', 'pH4', F);
row('Wortmarke oben · index.astro', 'pH4', F);
row('Einleitung · Bereich, vorgelesen · HomeIntro.astro', 'Einleitung', F);
row(
  'Wortmarke · Randnotiz mit Pfeil · site.ts › HOME_INTRO.wordmarkNote',
  'pH4 steht für den pH-Wert von Sauerteig',
  F,
);
row(
  'Einleitung · Leitabsatz (groß) · site.ts › HOME_INTRO.lead',
  'pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. Hier zeige ich dir, wie ich meine Brote backe und was ich bisher in meiner Sauerteig-Journey gelernt habe, was bei mir schiefgelaufen ist und welches Equipment und Mehl ich selbst benutze.',
  F,
);
row(
  'Über pH4 · Absatz 1 · site.ts › ABOUT.intro',
  'pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. Hier zeige ich dir, wie ich meine Brote backe, was ich bisher in meiner Sauerteig-Journey gelernt habe, was bei mir schiefgelaufen ist und welches Equipment und Mehl ich selbst benutze.',
  F,
);
row(
  'Über pH4 · Absatz 2 · site.ts › ABOUT.intro',
  'Entstanden ist die Seite, weil ich meine selbst erprobten Rezepte festhalten und mit Freunden und Familie teilen wollte. Ich bekomme oft Fragen, wie genau ich vorgehe, was bei dem Thema auch absolut verständlich ist. Sobald man sich mit Sauerteig beschäftigt, wird man von allen Seiten mit Infos, Tipps und Rezepten erschlagen. So ging es mir am Anfang auch. Hier stehen jetzt all meine Kniffe und Tricks an einem Ort.',
  F,
);
row(
  'Über pH4 · Absatz 3 · site.ts › ABOUT.intro',
  'Außerdem ist die Seite nicht ganz uneigennützig entstanden, denn ich hatte es satt, ständig in meiner Galerie nach den richtigen Screenshots zu suchen. Jetzt reicht ein Blick auf die Seite und ich habe alle Rezepte direkt griffbereit.',
  F,
);
row('Über pH4 · Zwischenüberschrift · site.ts › ABOUT.subheading', 'Wie alles angefangen hat', F);
row(
  'Über pH4 · Absatz 4 · site.ts › ABOUT.story',
  'Die Motivation, mich mit Sauerteig zu beschäftigen, hatte einen ganz pragmatischen Grund. Ich war gerade in mein Auslandssemester in den Niederlanden gestartet und vom Brot aus dem Supermarkt dort enttäuscht. Außerdem habe ich eine neue Challenge gesucht, ein Hobby, in das ich einmal wieder richtig eintauchen kann. Da ich eh gerne koche (und obwohl Backen eigentlich gar nicht mein Ding ist), hat mich das traditionelle Bäckerhandwerk interessiert.',
  F,
);
row(
  'Über pH4 · Absatz 5 · site.ts › ABOUT.story',
  'Dazu kommt, dass ich mich gerne bewusst ernähre. Statt irgendeinem Industriebrot habe ich jetzt immer frisches, selbstgebackenes Brot zu Hause, das auch noch viel besser verträglich ist. Heute backe ich meistens ein- bis zweimal pro Woche, und das lässt sich super in den Alltag integrieren.',
  F,
);
row(
  'Über pH4 · Absatz 6 · site.ts › ABOUT.story',
  "Und ganz ehrlich, ich halte mich auch nicht immer ans Rezept oder an den Zeitplan, und es klappt trotzdem. Es ist wirklich nicht so deep. Probier's einfach aus.",
  F,
);
row(
  'Über pH4 · Foto von Valentin (src/assets/photos/valentin.jpg), bis dahin · DetailPhoto.astro',
  'foto folgt',
  F,
);
row(
  'Starter · Satz unter „Erst der Starter“ (aktiven kursiv) · site.ts › HOME_INTRO.starterLead',
  'Da sich hier alles um Sauerteig dreht, brauchen wir zuerst einen aktiven Starter.',
  F,
);
row(
  'Einleitung · Laib-Grafik, vorgelesen · OvenSpringLoaf.astro',
  'Gestippelte Grafik meines Laibs, der im Ofen aufgeht',
  F,
);
row(
  'Einleitung · Randnotiz am Laib (zwei Zeilen) · site.ts › SITE_NOTES.loafNote',
  'damit dein brot / genauso aufgeht',
  F,
);
row('Einleitung · Maßlinie unter dem Laib · HomeIntro.astro', 'ca. 25 × 20 cm', F);
row(
  'Einleitung · Maßlinie unter dem Laib, vorgelesen · HomeIntro.astro',
  'Laib etwa 25 cm lang und 20 cm breit',
  E,
);
row('Starter · Bereich, vorgelesen · index.astro', 'Starter', F);
row('Starter · Code · st-00-starter.md › code', 'ST-00', F);
row('Starter · Überschrift · index.astro', 'Erst der Starter', F);
// N2-01b (Valentin, 2026-12-22): the stippled jar; its alt text is new.
row(
  'Starter · Glas, vorgelesen · StarterJar.astro',
  'Gezeichnetes Glas mit Starter: Er geht nach dem Füttern auf das Doppelte auf und fällt wieder zusammen.',
  E,
);
starter.jarStages.forEach((s, i) =>
  row(
    `Starter · Glas-Stufe ${i + 1} (Zeit / Text) · st-00-starter.md › jarStages[${i}]`,
    `${s.time} / ${s.label}`,
    F,
  ),
);
row('Starter · Glas, Skala · StarterJar.astro', 'start / ×2', F);
row('Starter · Knopf (der einzige auf der Startseite) · index.astro', 'So füttere ich ihn', F);
row('Mehl · Überschrift · site.ts › FLOUR_PAGE.homeBlock.heading', 'Dann das Mehl', E);
row(
  'Mehl · Satz (mit Marke „entwurf“) · site.ts › FLOUR_PAGE.homeBlock.sentence',
  'Welche Mehle ich benutze, was ich daraus backe und welches Brot mit deinem Mehl geht.',
  E,
);
row('Mehl · Knopf zur Mehl-Seite · site.ts › FLOUR_PAGE.homeBlock.link', 'Alles zum Mehl', F);
row('Mehl · Tüten, vorgelesen · HomeFlourBlock.astro', 'Mehle im Mehl-Finder', E);
row(
  'Mehl · Tüten (je ein Link zum Mehl-Finder mit diesem Mehl) · flourMixes.ts',
  'Etiketten wie im Mehl-Finder (siehe Mehl)',
  F,
);
row('Rezepte · Überschrift · index.astro', 'Rezepte', F);
row('Über pH4 · Überschrift · index.astro', 'Über pH4', F);
row('Rezepte · Zähler · index.astro', `${recipes.length} brote`, F);
for (const { file, data } of recipes) {
  // Round 6, block 33: no plan or time on the home rows.
  row(
    `Rezepte · Zeile ${data.code} (Code / Name) · ${file} › code, title`,
    `${data.code} / ${data.title}`,
    F,
  );
  if (!data.published) row(`Rezepte · Zeile ${data.code} · Marke · DraftTag.astro`, 'entwurf', F);
}
// N8-01b + N8-02 (Valentin, 2026-12-22): the tool wall "Equipment" between
// recipes and questions. Labels from src/content/tools.ts (drafts); the
// sheets (Valentin's words, the pot rule, where a piece is used) from dist/.
const toolsSource = readFileSync('src/content/tools.ts', 'utf8');
const toolWallBlock = toolsSource.slice(toolsSource.indexOf('export const TOOL_WALL'));
// Top-level keys are indented by two spaces, the field names by four.
const toolWord = (key, indent = 2) =>
  new RegExp(`^ {${indent}}${key}: '([^']+)'`, 'm').exec(toolWallBlock)?.[1] ?? '';
row(
  'Equipment · Überschrift (auch Link in den Fragen) · tools.ts › TOOL_WALL.heading',
  toolWord('heading'),
  E,
);
row(
  'Equipment · Zeile neben der Überschrift · tools.ts › TOOL_WALL.kicker',
  toolWord('kicker').replace('{count}', '‹Anzahl›'),
  E,
);
row(
  'Equipment · Auswahl der Teile, vorgelesen · tools.ts › TOOL_WALL.choose',
  toolWord('choose'),
  E,
);
row('Equipment · Datenblatt, vorgelesen · ToolWall.astro', 'Datenblatt ‹Teil›', E);
row(
  'Equipment · Datenblatt · Feldnamen · tools.ts › TOOL_WALL.fields',
  ['piece', 'measures', 'detail', 'scale', 'view'].map((key) => toolWord(key, 4)).join(' / '),
  E,
);
row(
  'Equipment · Datenblatt · Maßstab (Desktop / Handy) · tools.ts › TOOL_WALL.scale, scalePhone',
  `${toolWord('scale')} / ${toolWord('scalePhone')}`,
  E,
);
row(
  'Equipment · Datenblatt · Ansicht beim Halbschnitt · tools.ts › TOOL_WALL.halfView',
  toolWord('halfView'),
  E,
);
row(
  'Equipment · Datenblatt · Zeile über den Rezepten · tools.ts › TOOL_WALL.usedIn',
  toolWord('usedIn'),
  E,
);
row(
  'Equipment · Datenblatt · Zusatz am Rezept (Topf bei der Focaccia) · tools.ts › TOOL_WALL.optional',
  toolWord('optional'),
  E,
);
row('Equipment · Datenblatt · ohne Rezept · tools.ts › TOOL_WALL.noUse', toolWord('noUse'), E);
row(
  'Equipment · Datenblatt · ohne eigenen Satz · tools.ts › TOOL_WALL.noWords',
  toolWord('noWords'),
  E,
);
row(
  'Equipment · Link am Ende der Equipment-Antworten · FaqItem.astro + tools.ts › TOOL_WALL.faqLink',
  `${toolWord('faqLink')}: ${toolWord('heading')} ↑`,
  E,
);
{
  const homeHtml = readFileSync('dist/index.html', 'utf8').replace(/<svg[\s\S]*?<\/svg>/g, '');
  for (const sheet of homeHtml.matchAll(
    /<section class="tool-wall__sheet"[^>]*aria-label="Datenblatt ([^"]+)"[\s\S]*?<\/section>/g,
  )) {
    const name = decode(sheet[1]);
    const at = `Equipment · Datenblatt „${name}“`;
    const fields = [...sheet[0].matchAll(/<dt[^>]*>([\s\S]*?)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/g)]
      .map((m) => `${strip(m[1])}: ${strip(m[2].replace(/<\/span>\s*<span/g, '</span> / <span'))}`)
      .join(' / ');
    row(`${at} · Schriftfeld · ToolWall.astro`, fields, E);
    const text = sheet[0].slice(sheet[0].indexOf('tool-wall__text'));
    const paragraphs = [...text.matchAll(/<p(?: [^>]*)?>([\s\S]*?)<\/p>/g)]
      .map((m) => strip(m[1]).replace(/\s*entwurf$/, ''))
      .filter((line) => line && line !== toolWord('usedIn') && line !== toolWord('noUse'));
    paragraphs.forEach((line, n) =>
      row(
        `${at} · Text ${n + 1} · lib/tools.ts (aus den Fragen) und tools.ts › TOOL_NOTES`,
        line,
        E,
      ),
    );
    const uses = [...text.matchAll(/<a class="tool-wall__use"[^>]*>([\s\S]*?)<\/a>/g)].map((m) =>
      strip(m[1].replace(/<\/span>/g, '</span> ')).replace(/\s+Schritt\s+/, ' · schritt '),
    );
    row(
      `${at} · gebraucht in (aus den Arbeitsplänen) · lib/tools.ts`,
      uses.length > 0 ? uses.join(' / ') : toolWord('noUse'),
      E,
    );
  }
}
row('Was ich gelernt habe · Überschrift · HomeLessons.astro', 'Was ich gelernt habe', F);
// N4-06 (Valentin, 2026-12-22): the register's first view.
row(
  'Was ich gelernt habe · Filter der Markierungen, vorgelesen · HomeLessons.astro',
  'Fragen filtern',
  E,
);
row('Was ich gelernt habe · Zähler je Thema · HomeLessons.astro', '‹n› fragen / 1 frage', E);
// Topics in the order of src/lib/faqTopics.ts (read as text, no TS import).
const TOPICS = [...readFileSync('src/lib/faqTopics.ts', 'utf8').matchAll(/^\s+'([^']+)',$/gm)].map(
  (match) => match[1],
);
for (const topic of TOPICS) {
  const entries = general.entries
    .map((entry, i) => ({ entry, i }))
    .filter(({ entry }) => entry.topic === topic);
  if (entries.length === 0) continue;
  row(`Was ich gelernt habe · Thema · Überschrift · general.md › topic`, topic, F);
  for (const { entry, i } of entries) {
    const at = `Was ich gelernt habe · Thema „${topic}“`;
    if (entry.tag) row(`${at} · Frage · Markierung · general.md › entries[${i}].tag`, entry.tag, F);
    row(
      `${at} · Frage · general.md › entries[${i}].question`,
      entry.question,
      auto(entry.question),
    );
    if (entry.answer) {
      answerBlocks(entry.answer).forEach((block, n) =>
        row(
          `${at} · Antwort ${block.heading ? 'Zwischenüberschrift' : 'Absatz'} ${n + 1} · general.md › entries[${i}].answer`,
          block.text,
          auto(entry.answer),
        ),
      );
    }
    // Valentin's own equipment: names, measures and details of the drawn sheet.
    (entry.equipment ?? []).forEach((piece, n) => {
      const where = `${at} · Equipment-Blatt · Teil ${n + 1}`;
      const path = `general.md › entries[${i}].equipment[${n}]`;
      row(`${where} · Name · ${path}.name`, piece.name, E);
      if (piece.width) row(`${where} · Maß (Breite) · ${path}.width`, piece.width, E);
      if (piece.height) row(`${where} · Maß (Höhe) · ${path}.height`, piece.height, E);
      if (piece.detail) row(`${where} · Zusatzzeile · ${path}.detail`, piece.detail, E);
    });
  }
}

// ---------- Starter ----------
group('Starter', 'Seite /starter/.');
row('Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro', `${starter.title} · pH4`, F);
row(
  'Suchmaschinen und Link-Vorschau · Beschreibung · site.ts › META_DESCRIPTIONS.starter',
  'Das Herz jedes Sauerteigs. So füttere und lagere ich meinen Starter und halte ihn ohne großen Aufwand fit.',
  F,
);
row(
  'Link-Vorschau-Bild · Code / Titel · st-00-starter.md › code, title',
  `${starter.code} / ${starter.title}`,
  F,
);
row(
  'Link-Vorschau-Bild · Zeile · og/[slug].astro',
  `${starter.code} · ${starter.feeding.ratio} · ${starter.feeding.schedule}`,
  E,
);
row('Hero · Code · st-00-starter.md › code', starter.code, F);
row('Hero · Titel · st-00-starter.md › title', starter.title, F);
row('Hero · Untertitel · st-00-starter.md › subtitle', starter.subtitle, auto(starter.subtitle, F));
row(
  'Glas · vorgelesen · StarterJar.astro',
  'Gezeichnetes Glas mit Starter: Er geht nach dem Füttern auf das Doppelte auf und fällt wieder zusammen.',
  E,
);
starter.jarStages.forEach((s, i) =>
  row(
    `Glas · Stufe ${i + 1} (Zeit / Text) · st-00-starter.md › jarStages[${i}]`,
    `${s.time} / ${s.label}`,
    F,
  ),
);
starter.jarStages.forEach(
  (s, i) =>
    s.note &&
    row(`Glas · Stufe ${i + 1} · Randnotiz · st-00-starter.md › jarStages[${i}].note`, s.note, F),
);
row('Glas · Skala · StarterJar.astro', 'start / ×2', F);
row('Seitenspalte · vorgelesen · starter.astro', 'Fütterung, Foto, Schriftfeld und Kultur', F);
row('Fütterung · Überschrift · starter.astro', 'Fütterung', F);
row(
  'Fütterung · Zeile 01 · starter.astro / st-00-starter.md › feeding.ratio',
  `Verhältnis / ${starter.feeding.ratio}`,
  F,
);
row(
  'Fütterung · Zeile 02 · starter.astro / st-00-starter.md › flour',
  `Mehl / ${starter.flour}`,
  F,
);
row(
  'Fütterung · Zeile 03 · starter.astro / st-00-starter.md › feeding.schedule',
  `Rhythmus / ${starter.feeding.schedule}`,
  F,
);
if (starter.feeding.storage) {
  row(
    'Fütterung · Zeile 04 · starter.astro / st-00-starter.md › feeding.storage',
    `Lagerung / ${starter.feeding.storage}`,
    F,
  );
}
if (starter.photo) {
  row(
    'Foto Starterglas · Beschriftung (Kasten / Text) · DetailPhoto.astro / st-00-starter.md › photo.caption',
    `detail / ${starter.photo.caption}`,
    F,
  );
  row(
    'Foto Starterglas · Alternativtext, vorgelesen · st-00-starter.md › photo.alt',
    starter.photo.alt,
    F,
  );
}
row('Schriftfeld · objekt (nur Desktop) · starter.astro', `objekt / ${starter.title}`, F);
row('Schriftfeld · blatt · starter.astro', `blatt / ${starter.code}`, F);
// Type plate and culture field (agent I3, 2026-12-22): the plate's kind and
// field names are Valentin's (2026-12-22: "sauerteigkultur weizen";
// "lagerung" statt "lager", ansonsten passt es"); flour and storage come from
// the list "Fütterung" above, the date is today's.
row('Typenschild · Art (zwei Zeilen) · TypePlate.astro › KIND', 'sauerteigkultur / weizen', F);
row(
  'Typenschild · Feldnamen · TypePlate.astro › FIELD_LABELS',
  'angesetzt / mehl / fütterung / lagerung',
  F,
);
// Valentin, 2026-12-22: the field "fütterung" says when, as a draft.
row(
  'Typenschild · Feld "fütterung" (zwei Zeilen) · TypePlate.astro › FEEDING',
  'vor dem backen, / sonst alle 5–7 tage',
  E,
);
row('Typenschild · vorgelesen · TypePlate.astro › DRAFT_NAME', `Typenschild ${starter.code}`, E);
row(
  'Kultur (Mikroskop-Bild) · Bildunterschrift · CultureField.astro › DRAFT_CAPTION',
  'Weizensauerteig unter dem Mikroskop, als Schema: Hefezellen und Milchsäurebakterien, ungefähr im echten Größenverhältnis.',
  E,
);
row('Hauptteil · Überschrift · starter.astro', 'So füttere ich ihn', F);
starter.sections.forEach((section, i) => {
  row(
    `Hauptteil · Abschnitt ${i + 1} · Überschrift · st-00-starter.md › sections[${i}].heading`,
    section.heading,
    auto(section.heading),
  );
  section.body.forEach((p, j) =>
    row(
      `Hauptteil · Abschnitt ${i + 1} · Absatz ${j + 1} · st-00-starter.md › sections[${i}].body[${j}]`,
      p,
      auto(p, F),
    ),
  );
  if (section.note) {
    row(
      `Hauptteil · Abschnitt ${i + 1} · Randnotiz (Pfeil auf die Mitte des Absatzes) · st-00-starter.md › sections[${i}].note`,
      section.note.text,
      F,
    );
  }
});
if (starter.feedGuide) {
  row('Merkhilfe · Überschrift · starter.astro', 'Merkhilfe', F);
  row('Merkhilfe · Spaltenköpfe · starter.astro', 'wann backen / fütterung / peak nach ca.', F);
  starter.feedGuide.forEach((r, i) =>
    row(
      `Merkhilfe · Zeile ${String(i + 1).padStart(2, '0')} · st-00-starter.md › feedGuide[${i}]`,
      `${r.when} / ${r.ratio} / ${r.peak}${r.unconfirmed ? ' (TODO(valentin): bestätigen)' : ''}`,
      r.unconfirmed ? T : F,
    ),
  );
  if (starter.feedGuideNote)
    row('Merkhilfe · Zeile darunter · st-00-starter.md › feedGuideNote', starter.feedGuideNote, F);
}
row('Knopf unten · starter.astro', 'Zu allen Rezepten', F);

// ---------- Flour page ----------
// Since 2026-12-21 "Alles zum Mehl" is the page /mehl/ (src/pages/mehl.astro).
group('Mehl', 'Seite /mehl/. Bis 2026-12-21 das Blatt „Alles zum Mehl“ auf der Startseite.');
row('Browser-Tab und Link-Vorschau · Titel · mehl.astro', 'Mehl · pH4', F);
row(
  'Suchmaschinen und Link-Vorschau · Beschreibung · site.ts › META_DESCRIPTIONS.mehl',
  'Woher meine Mehle kommen, welche Brote ich daraus backe und was du mit deinem Mehl heute backen kannst.',
  E,
);
row(
  'Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro',
  'MH-00 / Mehl / MH-00 / mühlen und marken / mehl-finder',
  E,
);
row('Navigation · Eintrag · MorphNav.astro', 'Mehl', F);
row('Kopf · Code · site.ts › FLOUR_PAGE.code', 'MH-00', E);
row('Kopf · Überschrift · site.ts › FLOUR_PAGE.title', 'Mehl', F);
row(
  'Kopf · Einleitung (mit Marke „entwurf“) · site.ts › FLOUR_PAGE.intro',
  'Vom Korn zum Brot. Woher meine Mehle kommen, was ich daraus backe und was du mit deinem Mehl heute backen kannst.',
  E,
);
row(
  'Kopf · Satz zum Eiweiß, nach der Einleitung (eine Marke „entwurf“ für beide) · site.ts › FLOUR_PAGE.protein',
  'Beim Mehl schaue ich vor allem auf den Eiweißgehalt, nicht auf die Type. Deshalb steht er bei jedem Mehl dabei.',
  E,
);
row('Kopf · Kapitelliste, vorgelesen · mehl.astro', 'Kapitel', E);
row(
  'Kopf · Kapitelliste (Nummer und Überschrift, je ein Link) · mehl.astro',
  '01 Woher meine Mehle kommen / 02 Was ich daraus backe / 03 Was kannst du heute backen?',
  E,
);
row(
  'Übergang Einleitung → 01 (Handschrift, mit Marke „entwurf“) · site.ts › FLOUR_PAGE.transitions.introToOrigin',
  'zuerst das mehl selbst: wo ich es kaufe',
  E,
);
row(
  'Kapitel 01 · Überschrift · site.ts › FLOUR_PAGE.chapters.origin.title',
  'Woher meine Mehle kommen',
  E,
);
row(
  'Kapitel 01 · Halbsatz (mit Marke „entwurf“) · site.ts › FLOUR_PAGE.chapters.origin.sub',
  'wo ich mein Mehl kaufe, jedes Mehl mit seinem Eiweiß und wofür ich es nehme',
  E,
);
// Chapter 01 "Woher meine Mehle kommen" (FlourTable.astro).
const flours = YAML.parse(readFileSync('src/content/flours/flours.yaml', 'utf8'));
{
  const fl = 'Mehle · flours.yaml';
  const st = flours.draft ? E : F;
  row(`${fl} › intro`, flours.intro, st);
  // Round 7, block 49: one card per brand, Valentin's lines verbatim.
  flours.groups.forEach((group, g) => {
    row(
      `${fl} › groups[${g}].heading (Karte${group.video ? ', mit Mühlenvideo' : ''})`,
      group.heading.toUpperCase(),
      F,
    );
    group.flours.forEach((flour, f) => {
      row(
        `${fl} › groups[${g}].flours[${f}] (Name / Eiweiß; Ballaststoffe nicht angezeigt)`,
        `${flour.name} / ${flour.protein} Eiweiß`,
        F,
      );
      row(`${fl} › groups[${g}].flours[${f}].description`, flour.description, F);
    });
  });
  row(`${fl} › finePrint (Kleingedrucktes unter den Karten)`, flours.finePrint, st);
  row(
    'Mehle · Notiz neben dem Mühlen-Video · FlourTable.astro',
    'hier wird das mehl noch ganz traditionell gemahlen',
    F,
  );
}
// Sieve drawing (agent I3, 2026-12-22): all words approved (point 6 "Die
// neuen Wörter passen."; 2026-12-22 "Die Wörter hatte ich freigegeben").
row(
  'Sieb-Zeichnung · Wörter · SieveDiagram.astro › PART_LABELS / sieveDiagram.ts',
  'mehlkörper / schale / keimling / gemahlen / fein gesiebt / grob gesiebt / ungesiebt',
  F,
);
// N2-03 (Valentin, 2026-12-22): the sieve film, since the evening in the
// head at the sieving ("Am besten passt sie oben, dort wo das mit den
// gesiebten Mehlen ist."), without the two words beside it.
row(
  'Kopf · Sieb-Film · vorgelesen · flour-page/SieveFilm.astro',
  'Gezeichnetes Sieb: Mehl fällt durch und bildet unten einen Hügel, die Kleie bleibt im Sieb.',
  E,
);
row(
  'Übergang 01 → 02 (Handschrift, mit Marke „entwurf“) · site.ts › FLOUR_PAGE.transitions.originToMenu',
  'aus diesen mehlen backe ich meine brote',
  E,
);
row(
  'Kapitel 02 · Überschrift · site.ts › FLOUR_PAGE.chapters.menu.title',
  'Was ich daraus backe',
  E,
);
row(
  'Kapitel 02 · Halbsatz (mit Marke „entwurf“) · site.ts › FLOUR_PAGE.chapters.menu.sub',
  'jede Mehlmischung mit dem Brot, das daraus wird, und wie es schmeckt',
  E,
);
// Round 7, block 41: one menu card per recipe (heading, then flour → bread
// name and Valentin's description per variant).
for (const { file, data } of recipes) {
  if (data.variants.length < 2) continue;
  row(
    `Mehl-Übersicht · Karte ${data.code} · Überschrift · ${file} › ${data.overviewTitle ? 'overviewTitle' : 'title'}`,
    (data.overviewTitle ?? data.title).toUpperCase(),
    F,
  );
  data.variants.forEach((v, i) => {
    row(
      `Mehl-Übersicht · ${data.code} „${v.label}“ · Mehl · ${file} › variants[${i}].flours`,
      v.flours ?? 'aus variantAxes',
      F,
    );
    row(
      `Mehl-Übersicht · ${data.code} „${v.label}“ · Beschreibung · ${file} › variants[${i}].taste`,
      v.taste ?? 'TODO(valentin): beschreibung',
      v.taste ? auto(v.taste, F) : T,
    );
  });
}
// Round 12, block 72: touch eye and photo overlay (screen-reader texts).
row(
  'Mehl-Übersicht · Augen-Symbol (Touch), vorgelesen · FlourOverview.astro',
  'Krume von <brot> ansehen',
  F,
);
row('Mehl-Übersicht · Foto-Overlay, Name (vorgelesen) · crumbOverlay.ts', 'Krume: <brot>', F);
row(
  'Mehl-Übersicht · Foto-Overlay, Foto (vorgelesen) · crumbOverlay.ts',
  'Anschnitt von <brot>',
  F,
);
row('Mehl-Übersicht · Foto-Overlay, X (vorgelesen) · FlourOverview.astro', 'Schließen', F);
row('Mehl-Übersicht · Foto-Overlay ohne Foto · PhotoPlaceholder.astro', 'foto folgt', F);
row(
  'Übergang 02 → 03 (Handschrift, mit Marke „entwurf“) · site.ts › FLOUR_PAGE.transitions.menuToFinder',
  'und was geht mit dem mehl, das bei dir im schrank steht?',
  E,
);
row(
  'Kapitel 03 · Überschrift · site.ts › FLOUR_PAGE.chapters.finder.title',
  'Was kannst du heute backen?',
  E,
);
row(
  'Kapitel 03 · Halbsatz (mit Marke „entwurf“) · site.ts › FLOUR_PAGE.chapters.finder.sub',
  'auswählen, welche Mehle zu Hause stehen, und sehen, welche Brote damit gehen',
  E,
);
// "Was kann ich heute backen?": version 05 built in (FlourFinder.astro,
// src/components/flour-finder/), replacing FlourPantry.astro (2026-12-20).
row('Mehl-Vorrat · Über den Tüten · FlourFinder.astro', 'ich habe zu hause', E);
row(
  'Mehl-Vorrat · Tüten, Etiketten (auch im Mehl-Block der Startseite) · flourMixes.ts',
  'T55/T65/550 S-Fit / 1050 / Weizenvollkorn / Dinkelvollkorn / Roggenvollkorn',
  F,
);
row(
  'Mehl-Vorrat · Zählzeile (vorgelesen) · FlourFinder.astro',
  'kann ich backen: <n> von <alle>',
  E,
);
row('Mehl-Vorrat · Variante geht nicht (vorgelesen) · FlourFinder.astro', 'fehlt: <mehle>', E);
row(
  'Mehl-Vorrat · Augen-Symbol (Touch), vorgelesen · BreadList.astro',
  'Foto von <brot> ansehen',
  E,
);
row('Mehl-Vorrat · Foto-Overlay, Foto (vorgelesen) · breadPhotoOverlay.ts', 'Foto: <brot>', E);
row('Mehl-Vorrat · Foto-Overlay, X (vorgelesen) · BreadList.astro', 'Schließen', E);
row('Mehl-Vorrat · Foto am Namen ohne Foto · PhotoPlaceholder.astro', 'foto folgt', F);

// ---------- Recipes ----------
const recipeHtml = (slug) => readFileSync(join('dist/rezepte', slug, 'index.html'), 'utf8');
for (const { file, slug, data } of recipes) {
  const html = recipeHtml(slug);
  const st = (text) => auto(text);
  group(
    `${data.code} ${data.title}`,
    `Seite /rezepte/${slug}/${data.published ? '' : ' (noch nicht veröffentlicht, Marke „entwurf“)'}. Quelle: ${file}.`,
  );
  row('Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro', `${data.title} · pH4`, F);
  row(
    `Suchmaschinen und Link-Vorschau · Beschreibung · ${file} › subtitle`,
    data.subtitle,
    st(data.subtitle),
  );
  const p0 = data.plans[0];
  row(
    'Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro',
    `${data.code} / ${data.title} / ${data.code} · ${p0.label.toLowerCase()} · ${p0.duration}`,
    F,
  );
  row(`Hero · Code · ${file} › code`, data.code, F);
  row(`Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · ${file} › title`, data.title, F);
  row(`Hero · Untertitel · ${file} › subtitle`, data.subtitle, st(data.subtitle));
  data.plans.forEach((plan) =>
    row(
      `Hero · Zeile unter dem Untertitel, Plan „${plan.label}“ · ${file} › plans.${plan.id}.duration`,
      data.plans.length === 1 ? `${plan.label} · ${plan.duration}` : plan.duration,
      E,
    ),
  );
  // Same rule as rezepte/[slug].astro: a recipe with its own yield label is no loaf.
  const isLoaf = data.loaf.yieldLabel === undefined;
  const shapeNoun = isLoaf ? 'Laib' : data.title;
  // Round 7, block 47: photos per variant (BR-01, BR-02), else the recipe
  // photos with a "foto folgt" tag, else the placeholder.
  const photosPerVariant = data.variants.some((v) => v.photo || v.crumbPhoto);
  if (photosPerVariant)
    data.variants.forEach((v) =>
      v.photo
        ? row('Hero · Foto, vorgelesen · rezepte/[slug].astro', `${data.title}, ${v.label}`, F)
        : row(
            `Hero · „${v.label}“ · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro`,
            'foto folgt',
            F,
          ),
    );
  else if (data.photos) {
    row(
      'Hero · Foto, vorgelesen · rezepte/[slug].astro',
      isLoaf ? `${data.title}, der ganze Laib` : data.title,
      F,
    );
    row('Hero · Hinweis am Foto (wird ersetzt) · rezepte/[slug].astro', 'foto folgt', F);
  } else row('Hero · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro', 'foto folgt', F);
  const L = fmtNum(data.loaf.lengthCm),
    W = fmtNum(data.loaf.widthCm);
  if (data.loaf.sizePlaceholder) {
    row(`Hero · Maßlinie · ${file} › loaf.sizePlaceholder`, 'TODO(valentin): maße', T);
    row(
      'Hero · Maßlinie, vorgelesen · rezepte/[slug].astro',
      `${shapeNoun}, TODO(valentin): maße`,
      T,
    );
  } else {
    // Same rule as rezepte/[slug].astro: "ca." and the height where given.
    const approx = data.loaf.sizeApprox ? 'ca. ' : '';
    const H = data.loaf.heightCm && fmtNum(data.loaf.heightCm);
    const sizeOf = data.loaf.sizeOf;
    const spoken = sizeOf ? sizeOf.charAt(0).toUpperCase() + sizeOf.slice(1) : shapeNoun;
    row(
      `Hero · Maßlinie · ${file} › loaf.lengthCm, loaf.widthCm`,
      [`${sizeOf ? `${sizeOf} ` : ''}${approx}${L} × ${W} cm`, H && `höhe ${approx}${H} cm`]
        .filter(Boolean)
        .join(', '),
      E,
    );
    row(
      'Hero · Maßlinie, vorgelesen · rezepte/[slug].astro',
      `${spoken} ${approx ? 'etwa ' : ''}${L} cm lang, ${W} cm breit${H ? ` und ${approx ? 'etwa ' : ''}${H} cm hoch` : ''}`,
      E,
    );
  }
  if (data.variantAxes)
    data.variantAxes.forEach((axis) =>
      axis.options.forEach((o, i) =>
        row(
          `Umschalter mehl „${axis.label}“ · Option ${i + 1} (Name / Mehle, Name ist Arbeitstitel) · ${file} › variantAxes.${axis.id}.options[${i}]`,
          `${o.label} / ${o.flours}`,
          E,
        ),
      ),
    );
  else if (data.variants.length > 1)
    data.variants.forEach((v, i) =>
      row(
        `Umschalter mehl · Option ${i + 1} (Name${v.flours ? ' / Mehle' : ''}, Name ist Arbeitstitel) · ${file} › variants[${i}].label${v.flours ? ', flours' : ''}`,
        v.flours ? `${v.label} / ${v.flours}` : v.label,
        v.flours ? E : st(v.label),
      ),
    );
  if (data.variants.length > 1)
    data.variants.forEach((v, i) => {
      // Round 6, block 36: every variant has a hint; without a note a TODO.
      row(
        `Mehl-Variante „${v.label}“ · Hinweis unter dem Umschalter · ${file} › variants[${i}].note`,
        v.note ?? 'TODO(valentin): hinweis zu dieser variante',
        v.note ? st(v.note) : T,
      );
    });
  if (data.variants.length === 1)
    row(
      `Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · ${file} › variants[0].label`,
      data.variants[0].label,
      st(data.variants[0].label),
    );
  if (data.plans.length > 1)
    data.plans.forEach((p, i) => {
      row(`Umschalter plan · Option ${i + 1} · ${file} › plans.${p.id}.label`, p.label, F);
      if (p.choiceNote)
        row(
          `Umschalter plan · Notiz bei Hover/Antippen${p.id === data.recommendedPlan ? ' (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro)' : ''} · ${file} › plans.${p.id}.choiceNote`,
          p.id === data.recommendedPlan ? `meine empfehlung / ${p.choiceNote}` : p.choiceNote,
          F,
        );
    });
  row(
    `Stückliste · Kopf rechts (Ertrag) · ${file} › loaf.yieldLabel`,
    data.loaf.yieldLabel ?? '1 laib',
    data.loaf.yieldLabel ? st(data.loaf.yieldLabel) : F,
  );
  if (data.loaf.scaledYields)
    row(
      `Stückliste · Kopf bei 0,5× / 0,75× / 1,5× / 2× · ${file} › loaf.scaledYields`,
      ['0.5', '0.75', '1.5', '2'].map((factor) => data.loaf.scaledYields[factor]).join(' / '),
      st(Object.values(data.loaf.scaledYields).join(' ')),
    );
  data.variants.forEach((v, vi) =>
    v.ingredients.forEach((ing, i) =>
      row(
        `Stückliste${data.variants.length > 1 ? ` „${v.label}“` : ''} · Pos. ${pos(i)} (Menge / Zutat) · ${file} › variants[${vi}].ingredients[${i}]`,
        `${fmtNum(ing.amount)} ${ing.unit} / ${ing.name}`,
        st(ing.name),
      ),
    ),
  );
  row(
    `Stückliste · Fußzeile (Gärkorb/Form) · ${file} › loaf.basket`,
    data.loaf.basket,
    st(data.loaf.basket),
  );
  data.plans.forEach((p) => {
    row(
      `Schriftfeld · plan, nur Desktop („${p.label}“) · ${file} › plans.${p.id}.label`,
      p.label,
      F,
    );
    row(
      `Schriftfeld · dauer, nur Desktop („${p.label}“) · ${file} › plans.${p.id}.duration`,
      p.duration,
      E,
    );
  });
  const stand = /<dt[^>]*>stand<\/dt>\s*<dd[^>]*>([^<]*)</.exec(html)?.[1];
  row(
    'Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts',
    decode(stand ?? '?'),
    F,
  );
  if (photosPerVariant)
    data.variants.forEach((v) =>
      v.crumbPhoto
        ? row(
            `Krume · „${v.label}“ · Foto, vorgelesen · rezepte/[slug].astro`,
            `Anschnitt von ${data.title}`,
            F,
          )
        : row(
            `Krume · „${v.label}“ · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro`,
            'foto folgt',
            F,
          ),
    );
  else if (data.photos) {
    row('Krume · Foto, vorgelesen · rezepte/[slug].astro', `Anschnitt von ${data.title}`, F);
    row('Krume · Hinweis am Foto (wird ersetzt) · DetailPhoto.astro', 'foto folgt', F);
  } else row('Krume · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro', 'foto folgt', F);
  // Mirrors src/lib/crumbCaption.ts (round 12, block 75).
  {
    const title = data.title.toLowerCase();
    const preposition = ['focaccia', 'ciabatta'].includes(title) ? 'von der' : 'vom';
    if (data.variants.length === 1)
      row(
        'Krume · Bildunterschrift rechts · rezepte/[slug].astro',
        `krume ${preposition} ${title}`,
        F,
      );
    else
      data.variants.forEach((v) =>
        row(
          `Krume · „${v.label}“ · Bildunterschrift rechts · rezepte/[slug].astro`,
          data.variantAxes
            ? `krume ${preposition} ${title}, ${v.label.toLowerCase()}`
            : `krume vom ${v.label.toLowerCase()}`,
          F,
        ),
      );
  }
  // Work plan
  data.plans.forEach((plan) => {
    let lastPhase;
    plan.steps.forEach((step, i) => {
      const no = String((i + 1) * 10).padStart(3, '0');
      const base = `Arbeitsplan „${plan.label}“ · ${no}`;
      const src = `${file} › plans.${plan.id}.steps[${i}]`;
      if (step.phase !== lastPhase)
        row(`Arbeitsplan „${plan.label}“ · Phase ab ${no} · ${src}.phase`, step.phase, E);
      lastPhase = step.phase;
      row(
        `${base} · Arbeitsgang${step.bake && data.bakeTimeHint !== false ? ' (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“)' : ''} · ${src}.text`,
        step.text,
        st(step.text),
      );
      // A step whose wording follows the amount (the ciabatta's pieces).
      for (const [factor, text] of Object.entries(step.textByFactor ?? {}))
        row(
          `${base} · Arbeitsgang bei ${String(factor).replace('.', ',')}× · ${src}.textByFactor`,
          text,
          st(text),
        );
      if (step.duration) row(`${base} · Dauer · ${src}.duration`, step.duration, E);
      if (step.note)
        row(
          `${base} · Randnotiz${shownAt(step.noteFactors)} · ${src}.note`,
          step.note,
          st(step.note),
        );
      // Round 5, block 19: a second note on the same step (some flours only).
      if (step.extraNote)
        row(
          `${base} · zweite Randnotiz${step.extraNote.variants ? ` (nur bei ${step.extraNote.variants.join(', ')})` : ''} · ${src}.extraNote`,
          step.extraNote.text,
          st(step.extraNote.text),
        );
    });
  });
  // Schedule
  const figures = html.split('data-schedule').slice(1);
  data.plans.forEach((plan) => {
    const sched = plan.schedule;
    const src = `${file} › plans.${plan.id}.schedule`;
    if (!sched.segments.length) {
      row(`Zeitplan „${plan.label}“ · Platzhalter`, 'zeitplan folgt · TODO(valentin)', T);
      return;
    }
    const fig = figures.find((f) => f.includes(`data-plan="${plan.id}"`)) ?? '';
    const days = [...fig.matchAll(/schedule__day-label[^>]*>([^<]*)</g)].map((m) => decode(m[1]));
    row(
      `Zeitplan „${plan.label}“ · Tagesnamen unter der Leiste (aus dem Start ${sched.start.day} ${sched.start.clock}) · ${src}.start`,
      [...new Set(days)].join(' / '),
      F,
    );
    sched.segments.forEach((s, i) =>
      row(
        `Zeitplan „${plan.label}“ · Abschnitt ${i + 1} (Name / Dauer) · ${src}.segments[${i}]`,
        `${s.label} / ${s.duration}`,
        E,
      ),
    );
    sched.notes.forEach((n, i) =>
      row(
        `Zeitplan „${plan.label}“ · Handgriff ${i + 1}${shownAt(n.factors)} · ${src}.notes[${i}]`,
        n.text,
        st(n.text),
      ),
    );
  });
  row(
    'PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro',
    `Vorschau: erste Seite des Rezept-PDFs ${data.title}`,
    F,
  );
  row(
    'Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro',
    '? / Noch Fragen? →',
    F,
  );
}

// ---------- PDF ----------
group(
  'PDF',
  'Das Rezept-PDF (ein A4-Blatt, das Zeichnungsblatt der Nachtrunde N6-A; Valentin, 2026-12-22: „Zeichnungsblatt A übernehmen, nur diese eine Version“). Pro Rezept gibt es ein Blatt je Mehl, Plan und Menge (0,5×, 0,75×, 1×, 1,5×, 2×); alle Blätter entstehen aus denselben Daten wie die Rezeptseite. Oben der Name des Brotes (bei Rezepten mit benannten Varianten der Name der Variante, z. B. „Pain de Campagne“), darunter der Untertitel. Links der Arbeitsplan als Tabelle: Phase, Arbeitsgang-Nummer, die kurze PDF-Zeile („pdf“ im Rezept) und die Dauer, dazu die Randnotizen in der Hand, so viele wie auf das Blatt passen (von oben). Rechts die Brotzeichnung mit Maß, die Stückliste, ein Feld „notizen“ aus Millimeterpapier und das Schriftfeld. Unten der Beispiel-Zeitplan. Unten steht pro Rezept das Standard-Blatt (erstes Mehl, erster Plan, 1×).',
);
row('Allgemein · Dateititel · pdf/[sheet].astro', '<Brotname> (PDF) · pH4', F);
row('Allgemein · Wortmarke im Schriftfeld · DrawingSheet.astro', 'pH4', F);
row('Allgemein · Arbeitsplan · Überschrift · DrawingSheet.astro', 'Arbeitsplan', F);
row(
  'Allgemein · Arbeitsplan · Spaltenköpfe · DrawingSheet.astro',
  'phase / ag / arbeitsgang / dauer',
  E,
);
row('Allgemein · Stückliste · Überschrift · DrawingSheet.astro', 'Stückliste', F);
row('Allgemein · Feld für eigene Notizen · DrawingSheet.astro', 'notizen', E);
row(
  'Allgemein · Schriftfeld · Feldnamen · DrawingSheet.astro (mehl nur bei Rezepten mit Mehl-Auswahl wie BR-02)',
  'objekt / blatt / stand / mehl / plan / dauer / menge',
  E,
);
row('Allgemein · Zeitplan · Überschrift · DrawingSheet.astro', 'beispiel-zeitplan', F);
row(
  'Allgemein · Schlusssatz (klein geschrieben) · site.ts › SITE_NOTES.closing',
  'geh nach dem teig, nicht nach der uhr.',
  FB,
);
row('Allgemein · Unterschrift · DrawingSheet.astro', '– Valentin, <MM/JJ>', F);
for (const { file, slug, data } of recipes) {
  const html = readFileSync(join('dist/pdf', slug, 'index.html'), 'utf8').replace(
    /<style[\s\S]*?<\/style>/g,
    '',
  );
  const field = (pattern) => (pattern.exec(html)?.[1] ?? '').trim();
  const title = strip(field(/<div class="za__title"[^>]*>([\s\S]*?)<\/div>/));
  const subtitle = strip(field(/<div class="za__subtitle"[^>]*>([\s\S]*?)<\/div>/));
  const sig = strip(field(/za__signature"[^>]*>([\s\S]*?)<\/div>/));
  const fields = [
    ...html.matchAll(
      /<span class="za__field-label"[^>]*>([^<]*)<\/span>\s*<span class="za__field-value"[^>]*>([^<]*)</g,
    ),
  ].map((m) => `${decode(m[1])}: ${decode(m[2])}`);
  const steps = [
    ...html.matchAll(
      /<span class="za__phase"[^>]*>([^<]*)<\/span>\s*<span class="za__number"[^>]*>([^<]*)<\/span>\s*<span class="za__text"[^>]*>([\s\S]*?)<\/span>\s*<span class="za__duration"[^>]*>([^<]*)<\/span>/g,
    ),
  ].map((m) => ({
    phase: decode(m[1]).trim(),
    number: decode(m[2]),
    text: strip(m[3]),
    duration: decode(m[4]).trim(),
  }));
  const notes = [...html.matchAll(/<span class="za__note"[^>]*>([\s\S]*?)<\/div>\s*<\/span>/g)].map(
    (m) => strip(m[1]),
  );
  const plan = data.plans[0];
  const P = `${data.code} ${data.title} („${plan.label}“, 1×)`;
  const S = ` · pdf/[sheet].astro aus ${file}`;
  row(`${P} · Code / Name des Brotes${S}`, `${data.code} / ${title}`, F);
  row(`${P} · Untertitel${S}`, subtitle, auto(subtitle, F));
  // The default sheet shows the default variant (src/lib/recipes.ts getDefaultVariant).
  const defaultVariant =
    (data.variantAxes &&
      data.variants.find((v) =>
        data.variantAxes.every((axis) => v.axes?.[axis.id] === axis.options[0]?.id),
      )) ||
    data.variants[0];
  defaultVariant.ingredients.forEach((ing, i) =>
    row(
      `${P} · Stückliste · Zeile ${pos(i)} (Zutat / Menge)${S}`,
      `${ing.name} / ${fmtNum(ing.amount)} ${ing.unit}`,
      auto(ing.name),
    ),
  );
  row(`${P} · Schriftfeld${S}`, fields.join(' / '), E);
  steps.forEach((step) => {
    if (step.phase) row(`${P} · Phase ab Arbeitsgang ${step.number}${S}`, step.phase, E);
    const text = step.duration ? `${step.text} (${step.duration})` : step.text;
    row(`${P} · Arbeitsgang ${step.number}${S}`, text, auto(text));
  });
  notes.forEach((note, i) => row(`${P} · Randnotiz ${i + 1}${S}`, note, auto(note)));
  row(`${P} · Unterschrift${S}`, sig, F);
}

// ---------- 404 ----------
group('404', 'Seite für Adressen, die es nicht gibt.');
row('Browser-Tab · 404.astro', 'Seite nicht gefunden · pH4', F);
row('Beschreibung · 404.astro', 'Diese Seite gibt es nicht.', F);
row('Große Zahl · 404.astro', '404', F);
row('Überschrift · site.ts › SITE_NOTES.notFound.title', 'Diese Seite ist nicht aufgegangen.', FB);
row(
  'Text · site.ts › SITE_NOTES.notFound.lead',
  'Passiert mir auch manchmal. Alle Rezepte, die funktionieren, findest du auf der Startseite.',
  FB,
);
row('Knopf · site.ts › SITE_NOTES.notFound.button', 'Zu allen Rezepten', FB);
// N4-09 (Valentin, 2026-12-22): "soll und ist", the loaf under the outline it should have had.
row('Zeichnung · Maß links (gestrichelter Umriss) · 404.astro', 'soll', E);
row('Zeichnung · Maß rechts (der flache Laib) · 404.astro', 'ist', E);

// ---------- Legal ----------
const legal = (file) => {
  const src = readFileSync(`src/pages/${file}`, 'utf8');
  const head = /title="([^"]+)"\s+description="([^"]+)"/.exec(src);
  row(`Browser-Tab · ${file}`, `${head[1]} · pH4`, F);
  row(`Beschreibung · ${file}`, head[2], F);
  // Legal heroes have no subtitle (B-093).
  const hero = /code="([^"]+)"\s+title="([^"]+)"/.exec(src);
  row(`Hero · Code · ${file}`, hero[1], F);
  row(`Hero · Titel · ${file}`, hero[2], F);
  for (const m of src.matchAll(
    /<LegalSection id="[^"]+" title="([^"]+)">([\s\S]*?)<\/LegalSection>/g,
  )) {
    row(`Abschnitt „${m[1]}“ · Überschrift · ${file}`, m[1], F);
    // One row per paragraph (go-live, agent L); status as before: Entwurf unless TODO.
    const paragraphs = [...m[2].matchAll(/<p>([\s\S]*?)<\/p>/g)].map((p) => p[1]);
    paragraphs.forEach((raw, index) => {
      const body = strip(
        raw
          .replace(/\{' '\}/g, ' ')
          // The address sentence shows once CONTACT_EMAIL (src/config.ts) is set.
          .replace(/\{\s*CONTACT_EMAIL && \(?\s*<>([\s\S]*?)<\/>\s*\)?\s*\}/g, '$1')
          .replace(
            /\{\s*addressImage && \(\s*<>([\s\S]*?)<\/>\s*\)\s*\}/g,
            '(nur mit Anschrift-Bild:) $1',
          )
          .replace(/\{CONTACT_EMAIL\}/g, 'TODO(valentin): E-Mail-Adresse'),
      );
      const where = paragraphs.length > 1 ? ` · Absatz ${index + 1}` : '';
      row(`Abschnitt „${m[1]}“ · Text${where} · ${file}`, body, auto(body));
    });
  }
};
group(
  'Impressum',
  'Seite /impressum/ (noindex). Seit N8-08 (Valentin, 2026-12-22) stehen die Angaben in einem Schriftfeld, ein Feld je Angabe. Das Feld „anschrift“ steht nur, wenn es das Anschrift-Bild gibt. Ohne Mailadresse steht im Feld „kontakt“ Absatz 2 statt Absatz 1.',
);
{
  const file = 'impressum.astro';
  const src = readFileSync(`src/pages/${file}`, 'utf8');
  const head = /title="([^"]+)"\s+description="([^"]+)"/.exec(src);
  row(`Browser-Tab · ${file}`, `${head[1]} · pH4`, F);
  row(`Beschreibung · ${file}`, head[2], F);
  const hero = /code="([^"]+)"\s+title="([^"]+)"/.exec(src);
  row(`Hero · Code · ${file}`, hero[1], F);
  row(`Hero · Titel · ${file}`, hero[2], F);
  const fields = [
    ...src.matchAll(
      /<div class="imprint-block__field">\s*<dt>([^<]+)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>\s*<\/div>/g,
    ),
  ];
  for (const [, label, body] of fields) {
    const name = label.trim();
    row(`Schriftfeld „${name}“ · Feldname · ${file}`, name, E);
    if (/<img/.test(body)) {
      row(
        `Schriftfeld „${name}“ · Inhalt · ${file}`,
        '(nur mit Anschrift-Bild:) Anschrift als Bild, Alternativtext siehe unten',
        F,
      );
      continue;
    }
    // The contact field: with CONTACT_EMAIL (src/config.ts) paragraph 1, without it paragraph 2.
    const split =
      /\{CONTACT_EMAIL \?\s*\(\s*<>([\s\S]*?)<\/>\s*\)\s*:\s*\(\s*<>([\s\S]*?)<\/>\s*\)\s*\}/.exec(
        body,
      );
    const paragraphs = split ? [split[1], split[2]] : [body];
    paragraphs.forEach((raw, index) => {
      const text = strip(
        raw
          .replace(/<DraftTag \/>/g, '')
          .replace(/\{' '\}/g, ' ')
          .replace(
            /\{\s*addressImage && \(\s*<>([\s\S]*?)<\/>\s*\)\s*\}/g,
            '(nur mit Anschrift-Bild:) $1',
          )
          .replace(/\{CONTACT_EMAIL\}/g, 'TODO(valentin): E-Mail-Adresse'),
      );
      const where = paragraphs.length > 1 ? ` · Absatz ${index + 1}` : '';
      row(`Schriftfeld „${name}“ · Inhalt${where} · ${file}`, text, auto(text));
    });
  }
}
row(
  'Anschrift als Bild · Alternativtext · config.ts › IMPRINT_ADDRESS_ALT',
  /IMPRINT_ADDRESS_ALT = '([^']+)'/.exec(readFileSync('src/config.ts', 'utf8'))[1],
  E,
);
group('Datenschutz', 'Seite /datenschutz/.');
legal('datenschutz.astro');
// N4-08 (Valentin, 2026-12-22, checked true): three stencil zeros before the first section.
for (const [index, fact] of [
  ...(
    /ZERO_FACTS = \[([^\]]+)\]/.exec(readFileSync('src/pages/datenschutz.astro', 'utf8'))?.[1] ?? ''
  ).matchAll(/'([^']+)'/g),
].entries())
  row(`Dreimal null · ${index + 1} · datenschutz.astro › ZERO_FACTS`, `0 / ${fact[1]}`, E);

// ---------- Output ----------
// Only when run directly (`npm run texte`); scripts/texte-durchsicht.mjs imports `groups`.
if (process.argv[1] === fileURLToPath(import.meta.url)) writeTextsDoc();

function writeTextsDoc() {
  const esc = (s) =>
    s.replace(/\\/g, '\\\\').replace(/\|/g, '\\|').replace(/</g, '‹').replace(/>/g, '›');
  const all = groups.flatMap((g) => g.rows);
  const count = (s) => all.filter((r) => r[2].startsWith(s)).length;
  const out = [];
  out.push('# Texte der Seite');
  out.push('');
  out.push(
    'Alle Texte, die auf pH4 zu sehen sind oder vorgelesen werden, nach Seiten sortiert. Zum Durchlesen und Umschreiben; geändert wird weiterhin in den Quelldateien. Die Datei steht jeweils im letzten Teil der Spalte „Ort/Feld“ (nach dem letzten „·“), bei Inhaltsdateien mit dem Feld dahinter (nach „›“).',
  );
  out.push('');
  out.push(
    `Stand: ${new Date().toISOString().slice(0, 10)}. Gesamt: **${all.length} Texte**, davon **${count('fertig')} fertig**, **${count('Entwurf')} Entwurf**, **${count('TODO')} TODO(valentin)**.`,
  );
  out.push('');
  out.push('## So ist die Liste zu lesen');
  out.push('');
  out.push(
    '- **fertig**: abgestimmt, aus SPEC oder Mockup, oder eine neutrale Beschriftung (Knöpfe, Spaltenköpfe, vorgelesene Bezeichnungen). „fertig (bestätigen)“ heißt: aus dem Mockup übernommen, im Code aber noch als „bitte bestätigen“ markiert. Zählt als fertig.',
  );
  out.push(
    '- **Entwurf**: Text steht, ist aber noch nicht von dir freigegeben. Dazu gehört alles aus Rezepten und Startertext, die als Entwurf markiert sind (alle acht Rezepte sind es zurzeit), Texte mit „Entwurf:“ davor und neutrale Sätze, die Claude ohne Vorlage geschrieben hat.',
  );
  out.push('- **TODO(valentin)**: Platzhalter, hier fehlt dein Text.');
  out.push('');
  out.push('Weitere Hinweise:');
  out.push('');
  out.push(
    '- Steht in „Aktueller Text“ ein „ / “, sind das Teile, die getrennt angezeigt werden (z. B. Menge und Zutat in zwei Spalten, oder zwei Zeilen).',
  );
  out.push('- Spitze Klammern wie ‹Plan› sind Stellen, die automatisch gefüllt werden.');
  out.push('- „vorgelesen“ heißt: nur für Screenreader, nicht sichtbar.');
  out.push(
    '- Groß- und Kleinschreibung wie in der Quelle. Manche Stellen zeigt die Seite per Gestaltung in Großbuchstaben oder klein (z. B. die Mono-Zeilen).',
  );
  out.push(
    '- Rezepte, die noch nicht veröffentlicht sind, tragen auf der Seite die Marke „entwurf“ (siehe „Überall“).',
  );
  out.push('');
  for (const g of groups) {
    const c = (s) => g.rows.filter((r) => r[2].startsWith(s)).length;
    out.push(`## ${g.title}`);
    out.push('');
    if (g.intro) {
      out.push(g.intro);
      out.push('');
    }
    out.push(
      `${g.rows.length} Texte: ${c('fertig')} fertig, ${c('Entwurf')} Entwurf, ${c('TODO')} TODO(valentin).`,
    );
    out.push('');
    out.push('| Ort/Feld | Aktueller Text | Status |');
    out.push('| --- | --- | --- |');
    for (const [o, t, s] of g.rows) out.push(`| ${esc(o)} | ${esc(t)} | ${s} |`);
    out.push('');
  }
  writeFileSync('docs/TEXTE.md', out.join('\n'));
  console.log(
    'rows',
    all.length,
    'fertig',
    count('fertig'),
    'Entwurf',
    count('Entwurf'),
    'TODO',
    count('TODO'),
  );
}
