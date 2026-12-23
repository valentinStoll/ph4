# Nachtplan 2026-12-23 (zur Prüfung, noch nicht gestartet)

Auftrag: progress.md, „Night programme (Valentin, 2026-12-23 ~05:30, verbatim)“ und „Before the integration + night additions“. Start erst nach Valentins Go.

## 0. Vor dem Go (läuft schon)

| Schritt | Modell | Art |
|---|---|---|
| HA Hände angleichen | Fable | umsetzen |
| G 404-Laib mit Mehlringen | Fable | umsetzen |
| FQ FAQ Entwurf C mit Zettel 3 | Fable | umsetzen |
| I6 Zusammenführung, volle Testsuite, Baselines, SPEC | Opus | umsetzen |
| Meldung „localhost:4321“ mit Befehl | ich | — |

## 1. Nachtprogramm nach dem Go, in dieser Reihenfolge

| Nr. | Schritt | Modell | umsetzen / Vorschlag / nur prüfen |
|---|---|---|---|
| 2 | H: Handy und kleinere Fenster, 360–1512 px in 4-px-Schritten, Sprünge glätten, Pfeil oben auf der Startseite, Unwichtiges am Handy weglassen | Fable | umsetzen; Liste „am Handy weggefallen“ und Vorher-Nachher |
| 2b | HP: zweiter Agent, der nichts davon gebaut hat, prüft alle Seiten anhand von Screenshots | Opus | nur prüfen; H setzt die Funde danach um |
| 3 | Safari (WebKit) und Firefox | Opus | umsetzen (Fehler); WebKit startet hier bisher nicht, dann nur Firefox und eine Liste für dich |
| 4 | Rezepte nachrechnen: Mengen in allen Größen, Hydration, Zeiten, Seite = Zeitplan = PDF | Opus | eindeutige Rechen- und Übertragungsfehler umsetzen; unklare Werte nur aufschreiben |
| 5 | Rechtschreibung aller Seiten und PDFs | Opus | eindeutige Tippfehler umsetzen; Formulierungen nur auflisten |
| 6 | Ladezeit, Bildgrößen, Kontraste, Tastatur | Opus | umsetzen, nur ohne sichtbare Änderung |
| 7 | Seitentitel, Beschreibungen, Vorschaubilder für geteilte Links | Opus | prüfen und Fehler beheben; Vorschau als Bild zeigen |
| 8 | README auf Englisch und Repo-Beschreibung | Opus | nur Vorschlag (docs/readme-entwurf.md) |
| K | Konsistenz: Zeichnungen, Hände, Linien, Beschriftungen, Abstände, Schilder, Knöpfe | Opus | nur Vorschlag mit Vorher-Nachher; auf die Seite erst nach Freigabe |
| 9 | Git-Geschichte umschreiben (Runbook von A6), vorher Sicherung als Bundle, danach Suche nach privaten Daten auf dem neuen Stand | ich (Opus) | umsetzen; Tabelle alte → neue Hashes |
| 10 | Generalprobe: frische Kopie, Build wie der Workflow mit PH4_SITE=https://ph4-sauerteig.de und PH4_BASE=/, alle Links, PDFs, 404; kein „entwurf“, kein TODO, keine Testseite, keine Ästhetik-Auswahl | Opus | nur prüfen; Fehler werden behoben und die Probe wiederholt |
| T | Testbesucher: kennt die Seite nicht, versucht am Laptop und am Handy ein Brot nur nach der Seite zu backen | Opus | nur prüfen, ändert nichts; danach nichts Neues mehr |
| B | Morgenbericht: erledigt, Entscheidungen, Ansehen, Schritte zum Live-Schalten | ich | — |

Parallel, um Zeit zu sparen (nur wenn du zustimmst): 8 (eigene Datei) und die reinen Prüfphasen von 4, 5 und 7 neben 2. Ihre Korrekturen erst, wenn H fertig ist, damit keine zwei Agenten dieselben Dateien ändern. Höchstens 6 Agenten gleichzeitig. Nach jedem Punkt ein Commit. Fragen sammle ich in docs/morgenbericht-2026-12-23.md und mache mit dem nächsten Punkt weiter.

## 2. Offene Punkte aus der ganzen Arbeit

Siehe die Antwort im Chat; dieselbe Liste wird in den Morgenbericht übernommen.

## Agenten und Reihenfolge (Valentin, Go 2026-12-23 ~04:15)
Bis 07:40 höchstens 2 Agenten, nur Hände, FAQ, Zusammenführung und danach Opus-Prüfungen (4, 5, 7, 8). Punkt 2 erst nach 07:40 (Timer bis 07:45) und erst bei grüner Testsuite. Ab 07:40 höchstens 3 Agenten. Fable nur für Hände, FAQ und Punkt 2; alles andere Opus. Stoppt Fable, macht Opus weiter.
