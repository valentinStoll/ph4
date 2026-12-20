---
code: BR-07
title: Ciabatta
subtitle: "Dünne, splittrige Kruste und eine offene, glänzende Krume. Zum Belegen oder einfach mit Olivenöl."
order: 7
loaf: { lengthCm: 30, widthCm: 12, sizePlaceholder: true, basket: "blech mit backpapier", yieldLabel: "2 Ciabatta", scaledYields: { 0.5: "1 Ciabatta", 0.75: "1 großes Ciabatta", 1.5: "3 Ciabatta", 2: "4 Ciabatta" } }  # TODO(valentin): echte Maße
# photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
# Round 8, block 52 and 2026-12-19: header per factor 1 / 1 großes / 2 / 3 / 4 Ciabatta. TODO(valentin): noch nicht final bestätigt.
# Valentin, 2026-12-19: the pieces follow the amount (0,5× and 0,75×: 1, not divided; 1×: 2; 1,5×: 3; 2×: 4).
# The dividing step says so per factor (textByFactor, pdfByFactor); "Nicht teilen" / "nicht teilen" at one piece is a draft, TODO(valentin).
# Its margin note "nur teilen" and the schedule note "teilen" show only where the dough is divided (noteFactors / factors: 1×, 1,5×, 2×; Valentin, 2026-12-20).
variants:
  - id: standard
    label: Standard
    ingredients:  # Entwurf aus incoming/rezepte-sauerteig.md (82 % Hydration, gerechnet; kein Öl), TODO(valentin): prüfen
      - { amount: 500, unit: g, name: "Weizenmehl T55, mind. 12 % Eiweiß" }
      - { amount: 370, unit: g, name: Wasser }
      - { amount: 30, unit: g, name: "Wasser (mit dem Salz)" }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 10, unit: g, name: Salz }
