# Einbaubericht 22.12.2026: deine Entscheidungen zu den Nacht-Testseiten

Alles liegt auf dem Zweig `design/aesthetik`. Nichts ist gepusht, nichts ist veröffentlicht. Vor dem Einbau habe ich den Stand als Tag `sicherung-vor-nacht-einbau` gesichert.

**Stand:** Die ganze Testreihe ist grün: 5786 bestanden, 0 rot. Alle Build-Prüfungen sind sauber, auch der Build für GitHub Pages unter `/ph4/` mit 0 Warnungen.

## So siehst du es dir an

```
npm run dev
```

Dann öffnest du http://localhost:4321/. Alles unten steht auf der **echten Seite**, nicht mehr auf Testseiten. Für die Handy-Ansicht schaltest du in den Entwicklerwerkzeugen des Browsers auf Geräteansicht (390 px). Für den Backmodus brauchst du ein Handy-Profil mit Touch und drehst es quer.

## Was eingebaut ist und wo du es siehst

### Texturen
| Nr | Was | Wo |
|---|---|---|
| T-07 | Mehl-Papier auf Fußzeile, Startseitenblatt, Menükarten, Equipment-Blatt, Fotorahmen und mm-Papier. Der Hintergrund bleibt wie er ist. | überall, gut auf der Startseite |
| T-10 | Mehlstaub auf Schwarz: Kopf der Zutatenliste, Schrittbeschriftung, Typenschild | Rezeptseite, /starter/ |
| K-4 | Blaupausen-Papier (Kraftpapier, CC0) unter den Schritt-Zeichnungen und im Karussell | Rezeptseite, Arbeitsplan; /starter/ Fütterungsschritte |

### Grafiken
| Nr | Was | Wo |
|---|---|---|
| N2-01b | Starter im Glas, steigt und fällt (Film) | /starter/ und Startseite |
| N2-02 | Krume im Schnitt, nur wo es kein Krumenfoto gibt; „foto folgt“ bleibt. Am Handy nicht, wie bisher. | Rezeptseiten ohne Foto |
| N2-03 | Sieb, am Fuß von Kapitel 01; die Korn-Grafik bleibt oben | /mehl/ |
| N2-04 | Einschneiden, kleiner (200 px), als Zugabe beim Backschritt | Rezeptseite, Arbeitsplan |

### 20 % besser
| Nr | Was | Wo |
|---|---|---|
| Z-01 | Große Überschriften: Desktop 72 px, Handy 44 px | überall |
| Z-02 | Mehr Luft am Handy, Arbeitsplan-Text 17 px | jede Seite bei 390 |
| Z-03 (meine Entscheidung: übernommen) | Bessere Zeilenumbrüche. Nicht im Arbeitsplan und im Schritt-Karussell, weil dort sonst die Randnotizen verrutschen. | überall |
| Z-04b | Alle Karten eckig, weiche Linien in Tinte | überall |
| Z-05 | Fußzeile als Schriftfeld: Blatt, Titel, Stand, Liste aller Blätter | Fuß jeder Seite |
| Z-07 | Links in Tinte statt Akzentfarbe | überall |
| Z-08 | Optischer Kantenausgleich am Zeilenanfang | große Überschriften |

### Erster Eindruck
| Nr | Was | Wo |
|---|---|---|
| N4-01 | Laib vor dem größeren Logo, die Wand hat ein Loch in Laibform | Startseite |
| N4-02 | Maßblatt mit Maßen am Platz des Laibs, mit „foto folgt“. Es steht bei **allen** Laiben mit Maßen und ohne Foto, also auch bei BR-01 (Pain de Campagne), BR-03 und BR-04. Focaccia und Ciabatta behalten den Rahmen. | BR-01 bis BR-04 |
| N4-06 | Fragen-Register als Eintrag-Ansicht | Startseite, Fragen |
| N4-07 | Werkzeugwand, als Equipment-Abschnitt gebaut (siehe N8-01b) | Startseite, /#equipment |
| N4-08 | Drei Nullen: 0 Cookies, 0 Tracking, 0 fremde Schriften. Alle drei stimmen. | /datenschutz/ |
| N4-09 | 404 „soll und ist“: Laib-Foto flachgedrückt mit Soll-Kontur | http://localhost:4321/404 |

