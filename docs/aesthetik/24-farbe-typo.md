# Ästhetik-Runde: Farbe und Typografie

Agent 24, Stand 2026-12-21. Vorschläge, nichts davon ist gebaut. Grundlage: `21-richtung.md` („Rohbau mit Protokoll“), `0-auftrag.md`, `docs/ideen/13-aesthetik.md`, SPEC §1, `src/styles/tokens.css`.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Kurz

- **Drei Themen:** 1 Rohbau (kühl, weiter gespreizt), 2 Rauch (warmes Greige, Ton in Ton), 3 Gusseisen (dunkle Wand, Papier als Licht, Krustenton statt Blau).
- **Neun Schrift-Vorschläge**, jeder in a, b, c.
- **Meine Empfehlung:** Thema 1 als Grundlage, dazu Typo 1b, 2b, 3a, 4a, 5a, 7a. Thema 3 ist das stärkste Bild, kostet aber am meisten Umbau.
- **Skizzenblätter:** `.shots/aesthetik/24/` (nicht im Repo), bei 1512 und 390 px. Gerendert mit den echten Schriften, Texturen und Fotos der Seite aus einer Skizzen-Seite in der Arbeitskopie `ae-24` (`scratch24/mock.mjs`, `scratch24/typo.mjs`). Die Skizzen sind vereinfachte Nachbauten, keine Bildschirmfotos der Seite.

## Was ich gemessen habe

### Kontrast auf dem echten Beton

Agent 21 hat gegen den flachen Ton `#b7b5b0` gerechnet. Die Textur ist aber dunkler als ihr Ersatzton.

- Mittelwert von `concrete-a.jpg` und `concrete-b.jpg`: `#b3b2af`.
- Dunkelste Stellen (1. Perzentil der Pixel): `#a7a6a3`. Hellste (99. Perzentil): `#bcbbb9`.
- „Schlechtester Fall“ heißt unten immer: dunkle Schrift auf den dunkelsten Stellen, helle Schrift auf den hellsten.

| Heute | flach `#b7b5b0` (Agent 21) | Textur Mittel | Textur schlechtester Fall |
|---|---|---|---|
| Tinte `#111111` | 9,2 | 8,91 | 7,76 |
| Grau `#4a4845` | 4,45 | 4,30 | **3,74** |
| Bleistift `#3a3a3a` | 5,5 | 5,36 | 4,67 |
| Blau `#1a35c4` | 4,36 | 4,21 | **3,67** |

Das heißt: Die kleine graue Schrift und blaue Schrift auf Beton liegen heute deutlich unter 4,5 zu 1, nicht knapp. Alle drei Themen beheben das.

### Weitere Funde

- **Fokus auf Schwarz.** Die blauen Sucher-Ecken haben auf schwarzen Flächen nur 2,1 zu 1 (Stücklisten-Kopf, schwarzer Starter-Block am Handy). Gefordert sind 3 zu 1. Jedes Thema bekommt dafür ein eigenes Token `--focus-on-eisen`.
- **Das Millimeterpapier ist heller als `--paper`.** Mit Textur und weißer Lasur liegt es bei etwa `#f2f2ef`, `--paper` ist `#e9e7e2`. Die Seite hat also zwei Papiertöne.
- **Ausgegraut im Mehl-Teil.** Heute `--muted` mit 50 % Deckkraft, das ergibt etwa `#9a9894` auf Papier, 2,3 zu 1. Ausgegrautes ist von AA ausgenommen, soll aber lesbar bleiben. Die Themen setzen einen festen Ton mit mindestens 3 zu 1.
- **Farben außerhalb der Tokens.** Diese Werte stehen fest im Code und müssen für Themen zu Tokens werden: `#fff` im Zeitplan (`ScheduleBar.css`, `--chip-bg`), `rgba(17,17,17,…)` für weiche Linien und Schraffur (`PartsList`, `WorkPlan`, `ScheduleBar`), `rgba(26,53,196,.12)` als blaue Lasur (`RecipeToggles`, `PlanToggle`), das Weiß im Millimeterpapier (`base.css`), `#2e2e2e` im PDF, `THEME_COLOR` in `src/config.ts`, die Prägung am Logo (`index.astro`).
- **Ziffern.** `tabular-nums` steht nur in `BakersFields.astro` und `StepCarousel.astro`. Schibsted Grotesk hat Tabellenziffern, Big Shoulders Display und Stencil haben keine (die 1 ist halb so breit wie die 0). Martian Mono ist ohnehin gleich breit.

## Der Token-Satz

Jedes Thema setzt dieselben Tokens. Die ersten sieben gibt es heute, die anderen ersetzen feste Werte. Für Thema 3 braucht es zusätzlich die Trennung „auf der Wand“ und „auf dem Blatt“ (siehe dort).

