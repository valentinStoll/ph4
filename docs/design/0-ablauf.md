# Design-Runde: Ablauf und Regeln

Stand: 2026-12-18. Branch `design/final`, abgezweigt vom Tag `sicherung-nach-review` (4a57070, Ende von `review/agenten`). Nur auf `design/final` arbeiten. Nicht pushen, nicht deployen. Valentin entscheidet am Ende, ob `design/final` übernommen wird.

## Regeln für alle Agenten

- Grundlage: `docs/DESIGN-BRIEF.md`, dazu CLAUDE.md, docs/SPEC.md, progress.md, REPORT.md, docs/review/ (bisherige Entscheidungen).
- Jede Änderung ist ein eigener Commit mit Nummer im Commit-Text, damit Valentin einzelne Punkte per `git revert` zurücknehmen kann.
- Jede Phase wird in `docs/design/` protokolliert: was, wo, warum, vorher/nachher-Screenshots, Commit-Hash.
- Screenshots und Videos nur in `.shots/design/`. Vor jeder Phase `df -h`; bei unter 5 GB frei stoppen.
- Valentins Texte (Intro, Über pH4, Untertitel, Variantenhinweise, Handschrift-Notizen, FAQ mit Herkunft Valentin, Starter- und Rezepttexte) werden nicht geändert. Mengen, Zeiten und Temperaturen auch nicht. Solche Punkte kommen unter „Valentin fragen“.
- Getroffene Entscheidungen bleiben (Layout der Rezeptseite, Notizen, Mehl-Blatt, Über pH4, Speisekarten-Übersicht usw.): verfeinern ja, umbauen nein.
- Fotos werden nie bearbeitet (kein Zuschnitt, keine Größenänderung, kein Look, keine Umwandlung). Den Look legt Valentin selbst an, bevor er ein Foto liefert.

## Reihenfolge

1. Agent 7 (fable): Arbeitspläne und PDF-Texte → `7-arbeitsplaene.md`. Er läuft allein, weil er Inhalte ändern darf und dafür neu baut.
2. Phase A, parallel, nur lesen: Agent 8 (opus) Animation → `8-animation.md`; Agent 9 (opus) visuelles Design → `9-design.md`.
3. Phase B: Agent 10 (fable) Design-Lead → `10-plan.md`.
4. Phase C: Agent 11 (fable) setzt um, ein Commit pro Punkt; Agent 12 (opus) prüft jeden Commit (Screenshots bei 1512, 1280 und 390 vorher und nachher, Videos bei Animationen, volle Suite, Build mit PDFs, Performance). Pro Punkt höchstens 2 Nachbesserungen, danach `git revert` und „Valentin fragen“.
5. Abschluss: `ergebnis.md` mit allem Umgesetzten (vorher/nachher), allem Zurückgenommenen und „Valentin fragen“.
