---
code: BR-07
title: Ciabatta
subtitle: "Dünne, splittrige Kruste und eine offene, glänzende Krume. Zum Belegen oder einfach mit Olivenöl."
order: 7
loaf: { lengthCm: 30, widthCm: 12, sizePlaceholder: true, basket: "blech mit backpapier", yieldLabel: "2 ciabattas", scaledYields: { 0.5: "1 ciabatta", 0.75: "1 großes ciabatta", 1.5: "3 ciabattas", 2: "4 ciabattas" } }  # TODO(valentin): echte Maße; yields: Valentin's text pass (2026-12-22)
# photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
# Valentin, 2026-12-19: the pieces follow the amount (0,5× and 0,75×: 1, not divided; 1×: 2; 1,5×: 3; 2×: 4).
# The dividing step says so per factor (textByFactor, pdfByFactor; at one piece Valentin's text pass, 2026-12-22).
# Its margin note "nur teilen" and the schedule note "teilen" show only where the dough is divided (noteFactors / factors: 1×, 1,5×, 2×; Valentin, 2026-12-20).
variants:
  - id: standard
    label: Standard
    ingredients:  # from incoming/rezepte-sauerteig.md (82 % Hydration, gerechnet; kein Öl); amounts as in Valentin's text pass (part 4)
      - { amount: 500, unit: g, name: "Weizenmehl T55, mind. 12 % Eiweiß" }
      - { amount: 370, unit: g, name: Wasser }
      - { amount: 30, unit: g, name: "Wasser (mit dem Salz)" }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 10, unit: g, name: Salz }
