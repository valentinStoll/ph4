# Nachtrunde N1: Texturen

Agent N1, Stand 2026-12-22. Testseite `/aesthetik/nacht/texturen/` (nur im Ästhetik-Build und in `astro dev`). An der echten Seite ist nichts geändert.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Auftrag

Valentin, 2026-12-22: „Textur-Suche: Such im Web nach frei nutzbaren Texturen, lade Kandidaten herunter, notiere Quelle und Lizenz und zeig sie mir auf einer Testseite direkt auf meiner Seite eingesetzt, auch kombiniert.“

## Wie die Seite gebaut ist

- Die Bühne zeigt die echten Seiten (Start, Weizenbrot, Starter, Mehl) in einem Rahmen. Ein Skript der Testseite schreibt ein `<style>` in das Dokument im Rahmen und legt so die Textur auf die echten Flächen.
- Ganze Breite: ein Rahmen, so breit wie das Fenster, also 1 zu 1. Der Knopf „kurz heute zeigen“ schaltet hin und her.
- Handy 390: zwei Rahmen nebeneinander, links heute, rechts die Variante. Beide scrollen zusammen. Am Handy selbst gibt es einen Rahmen und den Knopf.
- Alle Kacheln sind grau. Die Farbe kommt weiter von den Tönen der Seite (`--concrete-tint`, `--sheet`, `--ink`).
- Quellen, Urheber, Lizenz und Bearbeitung je Datei: `src/aesthetik/nacht/texturen/QUELLEN.md`. Alles CC0 von ambientCG und Poly Haven.
- Kacheln neu erzeugen: `node src/aesthetik/nacht/texturen/make-textures.mjs <Ordner mit den Downloads>`.

## Varianten

Bewertung nach den Bildern bei 1280 und 390 px (`.shots/nacht/texturen/`, nicht im Repo).

| Id   | Name                         | Wo                                         | Bewertung |
| ---- | ---------------------------- | ------------------------------------------ | --------- |
| T-01 | Beton mit Korn               | Wand                                       | stark     |
| T-02 | Sichtbeton mit Fugen         | Wand, Fugen auf dem Raster der Seite       | stark     |
| T-03 | Brettschalung, fein          | Wand                                       | mittel    |
| T-04 | Putz, gespachtelt            | Wand                                       | schwach   |
| T-05 | Papier, geknittert           | alle Blätter                               | schwach   |
| T-06 | Tütenpapier                  | alle Blätter                               | stark     |
| T-07 | Mehl als Papier              | alle Blätter                               | stark     |
| T-08 | Leinen unter den Fotos       | Fotorahmen, Bildunterschrift, Platzhalter  | mittel    |
| T-09 | Stahl, gebürstet             | Typenschild, schwarze Köpfe                | stark     |
| T-10 | Mehlstaub auf Schwarz        | Typenschild, schwarze Köpfe                | schwach   |
| K-1  | Wand und Blatt               | T-01 + T-07 + Stahl nur am Schild          | stark     |
| K-2  | Rohbau                       | T-02 + T-06 + T-09                         | stark     |
| K-3  | Backstube                    | T-03 + T-07 + T-08 + T-10                  | mittel    |
| K-4  | Zeichenfelder als Lichtpause | nur das Papier der Arbeitsschritte         | mittel    |

## Mein Urteil

1. **T-01 Beton mit Korn**, als Wand auf allen Seiten. Kleinster Schritt, größte Wirkung.
2. **T-09 Stahl**, am Typenschild der Starter-Seite.
3. **T-02 Sichtbeton mit Fugen**, als Wand statt T-01, wenn es mutiger sein darf. Hinter langem Text ist er unruhiger: Ankerlöcher und Fugen liegen dann zwischen den Zeilen.

Zusammen mit einem Papier (T-07 oder T-06) ist das K-1.

## Was beim Einbau zu beachten wäre

- Eine neue Wand ersetzt `concrete-a` und `concrete-b`. Die zweite Schicht mit dem wandernden Licht (`body::before`, Echtheit E2) fällt dann weg; auf der Testseite ist sie bei jeder neuen Wand aus.
- T-02: Die Kachel hat vier Tafeln nebeneinander. Die Lage rechnet das CSS aus `--page-max` und `--page-margin`. Auf sehr breiten Bildschirmen und bei langen Seiten wiederholt sich das Muster sichtbar, das gehört zu Schaltafeln.
- Blätter: Einige Zeichenfelder und Platzhalter sind durchsichtig und nehmen ihre Farbe vom Kasten darum. Die Textur braucht dort eine eigene Grundfarbe.
- Die Karten der Blätter mit Millimeter-Gitter haben einen weißen Schleier von 62 %. Auf der Testseite ist er 45 %, damit die Faser durchkommt.
- PDF, Favicon und Vorschaubilder nutzen eigene Kopien des Betons. Sie sind hier nicht angefasst.

## Fragen an Valentin

1. Wand: T-01, T-02, T-03, T-04 oder heute?
2. Blätter: T-05, T-06, T-07 oder heute?
3. Schwarz: Stahl (T-09), Mehlstaub (T-10) oder heute?
4. Wenn Stahl: nur am Typenschild oder auch an den schwarzen Köpfen der Listen?
5. Leinen unter den Fotos (T-08): ja oder nein?
6. Zeichenfelder als Lichtpause (K-4): ja oder nein?
7. Wenn T-02: Fugen auf dem Raster der Seite, ja oder nein?
8. Darf das wandernde Licht im Beton wegfallen: ja oder nein?
