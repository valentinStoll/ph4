# Gesamt-Durchsicht (GD), 2026-12-22

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

Auftrag (Valentin): alle Seiten von der Darstellung prüfen und Kleinigkeiten direkt ändern. Beispiel: die Pfeile der Handnotizen.

## Wie geprüft wurde

- Alle Seiten: Start, 7 Rezepte, Starter, Mehl, Datenschutz, 404. Dazu 4 PDF-Blätter als Stichprobe.
- Breiten: 1728, 1512, 1280, 1024, 768, 430, 390 und 360 px.
- Jede Seite als Bild, dazu eine Messung pro Seite und Breite:
  - ragt etwas aus der Seite,
  - läuft Text aus seinem Feld,
  - liegen Texte übereinander,
  - steht ein einzelnes Wort allein in einer Überschriftenzeile.
- Rezepte zusätzlich mit jeder Mehl-Variante und jedem Plan bei 1512 und 390 px.
- Offene Zustände: Menü, Stückliste am Handy, FAQ-Antwort, FAQ-Filter.
- Jede Handnotiz in dreifacher Vergrößerung.

Bilder liegen in `.shots/durchsicht/vorher/` und `.shots/durchsicht/nachher/`, je Breite ein Ordner. Die Handnotizen liegen in `…/pfeile/`.

## Die Pfeile der Handnotizen

Vorher: Die Spitze bestand aus zwei einzelnen Strichen mit festen Koordinaten. Der Schaft war eine S-Kurve und bog kurz vor der Spitze noch ab. Dadurch lief er dicht neben einem der beiden Spitzenstriche, beide verschmolzen zu einem Klecks. Bei kleinen Pfeilen (18 bis 30 px) wurde die Spitze mit verkleinert und war nur 6 px lang bei 2 px Strich. Am Laib auf der Startseite wurde der ganze Pfeil in die Höhe gezogen, die Spitze mit.

Nachher (`src/components/MarginNote.astro`):

- Jeder Pfeil wird für seine echte Größe gezeichnet. Die Spitze ist immer gleich groß, egal wie lang der Pfeil ist.
- Der Schaft ist ein einziger Bogen. Sein letztes Stück ist fast gerade.
- Die Spitze ist ein Strich durch den Endpunkt: Haken, Spitze, Haken. Beide Haken stehen etwa 28° vom Schaft ab. Sie sind 5,5 bis 10 px lang und nie länger als ein Drittel des Schafts.
- Ein Haken ist etwas kürzer, Bogen und Spitze weichen je Notiz leicht ab. Das hängt am Text der Notiz und bleibt bei jedem Build gleich.
- Strich 1,8 px statt 2 px, runde Enden und Ecken.
- Laib-Notiz: gestreckt wird nur noch der Schaft. Er kommt senkrecht an, die Spitze ist eine eigene Zeichnung und wird nie verzerrt.
- Laib-Notiz: die Spitze endet jetzt an der Oberkante des Ohrs auf der hellen Kruste. Vorher lag sie im dunklen Riss und war nicht zu sehen.
- Die Stelle, auf die jeder Pfeil zeigt, ist unverändert.

Geprüft sind alle Notizen: Start (2), Starter (3), Mehl (4), Rezepte (Mehl-Notiz und alle Notizen im Arbeitsplan), je am Laptop und am Handy.

| Seite   | Vorher                                                       | Nachher                                                       |
| ------- | ------------------------------------------------------------ | ------------------------------------------------------------- |
| Start   | `.shots/durchsicht/vorher/pfeile/1512-_.png`                 | `.shots/durchsicht/nachher/pfeile/1512-_.png`                 |
| Starter | `.shots/durchsicht/vorher/pfeile/1512-_starter_.png`         | `.shots/durchsicht/nachher/pfeile/1512-_starter_.png`         |
| Mehl    | `.shots/durchsicht/vorher/pfeile/1512-_mehl_.png`            | `.shots/durchsicht/nachher/pfeile/1512-_mehl_.png`            |
| BR-01   | `.shots/durchsicht/vorher/pfeile/1512-_rezepte_br-01-weizenbrot_.png` | `.shots/durchsicht/nachher/pfeile/1512-_rezepte_br-01-weizenbrot_.png` |
| Handy   | `.shots/durchsicht/vorher/pfeile/390-_mehl_.png`             | `.shots/durchsicht/nachher/pfeile/390-_mehl_.png`             |

## Befunde, behoben

Bildpfade unter `.shots/durchsicht/`. `tNN` ist der Abschnitt der Seite von oben, `cN` und `sN` sind Blätter mit mehreren Abschnitten nebeneinander. Offene Zustände (Menü, Filter, Antwort) liegen in `nachher/zustand/`, die PDF-Blätter in `…/pdf/`.