### Bewegung
| Nr | Was | Wo |
|---|---|---|
| N5-01a | unverändert, wie gewünscht | – |
| N5-02b | Zeitplan wandert beim Planwechsel (0,7 s) | Rezeptseite mit zwei Plänen, z. B. BR-01 |
| N5-03c | Lesezeichen im Arbeitsplan, merkt sich die Stelle je Rezept und Plan, solange der Tab offen ist | Rezeptseite, Arbeitsplan |
| N5-04b | Zutatenliste am Handy folgt dem Finger | Rezeptseite bei 390 |

### Handy
| Nr | Was | Wo |
|---|---|---|
| Backmodus | Nur quer: ein Schritt pro Seite mit Mengen „kommt jetzt rein“, wischen oder „weiter“, Bildschirm-an-Schalter (wo das Gerät es kann). Startet beim Lesezeichen. Kleiner Hinweis „quer halten: backmodus“ über dem Arbeitsplan, nur auf Touch-Handys | Rezeptseite, Handy quer |
| N7-03b | Menü am Handy läuft nicht mehr mit | jede Seite bei 390 |
| N7-07 | Tippflächen am Handy mindestens 44 px. Hat keine Probleme gemacht. | Handy |
| Fable-Durchgang | „Erst der Starter“ am Handy in einer Zeile; Equipment ohne Überlauf, Zeichnung zentriert; Mehlregal in einer Reihe, wo Platz ist; Merkhilfe nicht mehr abgeschnitten; „Vollkornbrot“ bricht nicht mehr; kein leerer Raum unter dem Bild bei BR-04, Focaccia und Ciabatta. Desktop pixelgleich. Vorher/nachher: `.shots/einbau-nacht/f/before/` und `.shots/einbau-nacht/f/after/` | Handy, alle Seiten |

### PDF
Nur Blatt A, das Zeichnungsblatt, für alle 150 Blätter. Titel ist der Brotname, „mehl: pain de campagne“ ist raus. Dazu N9-05 und N9-08. Alle zusammen 11,9 MB. Zu sehen über den PDF-Link auf jeder Rezeptseite.

### Equipment
| Nr | Was | Wo |
|---|---|---|
| N8-01b | Werkzeugwand „Equipment“ mit acht Teilen und Datenblättern | Startseite, /#equipment |
| N8-02 | Gefäße im Halbschnitt | dort |
| Inhalt | Topf und Bräter gelten für BR-01 bis BR-04. Bei der Focaccia steht „wahlweise“ und ein Entwurfssatz. | dort |
| N8-05 | Eigene Linkvorschau je Seite: Typenschild, Mehltüten, Foto oder Laib | beim Teilen eines Links |
| N8-07 | Über pH4 in zwei Spalten, letzte Zeile in Handschrift | Startseite |
| N8-08 | Mit dem Impressum zusammengelegt: Schriftfeld verantwortlich / anschrift / kontakt. Die Anschrift erscheint erst, wenn du ein Bild hinterlegst. | /impressum/ |

### Details
| Nr | Was | Wo |
|---|---|---|
| N9-03 | pH-Skala mit Marke bei 4, in der Fußzeile. Belegt mit Oshiro et al. 2020 („approximately 4.0“) und Sevgili et al. 2023 (Weizensauerteige pH 4,05–4,80). Auf der Seite steht keine Zahl als Text. | Fuß jeder Seite |
| N9-05, N9-08 | Beide passten. | PDF |
| N9-07 | Textmarkierung Papier auf Tinte | Text markieren |
| N9-10 | „winter“ ist von Dezember bis Februar unterstrichen | Rezeptseite |
| N9-11 | Wasserlinie im Feld Hydration | Rezeptseite |
| N9-12 | Schriftfeld im Quelltext und einmal in der Konsole | Quelltext anzeigen, Konsole |

### Lizenz
In CONTENT-LICENSE steht, dass die heutigen Texturen von einer Seite stammen, deren Texturen man verwenden darf. Dazu kommt eine Tabelle der neuen CC0-Texturen: Mehl-Papier, Mehlstaub und Kraftpapier.

## Was weggelassen ist

**Nach deiner Entscheidung:** N4-04, N5-01 (Änderung), Z-06, N7-01 hochkant, N7-02/04/06, N7-03a, N8-03, N8-04, N8-06, N9-01/02/04/06/09, PDF-Blätter B und C, neuer Hintergrund.