| Token | Aufgabe | heute |
|---|---|---|
| `--concrete` | Wand, Ersatzton unter der Textur | `#b7b5b0` |
| `--concrete-tint` | neu: Farbe, die mit `background-blend-mode: multiply` über der Betontextur liegt | – (`#ffffff`) |
| `--paper` | flaches Papier, Menü, Karten | `#e9e7e2` |
| `--sheet` | Grundton unter dem Millimeterpapier | `#eceae4` |
| `--mm-wash`, `--mm-grid-fine`, `--mm-grid-bold` | neu: Lasur und Raster des Millimeterpapiers | Weiß 40 %, 55 %, 90 % |
| `--drawing-paper` | Papierton in Zeichnungen (deckt Linien ab) | folgt `--paper` |
| `--ink` | Schrift, Linien, Rahmen | `#111111` |
| `--muted` | zweite Schrift | `#4a4845` |
| `--pencil` | Notizen | `#3a3a3a` |
| `--pdf-pencil` | neu: Bleistift im PDF | `#2e2e2e` |
| `--accent` | die eine Farbe: messen und auswählen | `#1a35c4` |
| `--on-accent` | neu: Schrift auf Akzentfläche | `--paper` |
| `--accent-wash` | neu: Akzent-Lasur beim Überfahren | Blau 12 % |
| `--eisen` | neu: schwarze Flächen (Kopfzeilen, „detail“, Ofen im Zeitplan) | `--ink` |
| `--on-eisen`, `--on-eisen-muted` | neu: Schrift auf Schwarz | `--paper`, `--concrete` |
| `--rule-soft` | neu: weiche Zeilenlinie | Tinte 25 bis 35 % |
| `--fill` | neu: Grund der Zeitplan-Füllungen und Schilder | `#ffffff` |
| `--fill-ink`, `--hatch` | neu: Punkte und Schraffur im Zeitplan | Tinte, Tinte 55 % |
| `--greyed` | neu: das eine erlaubte Grau, „geht nicht“ im Mehl-Teil | `--muted` 50 % |
| `--focus`, `--focus-on-eisen` | neu: Sucher-Ecken | `--accent`, `--accent` |
| `--scrim` | neu: Abdunklung hinter Blatt und Menü | Tinte 35 % |
| `--emboss-light`, `--emboss-shade` | neu: Prägung am Logo | Weiß 55 %, Tinte 30 % |
| `THEME_COLOR` | Browserleiste (`src/config.ts`) | `#b7b5b0` |

**Zur Betontextur.** Die Themen färben die Textur, sie tauschen sie nicht: `background-color: var(--concrete-tint)` und `background-blend-mode: multiply` auf beiden Betonschichten. Multiplizieren kann nur abdunkeln, deshalb sind alle drei Wände dunkler als heute oder gleich hell. Die Struktur selbst (Korn, Fuge) ist Aufgabe von Agent 22.

**Zu Blau.** In allen Themen gilt die Regel von Agent 21: Der Akzent misst oder wählt aus. Als kleine Schrift steht er nie auf der Wand. Dort ist er Linie, Ecke, Fläche oder sehr große Schrift (Rezeptname beim Überfahren), dafür gelten 3 zu 1. Links, Werte und Mühlennamen werden Tinte. Ein Blau, das auf mittelgrauem Beton 4,5 zu 1 schafft, wäre Marineblau und kein Yves-Klein-Blau mehr.

## Thema 1: Rohbau

**In einem Satz:** Dieselben Stoffe, weiter auseinander: dunklere Wand, helleres Blatt, tieferes Schwarz.

### Begründung aus der Leitlinie

- „Brutalistisch“ heißt Stoff und Masse. Heute liegen Wand und Blatt bei 1,7 zu 1 und lesen sich als ein mittleres Grau. Hier sind es 2,3 zu 1, das Blatt liegt sichtbar auf der Wand.
- „Minimalistisch“: kein neuer Ton, kein neuer Stoff. Nur Abstand.
- „Im Kontrast dazu die Backkunst“: Die Wand bleibt kalt und neutral, das Foto bleibt das einzige Warme. Das ist die stärkste Wirkung der Seite und wird hier größer, nicht kleiner.
- Es ist das Thema, das die Richtung von Agent 21 am direktesten umsetzt.

### Tokens

| Token | Wert | Anmerkung |
|---|---|---|
| `--concrete` | `#9f9e9a` | Textur dunkelste Stellen `#94938f` |
| `--concrete-tint` | `#e3e2e0` | |
| `--paper` | `#f0eee9` | |
| `--sheet` | `#eceae4` | unverändert, dafür stärkere Lasur |
| `--mm-wash` / `-grid-fine` / `-grid-bold` | Weiß 62 % / 60 % / 95 % | Millimeterpapier wirkt wie etwa `#f7f6f3` |
| `--drawing-paper` | `#f0eee9` | |
| `--ink` | `#0a0a0a` | |
| `--muted` | `#2b2a28` | |
| `--pencil` | `#262626` | |
| `--pdf-pencil` | `#262626` | |
| `--accent` | `#152db0` | dasselbe Blau, einen Schritt tiefer |
| `--on-accent` | `#f0eee9` | |
| `--accent-wash` | `rgba(21,45,176,.12)` | |
| `--eisen` | `#0a0a0a` | |
| `--on-eisen` / `--on-eisen-muted` | `#f0eee9` / `#b9b7b2` | |
| `--rule-soft` | `rgba(10,10,10,.28)` auf Blatt, `.38` auf Wand | |
| `--fill` | `#ffffff` | |
| `--fill-ink` / `--hatch` | `#0a0a0a` / `rgba(10,10,10,.6)` | |
| `--greyed` | `#85837f` | fester Ton, keine Deckkraft |
| `--focus` / `--focus-on-eisen` | `#152db0` / `#f0eee9` | |
| `--scrim` | `rgba(10,10,10,.4)` | |
| `--emboss-light` / `-shade` | Weiß 50 % / `rgba(10,10,10,.34)` | |
| `THEME_COLOR` | `#9f9e9a` | |