# Valentin, 2026-12-19: the one-day plan is the recommendation and the default
# (the first plan is the one a page opens with).
recommendedPlan: tag
# 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words);
# Valentin's text pass (2026-12-22, incoming/ph4-texte-gesamtstand.md part 4): steps, times,
# hand notes and schedules. Work plan and schedule show the same times; step texts only part-times.
# Valentin, 2026-12-23 (baker check 2, question 13): one-day bulk at 22 °C "6 h";
# the baker's cue "Er wackelt dann und hat Blasen an der Oberfläche." as normal text (answer 7).
plans:
  - id: tag
    label: An einem Tag
    choiceNote: "mild und frisch, mit wenig säure"
    duration: ca. 8 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h", note: "ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter." }
      - { phase: Morgens, text: "Mehl mit 370 g Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + 370 g wasser mischen (autolyse), noch ohne starter + salz", duration: "45 min", note: "autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein." }
      - { phase: Morgens, text: "Starter einarbeiten.", pdf: "starter einarbeiten", duration: "" }
      - { phase: Morgens, text: "Salz mit den restlichen 30 g Wasser einarbeiten.", pdf: "salz + 30 g wasser einarbeiten", duration: "", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Morgens, text: "Stockgare mit 4–5 Runden Dehnen und Falten im Abstand von 30 min, mit nassen Händen. Dann weiter gehen lassen, bis der Teig etwa +70 % Volumen hat. Er wackelt dann und hat Blasen an der Oberfläche. Das Volumen zählt, nicht die Uhr. Ist es kühl, dauert es länger. Die Zeit zählt ab dem Starter.", pdf: "stockgare, 4–5× falten alle 30 min (dehnen, dann coil folds), nasse hände, bis +70 % (ab starter)", duration: "6 h", note: "nasse hände, sonst klebt alles.", extraNote: { text: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem, wie weit der teig schon ist." }, durationNote: "bei etwa 22 °C" }
      - { phase: Nachmittags, text: "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 2 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen.", pdf: "auf bemehlte fläche kippen, nicht entgasen, 2 streifen, auf backpapier, leicht lang ziehen, ruhen", duration: "30–40 min", note: "nicht mehr formen, nur teilen. die luft soll im teig bleiben.", noteFactors: [1, 1.5, 2], textByFactor: { "0.5": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen.", "0.75": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen.", "1.5": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 3 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen.", "2": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 4 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen." }, pdfByFactor: { "0.5": "auf bemehlte fläche kippen, nicht entgasen, auf backpapier, leicht lang ziehen, ruhen", "0.75": "auf bemehlte fläche kippen, nicht entgasen, auf backpapier, leicht lang ziehen, ruhen", "1.5": "auf bemehlte fläche kippen, nicht entgasen, 3 streifen, auf backpapier, leicht lang ziehen, ruhen", "2": "auf bemehlte fläche kippen, nicht entgasen, 4 streifen, auf backpapier, leicht lang ziehen, ruhen" } }
      - { phase: Nachmittags, text: "Den Ofen mit Blech und einer Schale Wasser auf 240 °C vorheizen, am besten schon während der Ruhezeit. Die Ciabattas mit dem Backpapier aufs heiße Blech setzen und 10 min mit Dampf backen. Dann die Wasserschale herausnehmen und 10–15 min fertig backen.", pdf: "ofen mit blech + wasserschale auf 240 °C vorheizen · mit papier aufs heiße blech, 10 min mit dampf · wasser raus, 10–15 min fertig", duration: "20–25 min", bake: true }
      - { phase: Nachmittags, text: "Auf dem Gitter auskühlen lassen.", pdf: "auf dem gitter auskühlen", duration: "30–40 min" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 9.5, kind: starter, label: starter, duration: "über nacht" }
        - { from: 9.5, to: 13, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 13, to: 13.75, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 13.75, to: 19.75, kind: dough, label: stockgare, duration: "6 h" }
        - { from: 19.75, to: 20.33, kind: dough, label: ruhen, duration: "30–40 min" }
        - { from: 20.33, to: 20.71, kind: oven, label: ofen, duration: "20–25 min" }
        - { from: 20.71, to: 21.29, kind: cool, label: auskühlen, duration: "30–40 min" }
      ticks: [0, 9.5, 13, 13.75, 14.25, 14.75, 15.25, 15.75, 16.25, 19.75, 20.33]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 9.5, text: "nochmal füttern", row: 1, align: left }
        - { at: 13, text: "mehl + wasser mischen", row: 2, align: left }
        - { at: 13.75, text: "starter + salz rein", row: 0, align: left }
        - { at: 14.75, text: "falten, nasse hände", row: 1, align: left }
        - { at: 19.75, text: "teilen", row: 2, align: left, factors: [1, 1.5, 2] }
        - { at: 20.33, text: "ab in den ofen", row: 0, align: right }
  - id: nacht
    label: Über Nacht
    choiceNote: "für ein stärkeres sauerteig-aroma"
    duration: ca. 21 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h", note: "ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter." }
      - { phase: Mittags, text: "Mehl mit 370 g Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + 370 g wasser mischen (autolyse), noch ohne starter + salz", duration: "45 min", note: "autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein." }
      - { phase: Mittags, text: "Starter einarbeiten.", pdf: "starter einarbeiten", duration: "" }
      - { phase: Mittags, text: "Salz mit den restlichen 30 g Wasser einarbeiten.", pdf: "salz + 30 g wasser einarbeiten", duration: "", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Mittags, text: "Stockgare mit 4–5 Runden Dehnen und Falten im Abstand von 30 min, mit nassen Händen. Sie läuft hier nur bis etwa +40 % Volumen. Die Zeit zählt ab dem Starter.", pdf: "stockgare, 4–5× falten alle 30 min (dehnen, dann coil folds), nasse hände, nur bis +40 % (ab starter)", duration: "3–4 h", note: "nasse hände, sonst klebt alles.", extraNote: { text: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem, wie weit der teig schon ist." }, durationNote: "bei etwa 22 °C" }
      - { phase: Nachmittags, text: "Den Teig in der Schüssel abdecken und in den Kühlschrank stellen.", pdf: "in der schüssel abgedeckt in den kühlschrank", duration: "12–16 h", note: "schüssel einölen, damit der teig am morgen gut rausrutscht." }
      - { phase: Tag 2, text: "Den Teig aus dem Kühlschrank nehmen und bei Raumtemperatur stehen lassen, damit er nicht mehr kalt ist.", pdf: "bei raumtemperatur stehen lassen, bis er nicht mehr kalt ist", duration: "1–2 h" }
      - { phase: Tag 2, text: "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 2 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen.", pdf: "auf bemehlte fläche kippen, nicht entgasen, 2 streifen, auf backpapier, leicht lang ziehen, ruhen", duration: "30–40 min", note: "nicht mehr formen, nur teilen. die luft soll im teig bleiben.", noteFactors: [1, 1.5, 2], textByFactor: { "0.5": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen.", "0.75": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen.", "1.5": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 3 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen.", "2": "Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 4 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen." }, pdfByFactor: { "0.5": "auf bemehlte fläche kippen, nicht entgasen, auf backpapier, leicht lang ziehen, ruhen", "0.75": "auf bemehlte fläche kippen, nicht entgasen, auf backpapier, leicht lang ziehen, ruhen", "1.5": "auf bemehlte fläche kippen, nicht entgasen, 3 streifen, auf backpapier, leicht lang ziehen, ruhen", "2": "auf bemehlte fläche kippen, nicht entgasen, 4 streifen, auf backpapier, leicht lang ziehen, ruhen" } }
      - { phase: Tag 2, text: "Den Ofen mit Blech und einer Schale Wasser auf 240 °C vorheizen, am besten schon während der Ruhezeit. Die Ciabattas mit dem Backpapier aufs heiße Blech setzen und 10 min mit Dampf backen. Dann die Wasserschale herausnehmen und 10–15 min fertig backen.", pdf: "ofen mit blech + wasserschale auf 240 °C vorheizen · mit papier aufs heiße blech, 10 min mit dampf · wasser raus, 10–15 min fertig", duration: "20–25 min", bake: true }
      - { phase: Tag 2, text: "Auf dem Gitter auskühlen lassen.", pdf: "auf dem gitter auskühlen", duration: "30–40 min" }
    # Valentin, 2026-12-23 (answer 25): the fridge is drawn as the mean of
    # 12–16 h (14 h), as in the other plans. Start 21:00 like the other plans
    # so nothing lies before 06:00 (Valentin, 2026-12-23: "Vor 6 Uhr macht
    # keiner etwas"); with 18:00 the dough came out of the fridge at 03:45.
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 12, kind: starter, label: starter, duration: "über nacht" }
        - { from: 12, to: 15.5, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 15.5, to: 16.25, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 16.25, to: 19.75, kind: dough, label: stockgare, duration: "3–4 h" }
        - { from: 19.75, to: 33.75, kind: fridge, label: kühlschrank, duration: "12–16 h" }
        - { from: 33.75, to: 35.25, kind: dough, label: akklimatisieren, duration: "1–2 h" }
        - { from: 35.25, to: 35.83, kind: dough, label: ruhen, duration: "30–40 min" }
        - { from: 35.83, to: 36.21, kind: oven, label: ofen, duration: "20–25 min" }
        - { from: 36.21, to: 36.79, kind: cool, label: auskühlen, duration: "30–40 min" }
      ticks: [0, 12, 15.5, 16.25, 16.75, 17.25, 17.75, 18.25, 18.75, 19.75, 33.75, 35.25, 35.83]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 12, text: "nochmal füttern", row: 1, align: left }
        - { at: 15.5, text: "mehl + wasser mischen", row: 2, align: left }
        - { at: 16.25, text: "starter + salz rein", row: 0, align: left }
        - { at: 17.25, text: "falten, nasse hände", row: 1, align: left }
        - { at: 19.75, text: "abdecken, kühlschrank", row: 2, align: left }
        - { at: 35.25, text: "teilen", row: 1, align: left, factors: [1, 1.5, 2] }
        - { at: 35.83, text: "ab in den ofen", row: 0, align: right }
bakeTimeHint: false  # loaf hint does not fit tin/tray bakes, TODO(valentin): eigene werte
published: true
---