**Weil die Bedingung nicht erfüllt war:**
- **N4-05 mit schwarzem Starter-Kopf.** Die Bedingung war ein vollflächiges schwarzes Band mit invertierter Grafik rechts der Überschrift. Das ließ sich nicht sauber bauen.
- **N4-03 Plakat-Kopf.** Er hätte die Seite verschoben, und du wolltest ihn nur, „wenn sich nichts verschiebt“.

Die Bilder dazu liegen in `.shots/einbau-nacht/`.

## Offene Fragen an dich

1. **Runde Karten.** Seit Z-04b sind alle Karten eckig. Die Ausnahme „runde Karten erlaubt“ in CLAUDE.md stimmt damit nicht mehr. Soll ich sie streichen?
2. **„Erst der Starter“** steht am Handy jetzt in einer Zeile in 44 px. War das der Umbruch, den du gemeint hast?
3. **Rezepttitel bei 390** sind 61,6 statt 64 px groß, damit „Vollkornbrot“ ganz bleibt. In Ordnung?
4. **BR-01** öffnet jetzt mit dem Maßblatt statt mit einem Bild, weil es für Pain de Campagne kein Foto gibt.
5. **PDF-Titel:** Der Titel ist der Name der Variante, bei BR-05 also nur „Dinkelvollkorn“. Passt das?
6. **Focaccia:** Im Rezept steht „Form (backform ca. 30 × 20 cm)“, im Equipment „normales Backblech“. Was stimmt?
7. **Equipment:** Das ovale Gärkörbchen kommt in keinem Rezept vor. Klinge und Kastenform haben noch keinen Satz.
8. **Fragen-Register:**
   - Die Fragen stehen in 24 px, wie in der SPEC. Bei 1512 passen 22 von 23 auf den Schirm.
   - „n fragen“ zeigt die Gesamtzahl des Themas, auch wenn ein Filter gesetzt ist.
9. **Entwürfe.** Viele neue Wörter sind Entwürfe. Alle stehen in `docs/TEXTE.md`: 1623 Texte, davon 1172 Entwurf und 11 TODO(valentin). Neu sind vor allem:
   - im Backmodus: „quer halten: backmodus“, „kommt jetzt rein“, „weiter“, „zur seite“, „bildschirm an lassen“
   - die Wörter auf dem Maßblatt
   - die Sätze an der Werkzeugwand
   - „soll“ und „ist“ auf der 404
   - der Satz zum Lesezeichen im Datenschutz
   - „Eine E-Mail-Adresse folgt“ im Impressum
   - die Zeile „werkzeug“ im Quelltext
   - der Quellname der heutigen Texturen
10. **/test/:** Die Testseiten unter /test/ gehen mit live. /test/transitions/ speichert nach einem Klick etwas im Browser. Die drei Nullen stimmen trotzdem. Sollen die Testseiten mit raus?
11. **Fußzeile:** Das Feld „stand“ zeigt den Monat des Builds. Im Januar muss deshalb eine Prüfdatei der Tests neu erzeugt werden. Das ist nur eine technische Kleinigkeit.
12. **Echtes iPhone:** Backmodus, Bildschirm-an, Drehen, Wischen der Zutatenliste und die Handy-Anordnung sind nur im simulierten Browser getestet. Die Werkzeugwand und das Regal brauchen Safari 16 oder neuer.
13. **Ältere offene Punkte:**
    - der Name der Handschrift-Schrift (Leonie)
    - ob die fünf Fundstellen aus der Geschichte geglättet werden sollen
    - der Testschalter `?transition`
    - das Video als geschützter Inhalt
    - ob `origin/main` schon einmal gepusht wurde. Prüfen mit `git ls-remote origin`; ich komme hier nicht an GitHub.

## Aufräumen

Unter `/private/tmp/claude-501` liegen viele Arbeitskopien, darunter e1–e5, f, i4 und alle älteren. Dieser Befehl löscht sie alle; die Sitzungsordner bleiben:

```
cd /private/tmp/claude-501 && find . -mindepth 1 -maxdepth 1 ! -name s ! -name '-Users-valentinstoll-Projects-ph4' ! -name '-Users-valentinstoll-Projects-visual-inspection' -exec rm -rf {} +
```

Eine der alten Kopien (k1) enthält deine Rohnotizen. Auch deshalb lohnt sich das Löschen.