# Valentin, 2026-12-19: the one-day plan is the recommendation and the default
# (the first plan is the one a page opens with).
recommendedPlan: tag
# 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words);
# overnight Stockgare 2–3 h (Valentin), its schedule segment 3–4 h from the starter.
# 2026-12-20 (order point 4): the schedule counts the overnight Stockgare with 2,5 h
# (Valentin), so everything after it starts 30 min later (bar lower bound + 15 min
# as at the loaves: 1 h starter and salt + 2,5 h + 15 min). The total stays "ca. 27 h"
# (morning feed to out of the oven, rounded to whole hours as on every recipe: 27,05 h).
plans:  # Entwurf aus incoming/rezepte-sauerteig.md, pdf lines: TODO(valentin): prüfen
  - id: tag
    label: An einem Tag
    choiceNote: "mild und frisch, mit wenig säure"
    duration: ca. 10 h
    steps:
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h" }
      - { phase: Morgens, text: "Mehl mit 370 g Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + 370 g wasser mischen (autolyse)", duration: "45 min", note: "autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein." }
      - { phase: Morgens, text: "Starter einarbeiten und 30 min ruhen lassen.", pdf: "starter einarbeiten, 30 min ruhen", duration: "30 min" }
      - { phase: Morgens, text: "Salz mit den restlichen 30 g Wasser einarbeiten und 30 min ruhen lassen.", pdf: "salz + 30 g wasser einarbeiten, 30 min ruhen", duration: "30 min", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Mittags, text: "Stockgare mit 4–5 Runden Dehnen und Falten im Abstand von 30 min, mit nassen Händen. Dann weiter gehen lassen, bis der Teig etwa +70 % Volumen hat.", pdf: "stockgare, 4–5× falten alle 30 min (dehnen, dann coil folds), nasse hände, bis +70 %", duration: "ca. 3 h", note: "nasse hände, sonst klebt alles.", extraNote: { text: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist." } }
      - { phase: Nachmittags, text: "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 2 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.", pdf: "auf bemehlte fläche kippen, nicht entgasen, 2 streifen, auf backpapier, leicht lang ziehen, ruhen", duration: "30–40 min", note: "nicht mehr formen, nur teilen. die luft soll im teig bleiben.", noteFactors: [1, 1.5, 2], textByFactor: { "0.5": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Nicht teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.", "0.75": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Nicht teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.", "1.5": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 3 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.", "2": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 4 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen." }, pdfByFactor: { "0.5": "auf bemehlte fläche kippen, nicht entgasen, nicht teilen, auf backpapier, leicht lang ziehen, ruhen", "0.75": "auf bemehlte fläche kippen, nicht entgasen, nicht teilen, auf backpapier, leicht lang ziehen, ruhen", "1.5": "auf bemehlte fläche kippen, nicht entgasen, 3 streifen, auf backpapier, leicht lang ziehen, ruhen", "2": "auf bemehlte fläche kippen, nicht entgasen, 4 streifen, auf backpapier, leicht lang ziehen, ruhen" } }
      - { phase: Nachmittags, text: "Den Ofen mit Blech und einer Schale Wasser auf 240 °C vorheizen, am besten schon während der Ruhezeit. Die Ciabatta mit dem Backpapier aufs heiße Blech setzen und 10 min mit Dampf backen. Dann die Wasserschale herausnehmen und 10–15 min fertig backen.", pdf: "ofen mit blech + wasserschale auf 240 °C vorheizen · mit papier aufs heiße blech, 10 min mit dampf · wasser raus, 10–15 min fertig", duration: "20–25 min", bake: true }
      - { phase: Nachmittags, text: "30–40 min auskühlen lassen.", pdf: "auskühlen", duration: "30–40 min" }
    schedule:
      start: { day: tag 1, clock: "06:30" }
      segments:
        - { from: 0, to: 3.5, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 3.5, to: 4.25, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 4.25, to: 8.5, kind: dough, label: stockgare, duration: "ca. 4 h" }
        - { from: 8.5, to: 9.17, kind: dough, label: ruhen, duration: "30–40 min" }
        - { from: 9.17, to: 9.55, kind: oven, label: ofen, duration: "20–25 min" }
        - { from: 9.55, to: 10.17, kind: cool, label: auskühlen, duration: "30–40 min" }
      ticks: [0, 3.5, 4.25, 4.75, 5.25, 5.75, 6.25, 6.75, 8.5, 9.17]
      notes:
        - { at: 0, text: "starter füttern", row: 0, align: left }
        - { at: 3.5, text: "mehl + wasser mischen", row: 1, align: left }
        - { at: 4.25, text: "starter + salz rein", row: 0, align: left }
        - { at: 5.25, text: "falten, nasse hände", row: 2, align: left }
        - { at: 8.5, text: "teilen", row: 1, align: left, factors: [1, 1.5, 2] }
        - { at: 9.17, text: "ab in den ofen", row: 0, align: right }
  - id: nacht
    label: Über Nacht
    choiceNote: "für ein stärkeres sauerteig-aroma"
    duration: ca. 27 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h" }
      - { phase: Morgens, text: "Mehl mit 370 g Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + 370 g wasser mischen (autolyse)", duration: "45 min", note: "autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein." }
      - { phase: Morgens, text: "Starter einarbeiten und 30 min ruhen lassen.", pdf: "starter einarbeiten, 30 min ruhen", duration: "30 min" }
      - { phase: Morgens, text: "Salz mit den restlichen 30 g Wasser einarbeiten und 30 min ruhen lassen.", pdf: "salz + 30 g wasser einarbeiten, 30 min ruhen", duration: "30 min", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Mittags, text: "4–5 Runden Dehnen und Falten im Abstand von 30 min, mit nassen Händen. Die Stockgare läuft hier nur bis etwa +40 % Volumen.", pdf: "stockgare, 4–5× falten alle 30 min (dehnen, dann coil folds), nasse hände, nur bis +40 %", duration: "2–3 h", note: "nasse hände, sonst klebt alles.", extraNote: { text: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist." } }
      - { phase: Mittags, text: "Den Teig in eine geölte Dose geben und in den Kühlschrank stellen.", pdf: "in geölter dose in den kühlschrank", duration: "12–16 h" }
      - { phase: Tag 2, text: "Den Teig 1–2 h bei Raumtemperatur akklimatisieren lassen.", pdf: "bei raumtemperatur akklimatisieren", duration: "1–2 h" }
      - { phase: Tag 2, text: "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 2 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.", pdf: "auf bemehlte fläche kippen, nicht entgasen, 2 streifen, auf backpapier, leicht lang ziehen, ruhen", duration: "30–40 min", note: "nicht mehr formen, nur teilen. die luft soll im teig bleiben.", noteFactors: [1, 1.5, 2], textByFactor: { "0.5": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Nicht teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.", "0.75": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Nicht teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.", "1.5": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 3 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.", "2": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 4 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen." }, pdfByFactor: { "0.5": "auf bemehlte fläche kippen, nicht entgasen, nicht teilen, auf backpapier, leicht lang ziehen, ruhen", "0.75": "auf bemehlte fläche kippen, nicht entgasen, nicht teilen, auf backpapier, leicht lang ziehen, ruhen", "1.5": "auf bemehlte fläche kippen, nicht entgasen, 3 streifen, auf backpapier, leicht lang ziehen, ruhen", "2": "auf bemehlte fläche kippen, nicht entgasen, 4 streifen, auf backpapier, leicht lang ziehen, ruhen" } }
      - { phase: Tag 2, text: "Den Ofen mit Blech und einer Schale Wasser auf 240 °C vorheizen, am besten schon während der Ruhezeit. Die Ciabatta mit dem Backpapier aufs heiße Blech setzen und 10 min mit Dampf backen. Dann die Wasserschale herausnehmen und 10–15 min fertig backen.", pdf: "ofen mit blech + wasserschale auf 240 °C vorheizen · mit papier aufs heiße blech, 10 min mit dampf · wasser raus, 10–15 min fertig", duration: "20–25 min", bake: true }
      - { phase: Tag 2, text: "30–40 min auskühlen lassen.", pdf: "auskühlen", duration: "30–40 min" }
    schedule:
      start: { day: vorabend, clock: "18:00" }
      segments:
        # design-7.2: two starter segments as in BR-01 to BR-04 (evening feed over night, morning feed 3–6 h).
        - { from: 0, to: 12, kind: starter, label: starter, duration: "über nacht" }
        - { from: 12, to: 16, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 16, to: 16.75, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 16.75, to: 20.5, kind: dough, label: stockgare, duration: "3–4 h" }
        - { from: 20.5, to: 36.5, kind: fridge, label: kühlschrank, duration: "12–16 h" }
        - { from: 36.5, to: 38, kind: dough, label: akklimatisieren, duration: "1–2 h" }
        - { from: 38, to: 38.67, kind: dough, label: ruhen, duration: "30–40 min" }
        - { from: 38.67, to: 39.05, kind: oven, label: ofen, duration: "20–25 min" }
        - { from: 39.05, to: 39.67, kind: cool, label: auskühlen, duration: "30–40 min" }
      ticks: [0, 12, 16, 16.75, 17.25, 17.75, 18.25, 18.75, 19.25, 20.5, 36.5, 38, 38.67]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 12, text: "nochmal füttern", row: 1, align: left }
        - { at: 16, text: "mehl + wasser mischen", row: 2, align: left }
        - { at: 16.75, text: "starter + salz rein", row: 0, align: left }
        - { at: 17.75, text: "falten, nasse hände", row: 1, align: left }
        - { at: 20.5, text: "in die dose, kühlschrank", row: 2, align: left }
        - { at: 38, text: "teilen", row: 1, align: left, factors: [1, 1.5, 2] }
        - { at: 38.67, text: "ab in den ofen", row: 0, align: right }
bakeTimeHint: false  # loaf hint does not fit tin/tray bakes, TODO(valentin): eigene werte
published: true
---