| Nr. | Seite | Breite | Befund | Was ich gemacht habe | Vorher | Nachher |
| --- | ----- | ------ | ------ | -------------------- | ------ | ------- |
| 1 | alle mit Handnotiz | alle | Pfeilspitze und Schaft überlappen | Pfeile neu gezeichnet, siehe oben | `vorher/pfeile/` | `nachher/pfeile/` |
| 2 | Start | alle | Spitze am Laib-Pfeil verzerrt, weil der Pfeil gestreckt wird | Spitze als eigene Zeichnung | `vorher/pfeile/1512-_.png` | `nachher/pfeile/1512-_.png` |
| 3 | Start | alle | Spitze am Laib lag im dunklen Riss und war unsichtbar | Spitze endet an der Oberkante des Ohrs | `vorher/1512/home.t01.png` | `nachher/1512/home.t01.png` |
| 4 | Mehl | 390 | Pfeil zur Mühle wurde verkleinert und dadurch dünn | Strichstärke bleibt beim Verkleinern | `vorher/pfeile/390-_mehl_.png` | `nachher/pfeile/390-_mehl_.png` |
| 5 | Start | 360 | Notiz „pH4 steht für …“ war 12 px breiter als die Seite, die Seite ließ sich seitlich schieben | Notiz bleibt in ihrer Spalte | `vorher/360/home.s1.png` | `nachher/360/home.s1.png` |
| 6 | Start | 768 hochkant | Laib-Notiz lag auf der „4“ des Schriftzugs | Laib bekommt dort Platz für die Notiz | `vorher/768/home.t01.png` | `nachher/768/home.t01.png` |
| 7 | Start | 768 hochkant | Notiz neben dem Schriftzug war sechs Zeilen hoch, je ein Wort | Notiz steht dort unter dem Schriftzug, wie am Handy | `vorher/768/home.t01.png` | `nachher/768/home.t01.png` |
| 8 | alle 7 Rezepte | 768 | Seite 24 bis 40 px zu breit. Stückliste: Zutaten liefen über den Rahmen. Arbeitsplan: Nummer klebte am Text | 768 bis 1023 px: eine Spalte. Oben Stückliste links, Schild, Foto und „Noch Fragen?“ rechts. Arbeitsplan darunter in voller Breite | `vorher/768/rezepte-br-01-weizenbrot.c1.png` | `nachher/768/rezepte-br-01-weizenbrot.t02.png` |
| 9 | Starter | 768 | Liste „Fütterung“ lief aus dem Rahmen. Text neben einer Notiz nur drei Wörter breit | 768 bis 1023 px: eine Spalte. Liste, Schild und Kultur links, Foto rechts, Text darunter | `vorher/768/starter.c1.png`, `starter.c2.png` | `nachher/768/starter.t02.png`, `starter.t04.png` |
| 10 | Rezepte, Starter | 768 | „Noch Fragen? →“ lief aus dem Feld, „habe“ stand allein in der Zeile | Mit Befund 8 und 9 erledigt | wie 8 | wie 8 |
| 11 | Rezepte, Zeitplan | 768 | Legende: „auskühlen“ ragte aus der Seite | Legende gibt nach, wenn sechs Felder nicht passen | `vorher/768/rezepte-br-01-weizenbrot.t10.png` | `nachher/768/rezepte-br-01-weizenbrot.t10.png` |
| 12 | Rezepte, Zeitplan | 768 | „vorabend“ lief in „tag 1“ | Kurzes erstes Tagesfeld: Wort eine Zeile tiefer | wie 11 | wie 11 |
| 13 | Start, FAQ | alle | Mit Filter lag manchmal eine Linie direkt unter der Gruppenüberschrift | Linien nur noch zwischen sichtbaren Fragen | – | `nachher/zustand/faq-filter-1512.png` |
| 14 | Start, FAQ | 430, 390, 360 | Legende brach auf zwei Zeilen | Enger gesetzt, eine Zeile. Unter 380 px ohne die Zahlen | `vorher/390/home.s1.png` | `nachher/zustand/faq-filter-390.png`, `faq-360.png` |
| 15 | Mehl | ab 1340 | „mehlkörper“ begann 4 px außerhalb der Zeichnung | Wörter stehen 5 px näher am Korn | `vorher/1512/mehl.t01.png` | `nachher/1512/mehl.t01.png` |
| 16 | Datenschutz | 430, 390, 360 | „Cookies, Tracking und Schriften“: das Komma berührte die Zeile darunter | Zeilenabstand 1,05 statt 0,95, Zeilen gleich lang | `vorher/390/datenschutz.s1.png` | `nachher/390/datenschutz.s1.png` |
| 17 | BR-05, BR-06, BR-07 | alle | Stückliste: „T55 , mind . 12 %“ und „Butter , weich“, Lücke vor Komma und Punkt | Namen der Zutaten ohne Tabellenziffern (die setzten auch Komma und Punkt ziffernbreit) | `vorher/1512/rezepte-br-07-ciabatta.t01.png` | `nachher/1512/rezepte-br-07-ciabatta.t01.png` |
| 18 | Start, FAQ | alle | Das angekreuzte Filter-Kästchen war mit einem inneren Schatten gezeichnet. Der Test „keine Schatten im CSS“ schlug deshalb fehl | Gleiches Bild ohne Schatten: Tintenquadrat mit Rand aus Papier | – | `nachher/zustand/faq-filter-1512.png` |