### Tonumfang

| | heute | Rohbau |
|---|---|---|
| Blatt zu Wand | 1,72 | **2,31** |
| Millimeterpapier zu Wand | 1,89 | 2,48 |
| Wand zu Schwarz | 8,91 | 7,38 |
| Blatt zu Schwarz | 15,28 | 17,07 |

### Kontrast

| Paar | flach | schlechtester Fall | Soll |
|---|---|---|---|
| Fließtext, Tinte auf Wand | 7,38 | 6,44 | 4,5 |
| kleine Schrift, `--muted` auf Wand | 5,35 | 4,66 | 4,5 |
| Notiz, Bleistift auf Wand | 5,64 | 4,92 | 4,5 |
| Akzent auf Wand (Linie, Ecke, große Schrift) | 3,85 | 3,36 | 3 |
| Tinte auf Blatt / Millimeterpapier | 17,07 / 18,32 | – | 4,5 |
| `--muted` auf Blatt / Millimeterpapier | 12,37 / 13,27 | – | 4,5 |
| Akzent als Schrift auf Blatt / Millimeterpapier / Weiß | 8,90 / 9,55 / 10,32 | – | 4,5 |
| Schrift auf Akzentfläche | 8,90 | – | 4,5 |
| Schrift auf Schwarz | 17,07 | – | 4,5 |
| Fokus auf Wand / Blatt / Schwarz | 3,36 / 8,90 / 17,07 | – | 3 |
| Ausgegraut auf Blatt / Millimeterpapier | 3,26 / 3,50 | – | (3, freiwillig) |

### Fotos

- `thema-1-rohbau-start-1512.png`, `thema-1-rohbau-rezept-1512.png`, dazu `-390`.
- Das Laib-Foto mit seinem hellen, warmen Hintergrund hebt sich von der dunkleren Wand klarer ab als heute. Das Krumen-Foto mit grauem Hintergrund gewinnt am meisten: Heute verschwimmt sein Grau mit dem Beton, hier steht es als Fläche.
- Kein Filter, kein Schwarzweiß, kein Beschnitt.

### Risiken

- Der Unterschied zu heute ist deutlich, aber kein Schock. Wer einen neuen Auftritt erwartet, sieht „dasselbe, nur schärfer“. Das ist gewollt.
- Der Akzent auf der Wand liegt bei 3,36. Das reicht für Linie und große Schrift, ist aber die knappste Zahl des Themas. Eine noch dunklere Wand ginge nur mit noch tieferem Blau.
- `--muted` liegt nah an der Tinte. Es trägt kaum noch als zweite Stufe. Das passt zu „kleine Angaben in Tinte“ (Typo 1), nimmt aber eine Abstufung weg.
- Das hellere Papier zeigt das weiße Raster des Millimeterpapiers schwächer. Im Skizzenblatt ist es noch sichtbar.

## Thema 2: Rauch

**In einem Satz:** Ton in Ton aus warmem Greige und Rauchschwarz, Blau bleibt die einzige Farbe.

### Begründung aus der Leitlinie

- „Inspiration aus Mode“: Greige, Kalkputz, ungefärbtes Leinen. Die Wand ist nicht mehr Sichtbeton, sondern verputzt. Schwarz ist kein Reinschwarz, sondern Ruß (`#1b1815`).
- „Traditionelle Handwerkskunst“: Der Grund selbst trägt einen Hauch vom Stoff der Backstube (Leinen, Mehlstaub), ohne ein Bild davon zu zeigen.
- Das Blau steht auf warmem Grund kräftiger als auf Grau, weil es der Gegenton ist. Die Maßlinie wird dadurch technischer.
- Es ist die Gegenprobe zu Thema 1: Was passiert, wenn die Wand dem Brot entgegenkommt, statt Abstand zu halten?

### Tokens

| Token | Wert | Anmerkung |
|---|---|---|
| `--concrete` | `#aaa59a` | Textur dunkelste Stellen `#9f9a8f` |
| `--concrete-tint` | `#f2ece0` | |
| `--paper` | `#ede8de` | |
| `--sheet` | `#ece7db` | |
| `--mm-wash` / `-grid-fine` / `-grid-bold` | `rgba(253,249,240,.5)` / `rgba(255,252,245,.55)` / `rgba(255,252,245,.9)` | Millimeterpapier wirkt wie etwa `#f5f1e9` |
| `--drawing-paper` | `#ede8de` | |
| `--ink` | `#1b1815` | |
| `--muted` | `#34302a` | |
| `--pencil` | `#352f28` | |
| `--pdf-pencil` | `#352f28` | |
| `--accent` | `#1a35c4` | unverändert |
| `--on-accent` | `#f5f1e9` | |
| `--accent-wash` | `rgba(26,53,196,.12)` | |
| `--eisen` | `#1b1815` | |
| `--on-eisen` / `--on-eisen-muted` | `#ede8de` / `#beb7a9` | |
| `--rule-soft` | `rgba(27,24,21,.26)` auf Blatt, `.36` auf Wand | |
| `--fill` | `#fbf8f1` | kein Reinweiß |
| `--fill-ink` / `--hatch` | `#1b1815` / `rgba(27,24,21,.6)` | |
| `--greyed` | `#8a8377` | |
| `--focus` / `--focus-on-eisen` | `#1a35c4` / `#ede8de` | |
| `--scrim` | `rgba(27,24,21,.4)` | |
| `--emboss-light` / `-shade` | `rgba(255,252,245,.5)` / `rgba(27,24,21,.32)` | |
| `THEME_COLOR` | `#aaa59a` | |

