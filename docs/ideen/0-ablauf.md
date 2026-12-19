## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen und wird in jedem Design-Dokument mitgeführt.

Was pH4 ist:

- ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
- optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens

Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Ideen-Runde: Ablauf und Regeln

Stand: 2026-12-19. Branch `design/ideen`, abgezweigt vom Tag `sicherung-vor-ideen` (Ende von `design/final`). Nicht pushen, nicht deployen. Valentin wählt am Ende aus, was übernommen wird.

### Ziel

Valentin will Dinge sehen, bei denen er denkt: „nice, das macht die Seite 20 % besser“. Gemeint sind neue, durchdachte Design-Elemente, Grafiken, Animationen und Inszenierungen, die den Stil ergänzen und weiterdenken. Die Runde darf mutig sein: neue Element-Familien, das Konzept weiterdenken, Bestehendes neu inszenieren. Kein Feinschliff.

### Sicherheit

- Jede Idee ist ein abschaltbarer Prototyp. Ohne Schalter ist die Seite wie heute.
- **Normaler Build** (`npm run build`): Alle Ideen sind aus. Die Seite ist pixelgleich wie vorher, `/ideen` gibt es nicht, und es kommt kein Ideen-Code dazu.
- **Ideen eingeschaltet** nur in zwei Fällen:
  - im Dev-Modus (`npm run dev`, für Valentin), mit Ideen-Schalter und der Galerie `/ideen`;
  - in einem eigenen Ideen-Build für Prüfung und Videos (`PH4_IDEEN=1`, Ausgabe in einen eigenen Ordner, nicht `dist/`).
- **Aktivierung:** `?idee=<nr><fassung>`, mehrere mit Komma, z. B. `?idee=3b,7c`. Fassung a = dezent, b = mittel, c = radikal. Dazu der Ideen-Schalter (nur Dev und Ideen-Build).
- **Unangetastet:** Valentins Texte, Mengen, Zeiten, Temperaturen. Neue Texte in Prototypen sind erlaubt, aber als Platzhalter markiert (`TODO(valentin)` oder sichtbar „platzhalter“).
- Fotos werden nie bearbeitet.
- Die offenen Fragen Q-01 bis Q-07 und F-xx werden hier nicht entschieden.
- Nicht verwenden: Höhenlinien/Konturlinien als Textur, Passermarken/Schnittmarken.
- Screenshots und Videos nur in `.shots/ideen/`. Vor jeder Phase `df -h`; bei unter 5 GB frei stoppen.
- Ein Commit pro Idee und Fassung, mit Nummer im Commit-Text.

### Reihenfolge

1. Agent 13 (fable): Ästhetik-Leitbild → `13-aesthetik.md`.
2. Agenten 14, 15, 16 (fable), parallel, nur lesen: Grafik und Element-Familien → `14-grafik.md`; Bewegung und Interaktion → `15-bewegung.md`; Konzept und Inszenierung → `16-konzept.md`. Gleichzeitig nimmt Agent 20 die Vergleichsbilder des heutigen Stands auf.
3. Agent 17 (fable): Kurator → `17-auswahl.md` (10 bis 14 Ideen, Fassungen, Bereiche A und B).
4. Agent 18 (fable) baut Bereich A, zuerst die Schalter-Technik und das Gerüst der Galerie. Danach prüft Agent 20 (opus).
5. Agent 19 (fable) baut Bereich B. Danach prüft Agent 20.
   - Abweichung vom Auftrag: 18 und 19 laufen nacheinander statt gleichzeitig. Beide arbeiten im selben Ordner und mit demselben Build und denselben Tests. Gleichzeitige Builds würden sich gegenseitig überschreiben, und getrennte Arbeitskopien (git worktree) erlaubt die Sandbox nicht.
6. Galerie `/ideen` und `ergebnis.md` mit Commit-Hashes. Dann stoppen.

Koordination gemeinsamer Dateien: `docs/ideen/koordination.md`.