Geprüft, ohne Befund:

- Starter von 390 auf 360 px: Die Marken „start“ und „×2“ am Glas bleiben in der Seite (bei 360 px enden sie 7 px vor dem Rand). Auch beim Verkleinern eines offenen Fensters. Den Überstand von 4 bis 13 px konnte ich nicht nachstellen.
- Sieb-Zeichnung in allen drei Größen (1024, 1280, 1340 px) und die vier Fütter-Schritte in allen Breiten (4 nebeneinander, 2 × 2, untereinander).
- Menü, Stückliste am Handy, offene FAQ-Antwort, 404, PDF-Blätter.
- 1728, 1512, 1280, 1024, 430 und 390 px: nichts ragt aus der Seite, kein Text läuft aus seinem Feld.

Parallel von TF behoben (hatte ich auch gefunden): sichtbares „TODO(valentin)“ im Tipp der PDF-Blätter, bei den Backzeit-Hinweisen, bei den Maßen von Focaccia und Ciabatta und in der Datenschutzerklärung.

## Für Valentin

Nicht geändert, weil es deine Texte oder deine Entscheidungen sind.

Entscheidungen, die ich getroffen habe und die du kippen kannst:

1. **Tablets (768 bis 1023 px):** Rezept und Starter liegen dort jetzt in einer Spalte statt in zwei. Die zwei Spalten waren dort kaputt. Ab 1024 px ist alles wie vorher.
2. **Laib-Pfeil:** Die Spitze zeigt auf die Oberkante des Ohrs, nicht mehr mitten in den Riss. Sonst sieht man sie nicht.
3. **FAQ-Legende unter 380 px:** ohne die Zahlen hinter den drei Arten. Mit Zahlen passt sie nicht in eine Zeile.

Texte und Inhalte, bitte ansehen:

1. **BR-05 Toast, Schritt 030:** Die Notiz „autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein.“ steht unter einem Schritt, in dem der Starter schon mit eingemischt wird. Sie passt zu den Broten mit Autolyse, hier nicht.
2. **Starter, Typenschild:** „angesetzt“ mit dem heutigen Datum liest sich, als sei der Starter heute angesetzt worden. Das Datum war dein Wunsch, das Wort ist noch ein Entwurf.
3. **Handschrift, Fragezeichen:** Das „?“ sitzt zu hoch und zu weit links, es ragt in die Zeile darüber (Mehl-Seite, Notiz „… im schrank steht?“). Das liegt an der Schriftdatei.
4. **Handschrift, „240“:** Im PDF der Ciabatta steht „24 0 °C“ mit Lücke. Auch das liegt an der Schriftdatei (Abstand zwischen 4 und 0).
5. **BR-05 Toast, Bild „Kneten“:** Der dunkle Streifen hat nur den Titel, die zweite Zeile ist leer. Bei den anderen Bildern steht dort ein Stichwort.
6. **Entwurf-Marken:** Auf der Mehl-Seite stehen 7 sichtbare „entwurf“, auf der Startseite 2, beim Starter 1. Sie verschwinden, sobald du die Texte freigibst.
7. **„foto folgt“:** steht bei allen Rezepten außer dem Toast.

Was noch offen ist:

- Safari und ein echtes iPhone habe ich nicht prüfen können, nur Chromium.
- Bei 768 bis 1023 px steht das Typenschild des Starters weiter als kleine Plakette neben dem Text. Das war so entschieden, ich habe es gelassen.

## Tests und Baselines

- Neu: `tests/durchsicht.spec.ts` (Pfeile, Tablet, FAQ-Filter, Legende, Zutatennamen).
- Angepasst: `tests/mehl-seite.spec.ts` erwartet das Vorschaubild der Mehl-Seite jetzt als `.jpg` (TF hat die Vorschaubilder von PNG auf JPG umgestellt).
- Angepasst: `tests/round7.spec.ts`, Test „43. Vollkorn variant boxes“. Er verkleinert das Fenster auf 784 px und las die zwei Kästchen nacheinander. Mit der neuen Tablet-Anordnung lag manchmal ein Umbruch dazwischen (etwa 1 von 10 Läufen). Jetzt liest er beide in einem Zug.
- `tests/aesthetik-echtheit.spec.ts`, Test „the gallery links to it“: läuft nur mit dem Ästhetik-Build, nicht mit dem normalen. Kein Fehler der Seite.
- Bild-Baselines (`tests/regression.spec.ts-snapshots/`) habe ich nicht erneuert. Welche jetzt abweichen, steht im Bericht der Durchsicht.