### Tonumfang

| | heute | Rauch |
|---|---|---|
| Blatt zu Wand | 1,72 | **2,01** |
| Millimeterpapier zu Wand | 1,89 | 2,18 |
| Wand zu Schwarz | 8,91 | 7,20 |
| Blatt zu Schwarz | 15,28 | 14,48 |

### Kontrast

| Paar | flach | schlechtester Fall | Soll |
|---|---|---|---|
| Fließtext, Tinte auf Wand | 7,20 | 6,31 | 4,5 |
| kleine Schrift, `--muted` auf Wand | 5,34 | 4,68 | 4,5 |
| Notiz, Bleistift auf Wand | 5,39 | 4,72 | 4,5 |
| Akzent auf Wand (Linie, Ecke, große Schrift) | 3,64 | 3,19 | 3 |
| Tinte auf Blatt / Millimeterpapier | 14,48 / 15,69 | – | 4,5 |
| `--muted` auf Blatt / Millimeterpapier | 10,73 / 11,63 | – | 4,5 |
| Akzent als Schrift auf Blatt / Millimeterpapier / Füllgrund | 7,32 / 7,93 / 8,42 | – | 4,5 |
| Schrift auf Akzentfläche | 7,93 | – | 4,5 |
| Schrift auf Schwarz | 14,48 | – | 4,5 |
| Fokus auf Wand / Blatt / Schwarz | 3,19 / 7,32 / 14,48 | – | 3 |
| Ausgegraut auf Blatt / Millimeterpapier | 3,07 / 3,33 | – | (3, freiwillig) |

### Fotos

- `thema-2-rauch-start-1512.png`, `thema-2-rauch-rezept-1512.png`, dazu `-390`.
- Das Laib-Foto hat einen cremefarbenen Hintergrund. Auf Greige rückt es näher an die Wand, der Rand des Fotos wird weicher. Die Kruste bleibt das Dunkelste und Sattste, aber sie ist nicht mehr allein warm.
- Das Krumen-Foto mit kühlem Grau wirkt auf dem warmen Grund leicht bläulich. Das ist kein Fehler des Fotos, fällt aber auf.

### Risiken

- **Das größte:** Das Leitbild sagt, das Brotfoto sei das einzige Warme und das dürfe nicht verdünnt werden. Dieses Thema verdünnt es. Es ist als ehrliche Gegenprobe gemeint.
- Nähe zu Kraftpapier und „Hipster-Apotheke“ (Agent 21, „Wo es kippt“). Ich habe den Ton deshalb zurückgenommen: Zwischen Rot und Blau liegen 16 Stufen, nicht mehr.
- Der Abstand Blatt zu Wand ist kleiner als bei Rohbau (2,0 statt 2,3). Mehr geht hier nicht, ohne dass die Wand braun wird.
- Fotos mit kühlem Weißabgleich fallen stärker auf als heute.

## Thema 3: Gusseisen

**In einem Satz:** Die Wand ist der Topf: fast schwarz, Papier ist das Licht, und der Akzent ist ein Krustenton statt Blau.

### Begründung aus der Leitlinie

- „Brutalistisch“ ist hier wörtlich Masse: Der ganze Bildschirm ist Eisen. Die Schablonenschrift steht hell darauf wie gegossen.
- „Im Kontrast dazu die Backkunst“: Das Foto ist das einzig Farbige und Warme auf einer dunklen Fläche. Es leuchtet. In keinem Thema ist der Abstand zwischen Bau und Brot größer.
- Gusseisen, Ofen und Nacht sind die Orte, an denen das Brot wirklich entsteht (Topf bei 250 °C, 12 bis 14 Stunden im Kühlschrank). Der Stoff hat mit dem Thema zu tun, er ist kein Dunkelmodus.
- Der Krustenton ist die Fassung, um die Agent 21 gebeten hat: eine Farbe aus dem Brot an Stelle von Blau, nicht daneben. Auf Schwarz liest er sich als Glut.

### Zwei Gründe, zwei Tintensätze

Schrift auf der Wand ist hell, Schrift auf dem Blatt bleibt dunkel. Die heutigen Tokens kennen diesen Unterschied nicht. Für das Thema setzt `[data-thema="3"]` an der Wurzel die Wand-Werte, und jede Papierfläche (`.mm-paper`, Menü, Karten, Umschalter, Zeitplan-Balken) setzt für ihr Inneres die Blatt-Werte zurück.

