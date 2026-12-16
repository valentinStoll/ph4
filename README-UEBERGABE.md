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

## Rezept veröffentlichen

Jedes Rezept hat zwei Schalter im Kopf der Datei (`src/content/recipes/br-0X-….md`):

- `published: true | false` entscheidet, ob das Rezept auf der fertigen Seite erscheint. Bei `false` fehlt es überall im Build: Startseite, Navigation, Seite, PDF, OG-Bild und Sitemap. Nur in `npm run dev` ist es sichtbar, mit einem kleinen Etikett "entwurf".
- `draft: true | false` heißt: die Texte sind noch Entwurf (aus deinen Notizen umformuliert oder mit `TODO(valentin)` offen). Das Feld ändert nichts an der Seite, es ist deine Merkhilfe.

So geht ein Rezept online:

1. **Fotos ablegen** in `src/assets/photos/`: ein Foto vom ganzen Laib (Querformat 4:3, mindestens 1440 px breit, graduiert wie die anderen, mit `tools/photo_look.py`) und ein Foto der Krume (4:3, mindestens 800 px breit). JPG, PNG, WebP oder AVIF.
2. **Fotos eintragen**: Zeile `photos: { loaf: /photos/<datei>.jpg, crumb: /photos/<datei>.jpg }` einfügen (die Platzhalterzeile `# photos: …` ersetzen). Ohne Fotos lässt sich ein Rezept nicht auf `published: true` setzen, der Build bricht dann mit einer Fehlermeldung ab.
3. **Texte prüfen**: alle `TODO(valentin)` ersetzen (Untertitel, Maße, Mengen, Temperaturen, Zeiten, FAQ). Mit `grep -n "TODO(valentin)" src/content/recipes/<datei>.md` findest du sie. Dann `draft: true` auf `draft: false` setzen.
4. **Freischalten**: `published: false` auf `published: true` setzen.
5. **Bauen und ansehen**: `npm run build`. Danach erscheinen automatisch: die Zeile auf der Startseite (mit Foto bei Hover), der Eintrag in der Navigation, die Seite `/rezepte/<name>/`, das PDF (`/pdf/<name>.pdf` mit Vorschaubild), das OG-Bild für Link-Vorschauen und der Eintrag in der Sitemap. Die Zahl "n brote" auf der Startseite zählt mit.
6. **Schalter `PH4_ONLY_PUBLISHED`**: Bis zum Start zeigen `npm run dev` und `npm run build` alle Rezepte, unveröffentlichte mit dem Etikett "entwurf". Mit `PH4_ONLY_PUBLISHED=1 npm run build` (oder `PH4_ONLY_PUBLISHED=1 npm run dev`) verschwinden unveröffentlichte Rezepte überall: Seiten, Liste, Navigation, Sitemap, PDFs, Vorschaubilder. Zum Start den Schalter im Deploy-Workflow setzen.

**PDF-Zeilen:** Jeder Arbeitsschritt kann ein eigenes Feld `pdf: "…"` haben: deine kurze Formulierung für die Zeile auf dem PDF-Blatt (z. B. `pdf: "starter + salz einarbeiten"`). Ohne das Feld steht der ganze Schritttext auf dem Blatt, nichts wird automatisch abgeschnitten. Die Dauer hängt das Blatt selbst an, Grammangaben rechnet es für 0,5×/1,5×/2× um. Die jetzigen `pdf`-Zeilen sind Entwürfe (Kommentar `# pdf lines: Entwurf, TODO(valentin): prüfen` bei `plans:`). Der Tipp unten auf dem Blatt ist eine Zeile lang (höchstens etwa 26 Zeichen): die erste Randnotiz oder FAQ-Antwort, die so kurz ist; gibt es keine, steht dort ein `TODO(valentin)`.

Der Test `tests/published.spec.ts` prüft nach jedem Build, dass kein unveröffentlichtes Rezept in `dist/` steckt, und dass jedes veröffentlichte Rezept beide Pläne hat ("Über Nacht" mit Kühlschrank, "An einem Tag" ohne).
