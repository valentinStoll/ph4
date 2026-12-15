# pH4 – Übergabepaket für Claude Code

Dieses Paket ist der Startpunkt für das neue Repo. Claude Code liest `CLAUDE.md` automatisch.

| Datei / Ordner | Inhalt |
|---|---|
| `CLAUDE.md` | Regeln für Claude Code (Stack, Sprache, was verboten ist) |
| `docs/SPEC.md` | komplette Design-Spezifikation aus unseren Entscheidungen |
| `docs/PLAN.md` | Aufgaben in 6 Phasen mit Abnahmekriterien |
| `docs/LOOP.md` | Start-Befehl für die Nacht, Checkliste vor dem Schlafen |
| `progress.md` | Fortschritt, Annahmen, Fragen an dich (füllt Claude Code) |
| `.claude/agents/` | Builder, Verifier, Reviewer |
| `reference/mockups/` | die finalen Mockups als Vorlage |
| `public/assets`, `public/photos` | Texturen, Sprites, gegradete Fotos |
| `tools/photo_look.py` | Skript für den Foto-Look |
| `content/recipes/` | 3 Rezept-Platzhalter + Starter (Struktur, keine finalen Texte) |
| `content/rohmaterial-aus-chat.md` | Tipps und Fehler aus deinem Sauerteig-Chat, **privat, wird nicht veröffentlicht** |

Annahmen, die ich getroffen habe (bitte prüfen):
- Die drei Platzhalter-Rezepte (Weizenbrot, Vollkornbrot, Toast) sind nur Beispiele, bis du die Top 5 festlegst.
- Ablauf und Zeitplan von BR-01 sind aus dem Chat rekonstruiert, Maße der Laibe geschätzt.
- Mengen von BR-02 sind geschätzt (50/50, ca. 72 %).
- `rohmaterial-aus-chat.md` steht in `.gitignore`, damit es nicht öffentlich auf GitHub landet.