| Token | auf der Wand | auf dem Blatt |
|---|---|---|
| `--concrete` | `#242526` | – |
| `--concrete-tint` | `#333537` | – |
| `--paper` | – | `#e6e3dc` |
| `--sheet` | – | `#eceae4` |
| `--mm-wash` / `-grid-fine` / `-grid-bold` | – | wie heute (Millimeterpapier wirkt wie etwa `#f0eeea`) |
| `--drawing-paper` | `#242526` | `#e6e3dc` |
| `--ink` | `#e6e3dc` | `#111111` |
| `--muted` | `#aeaba4` | `#474542` |
| `--pencil` | `#c9c6bf` (Kreide) | `#3a3a3a` |
| `--pdf-pencil` | – | `#2e2e2e` (PDF bleibt hell) |
| `--accent` | `#cc8a42` (Kruste) | Fläche `#cc8a42`, Linie und Schrift `#8a4a10` (Malz) |
| `--on-accent` | `#111111` | `#111111` |
| `--accent-wash` | `rgba(204,138,66,.16)` | `rgba(204,138,66,.2)` |
| `--eisen` | `#0b0b0c` | `#0b0b0c` |
| `--on-eisen` / `--on-eisen-muted` | `#e6e3dc` / `#aeaba4` | gleich |
| `--rule-soft` | `rgba(230,227,220,.34)` | `rgba(17,17,17,.25)` |
| `--fill` | – | `#ffffff` |
| `--fill-ink` / `--hatch` | – | `#111111` / `rgba(17,17,17,.55)` |
| `--greyed` | – | `#83807b` |
| `--focus` | `#cc8a42` | `#8a4a10` |
| `--focus-on-eisen` | `#cc8a42` | `#cc8a42` |
| `--scrim` | `rgba(0,0,0,.55)` | – |
| `--emboss-light` / `-shade` | `rgba(255,255,255,.12)` / `rgba(0,0,0,.6)` | – |
| `THEME_COLOR` | `#242526` | – |

Sollte der Krustenton nicht gefallen, ist der Ersatz ein aufgehelltes Blau auf der Wand (`#8fa0ff`, 6,3 zu 1) und das heutige Blau auf dem Blatt. Das ist dann ein gewöhnlicher Dunkelmodus und verliert die Begründung aus dem Brot. Ich empfehle es nicht.

### Tonumfang

| | heute | Gusseisen |
|---|---|---|
| Blatt zu Wand | 1,72 | **11,98** |
| Millimeterpapier zu Wand | 1,89 | 13,25 |
| Wand zu Schwarz | 8,91 | 1,28 |
| Blatt zu Schwarz | 15,28 | 15,35 |

### Kontrast

Auf der dunklen Wand ist der schlechteste Fall die hellste Stelle der Textur (`#262728`).

| Paar | flach | schlechtester Fall | Soll |
|---|---|---|---|
| Fließtext, helle Tinte auf Wand | 11,98 | 11,68 | 4,5 |
| kleine Schrift, `--muted` auf Wand | 6,70 | 6,53 | 4,5 |
| Notiz, Kreide auf Wand | 9,00 | 8,77 | 4,5 |
| Kruste auf Wand (auch als kleine Schrift erlaubt) | 5,32 | 5,19 | 4,5 |
| Tinte auf Blatt / Millimeterpapier | 14,73 / 16,30 | – | 4,5 |
| `--muted` auf Blatt / Millimeterpapier | 7,46 / 8,25 | – | 4,5 |
| Malz als Schrift und Linie auf Blatt / Millimeterpapier / Weiß | 5,34 / 5,91 / 6,85 | – | 4,5 |
| Tinte auf Krustenfläche | 6,55 | – | 4,5 |
| Schrift auf Schwarz | 15,35 | – | 4,5 |
| Fokus auf Wand / Blatt / Schwarz | 5,19 / 5,34 / 6,82 | – | 3 |
| Ausgegraut auf Blatt / Millimeterpapier | 3,07 / 3,39 | – | (3, freiwillig) |

Die Krustenfläche selbst hat gegen das Blatt nur 2,25 zu 1. Der aktive Umschalter bleibt trotzdem erkennbar, weil er den 2-px-Rahmen in Tinte und dunkle Schrift hat. Ohne Rahmen darf die Fläche nicht auf Papier stehen.

### Fotos

- `thema-3-gusseisen-start-1512.png`, `thema-3-gusseisen-rezept-1512.png`, dazu `-390`.
- Hier sitzen die Fotos am besten. Der helle Hintergrund des Laib-Fotos wird zum Fenster, die Kruste zum sattesten Ton der Seite. Auch das Krumen-Foto steht klar.
- Das kleine Foto in der Rezeptliste braucht einen hellen Rahmen (Linie in heller Tinte), der dunkle verschwindet.

### Risiken

- **Düsternis.** Agent 21 nennt sie als erste Gefahr und will höchstens eine schwarze Fläche pro Bildschirm. Dieses Thema ist eine einzige. Es zeigt, wo es kippt: Die Startseite wirkt stark, die lange Rezeptseite streng.
- **Die Küche.** Helle Schrift auf Dunkel überstrahlt bei manchen Augen (Astigmatismus), und ein dunkler Bildschirm spiegelt in heller Umgebung. Der Schritttext steht auf der Wand. Wenn das Thema gewählt wird, sollte der Arbeitsplan ein Blatt werden.
- **Schwarz verliert seine Rolle.** Wand zu Schwarz sind 1,28 zu 1. Der Stücklisten-Kopf, „detail“ und der Ofen im Zeitplan heben sich von der Wand kaum ab. Der schwarze Starter-Block am Handy bräuchte eine helle Linie oben und unten.
- **Der Laib kippt um.** Der gepunktete Laib wird mit `multiply` gezeichnet. Auf Dunkel ist er unsichtbar. In der Skizze ist er umgekehrt (helle Punkte). Dann ist der Einschnitt die hellste Stelle statt der dunkelsten. Der Laib müsste für dieses Thema neu gezeichnet werden (Agent 22).
- **Zeichnungen.** Alle Zeichnungen stehen als helle Linie auf Dunkel (Blaupause) oder brauchen ein Blatt. `.drawing__paper` muss der Wand folgen. Die Regel „nur Tinte, keine Grautöne“ bleibt, aber die Punktraster wirken hell auf dunkel anders.
- **Zwei Krustentöne.** Kruste auf der Wand, Malz auf dem Blatt. Es ist ein Farbton in zwei Helligkeiten, kann aber als zweite Farbe gelesen werden.
- **Schwarz mit Orange** ist ein bekanntes Paar (Terminal, Baumarkt). Der Ton ist deshalb gedeckt und bräunlich. Der Rezeptname in Krustenfarbe beim Überfahren ist sehr laut. Besser bleibt der Name hell und nur die Ecken sind farbig.
- **Aufwand.** Dieses Thema ist kein reiner Token-Tausch. Es braucht die Trennung Wand und Blatt in allen Komponenten, die auf Beton stehen.

