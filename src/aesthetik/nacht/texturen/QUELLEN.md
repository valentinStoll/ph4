# Texturen der Nachtrunde: Quellen und Lizenzen

Stand 2026-12-22. Gehört zur Testseite `/aesthetik/nacht/texturen/`. Nichts davon ist auf der echten Seite.

## Lizenz

Alle Dateien stehen unter **Creative Commons CC0 1.0 Universal** (https://creativecommons.org/publicdomain/zero/1.0/deed.de): frei nutzbar, auch gewerblich, ohne Nennung, Bearbeitung erlaubt.

Geprüft am 2026-12-22 auf den Lizenzseiten der beiden Quellen selbst, nicht aus dem Gedächtnis:

- ambientCG, https://docs.ambientcg.com/license/ : „All ambientCG assets are provided under the Creative Commons CC0 1.0 Universal License.“
- Poly Haven, https://polyhaven.com/license : „Our assets are all licensed as CC0“, Nutzung „for any purpose, including commercial purposes“, ohne Pflicht zur Nennung.

Eine Nennung ist nicht nötig. Wer trotzdem danken will: „Texturen von ambientCG.com und polyhaven.com, CC0“.

## Was ich mit jeder Datei gemacht habe

Geladen ist immer nur die Farbkarte in 2K (2048 × 2048 px, JPEG). Daraus macht `make-textures.mjs`:

1. auf die Kachelgröße verkleinert (immer die ganze Karte, nie ein Ausschnitt, deshalb bleibt sie nahtlos),
2. in Grau gewandelt,
3. Helligkeit und Kontrast auf einen festen Wert gestellt (Wand 179 wie der Beton von heute, Blatt 247 bis 249, Schwarz 22),
4. als AVIF und WebP gespeichert.

Beim Mehlstaub (`ink-flour-dust`) bleibt nur das feine Korn der Karte als helle Punkte auf Schwarz.

Die Downloads liegen nicht im Repo. Die Kacheln liegen in `assets/`, ihre Größen in `tiles.json`.

## Gezeigt (10)

| Kachel           | Name bei der Quelle | Quelle                                    | Urheber                                                      | Veröffentlicht | Original        | Geladen | Kachel  | AVIF   | WebP   | Auf der Seite    |
| ---------------- | ------------------- | ----------------------------------------- | ------------------------------------------------------------ | -------------- | --------------- | ------- | ------- | ------ | ------ | ---------------- |
| `wall-aggregate` | Concrete 037        | https://ambientcg.com/a/Concrete037       | ambientCG                                                    | 2021-09-12     | nicht geprüft    | 2K      | 1024 px | 51 kB  | 74 kB  | T-01, K-1        |
| `wall-panels`    | Concrete Wall 008   | https://polyhaven.com/a/concrete_wall_008 | Charlotte Baglioni (Foto), Dario Barresi (Bearbeitung)       | 2023-01-31     | 8192 × 8192 px  | 2K      | 2048 px | 90 kB  | 122 kB | T-02, K-2        |
| `wall-boards`    | Concrete 048        | https://ambientcg.com/a/Concrete048       | ambientCG                                                    | 2025-10-10     | nicht geprüft    | 2K      | 1280 px | 74 kB  | 127 kB | T-03, K-3        |
| `wall-plaster`   | Plaster 005         | https://ambientcg.com/a/Plaster005        | ambientCG                                                    | 2020-07-05     | nicht geprüft    | 2K      | 1280 px | 40 kB  | 48 kB  | T-04             |
| `sheet-creased`  | Paper 003           | https://ambientcg.com/a/Paper003          | ambientCG                                                    | 2018-08-30     | nicht geprüft    | 2K      | 1024 px | 8 kB   | 11 kB  | T-05             |
| `sheet-kraft`    | Paper 006           | https://ambientcg.com/a/Paper006          | ambientCG                                                    | 2023-03-03     | nicht geprüft    | 2K      | 768 px  | 81 kB  | 70 kB  | T-06, K-2, K-4   |
| `sheet-flour`    | Flour               | https://polyhaven.com/a/flour             | Jenelle van Heerden                                          | 2024-03-25     | 16384 × 16384 px | 2K      | 1024 px | 113 kB | 96 kB  | T-07, K-1, K-3   |
| `sheet-linen`    | Rough Linen         | https://polyhaven.com/a/rough_linen       | colormass (Foto), Rico Cilliers (Bearbeitung)                | 2025-09-05     | 8233 × 8251 px  | 2K      | 768 px  | 68 kB  | 107 kB | T-08, K-3        |
| `ink-steel`      | Metal 009           | https://ambientcg.com/a/Metal009          | ambientCG                                                    | 2018-08-16     | nicht geprüft    | 2K      | 1024 px | 18 kB  | 34 kB  | T-09, K-1, K-2   |
| `ink-flour-dust` | Macro Flour         | https://polyhaven.com/a/macro_flour       | Jenelle van Heerden (Foto), Dario Barresi (Bearbeitung)      | 2024-03-26     | 16384 × 16384 px | 2K      | 1024 px | 29 kB  | 48 kB  | T-10, K-3        |

Zu „Urheber“: ambientCG nennt auf der Lizenzseite keine einzelne Person je Datei. Die Namen bei Poly Haven stammen aus den Angaben der jeweiligen Seite (Schnittstelle `api.polyhaven.com`). Zu „Original“: Bei ambientCG habe ich die größte angebotene Fassung nicht nachgesehen.

## Angesehen und geladen, nicht gezeigt (15)

Alle ebenfalls CC0, von denselben zwei Quellen. Keine Datei davon liegt im Repo.

| Name bei der Quelle     | Quelle                                          | Warum nicht                                                  |
| ----------------------- | ----------------------------------------------- | ------------------------------------------------------------ |
| Terrazzo 004            | https://ambientcg.com/a/Terrazzo004             | als Wand zu laut, wirkt wie ein Tarnmuster (ausprobiert)     |
| Terrazzo 005            | https://ambientcg.com/a/Terrazzo005             | noch lauter                                                  |
| Concrete 014            | https://ambientcg.com/a/Concrete014             | wolkig wie der Beton von heute                               |
| Concrete 016            | https://ambientcg.com/a/Concrete016             | wolkig wie der Beton von heute                               |
| Concrete 046            | https://ambientcg.com/a/Concrete046             | heller Beton mit Flecken, in Grau bleibt wenig               |
| Plaster 001             | https://ambientcg.com/a/Plaster001              | fast ohne Zeichnung                                          |
| Paper 005               | https://ambientcg.com/a/Paper005                | geknittertes Packpapier, lebt von der braunen Farbe          |
| Cardboard 004           | https://ambientcg.com/a/Cardboard004            | Wellpappe, lebt von der braunen Farbe                        |
| Fabric 066              | https://ambientcg.com/a/Fabric066               | grobes Gewebe, flimmert in kleinen Flächen                   |
| Hessian 230             | https://polyhaven.com/a/hessian_230             | Jute, zu grob, flimmert                                      |
| Concrete Floor Worn 001 | https://polyhaven.com/a/concrete_floor_worn_001 | dunkler, verkratzter Boden; der Stahl passt besser (ausprobiert) |
| Plaster Grey 04         | https://polyhaven.com/a/plaster_grey_04         | wolkig wie der Beton von heute                               |
| Plastered Wall 04       | https://polyhaven.com/a/plastered_wall_04       | fast ohne Zeichnung                                          |
| White Stucco            | https://polyhaven.com/a/white_stucco            | fast ohne Zeichnung                                          |
| Wood Textured Concrete  | https://polyhaven.com/a/wood_textured_concrete  | grobe Bretter, wie F2b der zweiten Echtheits-Runde           |

Dazu etwa 170 Vorschaubilder (Kugeln) beider Quellen durchgesehen: Papier, Karton, Beton, Putz, Stoff, Terrazzo, Metall.

## Nicht gefunden

Frei und brauchbar habe ich nicht gefunden: Lichtpauspapier, Transparentpapier, Zeitungspapier, Backpapier. Die Suche auf Wikimedia Commons (gemeinfrei oder CC0, ab 1500 px) brachte dazu nichts; für „Mehl“ führte sie nur zu den Poly-Haven-Dateien, die oben stehen. K-4 mischt die Lichtpause deshalb aus Papierfaser (`sheet-kraft`) und dem Blau der Seite.