## Die drei Themen nebeneinander

| | heute | 1 Rohbau | 2 Rauch | 3 Gusseisen |
|---|---|---|---|---|
| Wand | `#b3b2af` | `#9f9e9a` | `#aaa59a` | `#242526` |
| Blatt | `#e9e7e2` | `#f0eee9` | `#ede8de` | `#e6e3dc` |
| Schwarz | `#111111` | `#0a0a0a` | `#1b1815` | `#0b0b0c` |
| Akzent | `#1a35c4` | `#152db0` | `#1a35c4` | `#cc8a42` / `#8a4a10` |
| Blatt zu Wand | 1,72 | 2,31 | 2,01 | 11,98 |
| kleine Schrift auf Wand, schlechtester Fall | 3,74 | 4,66 | 4,68 | 6,53 |
| Akzent auf Wand, schlechtester Fall | 3,67 | 3,36 | 3,19 | 5,19 |
| Fokus auf Schwarz | 2,11 | 17,07 | 14,48 | 6,82 |
| Umbau | – | nur Tokens | nur Tokens | Tokens und Trennung Wand/Blatt |

Vergleichsblätter „heute“ im selben Nachbau: `thema-0-heute-start-1512.png`, `thema-0-heute-rezept-1512.png`, dazu `-390`.

## Schriften heute

| Rolle | Schrift | Lizenz | Paket |
|---|---|---|---|
| Logo, Codes | Big Shoulders Stencil Display 900 | OFL 1.1 | `@fontsource/big-shoulders-stencil-display` |
| Namen, Überschriften | Big Shoulders Display 900 | OFL 1.1 | `@fontsource/big-shoulders-display` |
| Text | Schibsted Grotesk 400, 500 | OFL 1.1 | `@fontsource/schibsted-grotesk` |
| Angaben | Martian Mono 400 | OFL 1.1 | `@fontsource/martian-mono` |
| Notizen (Seite) | Rock Salt 400 | Apache 2.0 | `@fontsource/rock-salt` |
| Notizen (PDF) | Caveat 500 | OFL 1.1 | `@fontsource/caveat` |

Die Display-Schrift und die Mono-Schrift bleiben in allen Vorschlägen. Sie tragen die Seite.

## Schrift-Vorschläge

Jeder Vorschlag hat ein Blatt mit vier Spalten: heute, a, b, c. Dateien: `.shots/aesthetik/24/typo-<nr>-<name>-1512.png` und `-390.png`. Alle Blätter stehen auf den heutigen Farben, damit nur die Schrift sich ändert.

### Typo 1: Protokoll-Schrift

Kleine Angaben (Nummer, Dauer, Maß, Stand) sind Protokoll, kein Kleingedrucktes. Blatt: `typo-1-protokoll`.

- **Schrift:** Martian Mono in der variablen Fassung, mit Achsen für Gewicht (100 bis 800) und Breite (75 bis 112,5). OFL 1.1, `@fontsource-variable/martian-mono`. Eine Datei ersetzt die heutige.
- **1a, dezent:** Alles bleibt, nur die Farbe wechselt von `--muted` zu Tinte. Die Schrittnummern sind nicht mehr grau.
- **1b, mittel:** Breite 87,5, Gewicht 500, 11 px, Tinte. Zahl und Einheit stehen in zwei festen Spalten („45 | min“), Zahlen rechtsbündig. Die Angabe wird kleiner und zugleich kräftiger.
- **1c, radikal:** Breite 75, Gewicht 600, 10 px, Versalien, Laufweite +0,06 em. Liest sich wie ein Typenschild. Bricht die Regel „Angaben klein geschrieben“ aus SPEC §1.
- **Gefahr:** 10 px in Versalien ist am Handy die Untergrenze. 1c nur für Angaben, nie für Sätze.

### Typo 2: Größensprung

Sehr groß gegen sehr klein, weniger Mitte. Blatt: `typo-2-groessensprung`, gezeigt an „Was ich gelernt habe“.

- **Heute:** acht Display-Stufen, davon vier zwischen 24 und 40 px (24, 30, 34, 40). Abschnitt 72, Thema 56, Frage 40: drei Größen, die sich kaum unterscheiden.
- **2a, dezent:** 30, 34 und 40 werden eine Stufe (34). Die Skala hat dann sechs Stufen: 16, 20, 24, 34, 56, 72. Fragen stehen in 34.
- **2b, mittel:** Themen größer als der Abschnitt (96), Fragen deutlich kleiner (24). Das Thema wird zum Ereignis, die Fragen werden zur Liste. Am Handy: Thema 48, Frage 20.
- **2c, radikal:** Themen so groß wie Rezeptnamen (136, am Handy 64). Fragen sind keine Display-Schrift mehr, sondern Text (Schibsted 500, 20 px), wie Zeilen in einem Verzeichnis. Display hat dann nur noch drei Aufgaben: Name, Überschrift, Etikett.
- **Mehl-Blatt:** Dasselbe Prinzip. Die drei schwarzen Balken tragen die große Stufe, alles darunter steht in Tabellengröße (17 px) und Mono.
- **Gefahr:** In 2c verlieren die Fragen ihre Wucht. Wer die Seite überfliegt, sieht fünf Wörter statt dreißig Fragen. Das kann genau richtig sein.

### Typo 3: Eine Hand

Eine Notizschrift für Seite und PDF. Blatt: `typo-3-eine-hand`. Alle Kandidaten nebeneinander: `typo-0-handschrift-kandidaten-1512.png`.

- **Heute:** Rock Salt auf der Seite (als Versalien, bei 15 px schwer lesbar), Caveat im PDF.
- **3a, dezent:** Caveat 600 auf beiden, 23 px auf der Seite. OFL 1.1, `@fontsource/caveat`, schon im Projekt. Rock Salt fällt weg, es wird eine Schrift weniger geladen. Die Hand des PDFs kommt auf die Seite.
- **3b, mittel:** Reenie Beanie auf beiden, 28 px. OFL 1.1, `@fontsource/reenie-beanie`. Ein schneller Kugelschreiber, dünn und unregelmäßig. Wirkt am meisten wie eine echte Notiz und am wenigsten wie eine Schrift.
- **3c, radikal:** Covered By Your Grace auf beiden, 23 px. OFL 1.1, `@fontsource/covered-by-your-grace`. Ein kräftiger Filzstift, eng und hoch. Hält als einzige das Gewicht neben der schweren Display-Schrift.
- **Geprüft und verworfen:** Nanum Pen Script (das ü fehlt, es fällt auf eine Ersatzschrift zurück), Shadows Into Light (zu ordentlich), Architects Daughter (wirkt wie Comic), Nothing You Could Do (zu dünn und zu schräg).
- **Jenseits von c:** Die glaubwürdigste Hand ist Valentins eigene. Ein Dutzend Notizen, einmal mit Stift geschrieben und als SVG nachgezeichnet, schlägt jede Schrift. Das wäre sein Arbeitsschritt.
- **Gefahr:** Reenie Beanie ist auf Beton dünn. Sie braucht 28 px und Bleistift in voller Tinte. Jede neue Hand verschiebt die Pfeilspitzen der Notizen, `tests/margin-notes.spec.ts` muss mitlaufen.

### Typo 4: Ziffern

Zahlen untereinander stehen gleich breit. Blatt: `typo-4-ziffern`.

- **4a, dezent:** `font-variant-numeric: tabular-nums` in allen Tabellen und Spalten mit Schibsted: Mehl-Blatt, Bäckerprozente, PDF-Dauern, Uhrzeiten. Keine neue Schrift.
- **4b, mittel:** Zahlen stehen immer in Mono 500, auch im Schritttext („250 °C“), die Einheit in einer eigenen schmalen Spalte. Die Zahl ist auf der ganzen Seite dasselbe Zeichen.
- **4c, radikal:** Die Zahl als Bild. Der Backschritt zeigt seine Temperaturen in Display 76 bis 96 px, darunter die Dauer in Mono. Passt zu „der Höhepunkt bekommt Gewicht“ bei Agent 21.
- **Achtung:** Big Shoulders hat keine Tabellenziffern. Große Zahlen in Display stehen rechtsbündig oder einzeln, nie in Spalten untereinander.
- **Die 4:** Sie kehrt als Zeichen nur dort wieder, wo vier gemeint sind (4 Züge, 4× falten). Keine Zier-Vieren.
- **Gefahr:** 4b macht den Schritttext unruhig, wenn viele Zahlen in einem Satz stehen.

### Typo 5: Laufweite

Große Schrift enger, kleine Schrift weiter. Blatt: `typo-5-laufweite`.

- **Heute:** überall 0.
- **5a, dezent:** Namen und Überschriften ab 72 px −0,01 em, Mono +0,03 em, Codes in Schablone +0,04 em.
- **5b, mittel:** Namen −0,02 em, Mono +0,06 em, Codes +0,12 em. Der Code sieht geprägt aus.
- **5c, radikal:** Namen −0,035 em mit Zeilenabstand 0,8, die Buchstaben berühren sich fast und werden ein Block. Codes gesperrt mit +0,3 em, Mono-Etiketten als Versalien.
- **Gefahr:** Bei −0,035 em stoßen in Big Shoulders einzelne Paare zusammen (RO, TT). Lange Namen wie „Roggenmischbrot“ müssen einzeln geprüft werden.

### Typo 6: Menü

Das Menü als Verzeichnis. Blatt: `typo-6-menue`.

- **Heute:** Namen in Display 30, eine Spalte, auf Papier.
- **6a, dezent:** Vor jedem Namen steht der Code in Mono 10 px (st-00, br-01). Die Namen stehen in einer Flucht.
- **6b, mittel:** Code in Schablone 14 px, Name in 40, rechts die Dauer in Mono. Das Menü ist die Rezeptliste im Kleinen.
- **6c, radikal:** Ein schwarzes Blatt mit heller Schrift, Namen in 56. Das Menü wird zur einen schwarzen Fläche des Bildschirms.
- **Gefahr:** 6c nur mit Thema 1 oder 2. In Thema 3 ginge das Blatt in der Wand unter. Lange Namen brechen in 6c um.

### Typo 7: Etiketten

Eine Bauart für alle kleinen Schilder. Blatt: `typo-7-etiketten`.

- **Heute:** vier Bauarten. Marken in Mono 10 px (blau gefüllt oder umrandet), Unterzeilen der Umschalter in Mono, „detail“ in Display auf Schwarz, Schilder im Zeitplan in Mono auf Weiß.
- **7a, dezent:** Ein Etikett: Mono 10 px, Tinte, 1-px-Rahmen, Papiergrund, gleiche Innenabstände. Nur „ging schief“ ist gefüllt. „detail“ wird ein Etikett wie die anderen.
- **7b, mittel:** Typenschild: Schablone 14 px, Versalien, +0,08 em, 2-px-Rahmen. Die Etiketten sprechen die Sprache des Logos.
- **7c, radikal:** Negativ: schwarzer Balken, helle Mono-Versalien. Jedes Etikett ist ein kleines Stück Eisen. Der Akzent bleibt allein bei „ging schief“.
- **Gefahr:** 7b ist bei 14 px in Schablone schwer lesbar (die Stege brechen die Buchstaben). 7c bringt viele kleine schwarze Flecken und widerspricht „höchstens eine schwarze Fläche pro Bildschirm“.

### Typo 8: Lesetext

Der Schritttext wird mit Mehl an den Händen gelesen. Blatt: `typo-8-lesetext`.

- **8a, dezent:** Schibsted bleibt. Schritttext auf Beton in Gewicht 500 statt 400, Text auf Papier bleibt 400. Auf der Textur hält 500 besser.
- **8b, mittel:** Atkinson Hyperlegible Next 400 und 500. OFL 1.1, `@fontsource/atkinson-hyperlegible-next`. Für Lesbarkeit gezeichnet: I, l und 1 sowie O und 0 sind klar verschieden. Wichtig bei „T65“, „1050“, „1 l“. Hat Tabellenziffern.
- **8c, radikal:** Source Serif 4 für lange Texte (Antworten, „Über pH4“), Schritte bleiben in Grotesk. OFL 1.1, `@fontsource/source-serif-4`. Die Serife wäre die Stimme des Handwerks neben der Schrift des Plans.
- **Gefahr:** 8b ist freundlicher und runder als Schibsted, die Seite wird weicher. 8c kippt leicht in Nostalgie und bringt eine fünfte Schrift. Ich würde 8c nur zeigen, nicht empfehlen.

### Typo 9: Masse und Linie

Eine zweite, dünne Stufe der Display-Schrift. Blatt: `typo-9-masse-und-linie`.

- **Schrift:** Big Shoulders Display variabel, Gewicht 100 bis 900. OFL 1.1, `@fontsource-variable/big-shoulders-display`.
- **9a, dezent:** Kleine Display-Zeilen (16 bis 20 px: Umschalter, „detail“, „genießen“) in 800 statt 900. Die Innenräume laufen bei 900 in kleiner Größe zu.
- **9b, mittel:** Unterzeilen der Umschalter („550 S-Fit + 1050“) in Display 400 statt in Mono. Masse oben, Linie darunter, aus einer Familie.
- **9c, radikal:** Große Zahlen in Gewicht 200 (Temperatur, Dauer). Die Zahl ist eine Linie wie in der Zeichnung, der Name bleibt Masse. „Der Plan ist dünn, die Masse ist die Schrift“ (Agent 21) gilt dann auch in der Typografie.
- **Gefahr:** Gewicht 200 braucht mindestens 96 px und hält auf der Betontextur schlechter als auf Papier. 9c widerspricht 4c (dort ist die Zahl Masse). Eins von beiden.

## Was zusammenpasst

- **Am nächsten an „Rohbau mit Protokoll“:** Thema 1 mit Typo 1b, 2b, 3a, 4a, 5a, 7a. Kein neues Schriftpaket außer der variablen Martian Mono, eine Schrift weniger (Rock Salt).
- **Mutiger:** Thema 1 mit Typo 1b, 2c, 3b, 4c, 5b, 6b, 7a.
- **Thema 3** verträgt sich mit allen Schrift-Vorschlägen außer 6c und 7c.
- **Schließen sich aus:** 4c und 9c. 1c und 7a (zweierlei Versal-Regel). 7b und 7c.

## Offene Fragen

- Thema 3 braucht die Trennung in Wand- und Blatt-Tokens. Soll Agent 20 das in der Infrastruktur vorsehen, oder wird Thema 3 nur als Skizze gezeigt?
- Der gepunktete Laib ist auf dunklem Grund umgekehrt. Zeichnet Agent 22 eine dunkle Fassung?
- Die Betontextur färbe ich mit `multiply`. Wenn Agent 22 eine neue Textur baut, müssen wir die Töne noch einmal gegen ihre dunkelsten Stellen rechnen.
- Die Kontrastwerte auf Beton gelten für die 1 % dunkelsten Pixel. Das ist streng. Mit dem Mittelwert gerechnet liegen alle Werte etwa 0,7 höher.
