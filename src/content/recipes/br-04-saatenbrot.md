---
code: BR-04
title: Saatenbrot
subtitle: "Hanf und Leinsamen. Nussiges Aroma, saftige Krume und knusprige Leinsamen auf der Kruste."
order: 4
loaf: { lengthCm: 25, widthCm: 20, heightCm: 10, sizeApprox: true, basket: "gärkorb rund ø 22 cm" }  # Valentin, 2026-12-19: ca. 25 × 20 cm, Höhe ca. 10 cm
# photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
variants:
  - id: standard
    label: Standard
    ingredients:  # from incoming/rezepte-sauerteig.md (normale Größe); amounts as in Valentin's text pass (part 4)
      # Einbau 09 (Valentin 2026-12-19): the light flours are one entry, as in BR-03; water unchanged
      - { amount: 475, unit: g, name: "Weizenmehl T65/T55/550 S-Fit" }
      - { amount: 100, unit: g, name: Weizenvollkornmehl }
      - { amount: 385, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
      - { amount: 30, unit: g, name: "Leinsamen (Quellstück)" }
      - { amount: 60, unit: g, name: "Wasser, kochend (Quellstück)" }
      - { amount: 20, unit: g, name: Hanfsamen }
      # Valentin, 2026-12-23: "1 Handvoll" stays at every amount; only at 2× "1 Handvoll pro Laib".
      - { amount: 1, unit: Handvoll, name: Leinsamen für die Kruste, fixed: true, scaledAmounts: { "2": "1 Handvoll pro Laib" } }
# Round 6, block 33: Valentin recommends this plan (it is also the default).
recommendedPlan: nacht
# 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words);
# the shaping step uses the sentences of BR-01 to BR-03.
# The Vernähen sentence ("Dann den Teig im Wechsel von links und von rechts über die Naht
# ziehen.", Valentin 2026-12-20, also at the round basket) and its pdf word at the basket step: in his
# text pass (part 4), no draft any more (Valentin, 2026-12-23).
# Valentin's text pass (2026-12-22, incoming/ph4-texte-gesamtstand.md part 4): steps, times,
# hand notes and schedules. Work plan and schedule show the same times; step texts only part-times.
# Valentin, 2026-12-23 (answer 22): the soaker is made before the dough work starts
# (drawn 15 min before the autolyse), about 1 h passes until it goes in.
# "gärkorb großzügig bemehlen" stays at the step that puts the dough into the basket.
plans:
  - id: nacht
    label: Über Nacht
    choiceNote: "für mehr aroma und bessere verträglichkeit"
    duration: ca. 23 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h", note: "ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter." }
      - { phase: Mittags, text: "30 g Leinsamen mit 60 g kochendem Wasser übergießen und quellen lassen (Quellstück), noch bevor der Teig losgeht. Bis es in den Teig kommt, vergeht etwa 1 h, dann ist es kalt genug. Du kannst es auch schon am Vorabend machen, dann kommt es abgekühlt in den Kühlschrank.", pdf: "30 g leinsamen mit 60 g kochendem wasser (quellstück), vor dem teig, nach etwa 1 h kalt genug", duration: "5 min", note: "leinsamen müssen vorher quellen, sonst ziehen sie dem teig das wasser." }
      - { phase: Mittags, text: "Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + wasser mischen (autolyse), noch ohne starter + salz", duration: "45 min", note: "autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein." }
      - { phase: Mittags, text: "Starter einarbeiten.", pdf: "starter einarbeiten", duration: "" }
      - { phase: Mittags, text: "Salz, das abgekühlte Quellstück und 20 g Hanfsamen einarbeiten. Der Teig wirkt kurz zerrissen, das gibt sich beim Falten.", pdf: "salz, quellstück + 20 g hanfsamen einarbeiten", duration: "", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Mittags, text: "Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Die Zeit zählt ab dem Starter.", pdf: "stockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), bis +30–40 % (ab starter)", duration: "5–6 h", note: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem, wie weit der teig schon ist.", durationNote: "bei etwa 22 °C" }
      - { phase: Abends, text: "Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Statt Gärkorb geht auch eine Schüssel mit Tuch, sie sollte aber höchstens zu zwei Dritteln voll sein.", pdf: "vorformen, 20 min ruhen, straff formen", duration: "35 min" }
      - { phase: Abends, text: "Den geformten Teigling oben kurz anfeuchten, in eine Schüssel mit Leinsamen drücken und mit der Saatenseite nach unten in den Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.", pdf: "oben anfeuchten, in leinsamen, saatenseite unten in den gärkorb, vernähen", duration: "5 min", note: "gärkorb großzügig bemehlen" }
      - { phase: Abends, text: "Abgedeckt in den Kühlschrank.", pdf: "abgedeckt in den kühlschrank", duration: "12–14 h" }
      - { phase: Tag 2, text: "Topf 45 min auf 250 °C vorheizen und dann bemehlen. Den Teig direkt aus dem Kühlschrank leicht bemehlen, aus dem Gärkorb in den heißen Topf stürzen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C.", pdf: "topf 45 min auf 250 °C vorheizen · topf und teig bemehlen, kalt in den topf stürzen, 1 cm einschneiden · 20 min mit deckel 250 °C · 25–30 min ohne deckel 220 °C", duration: "1,5 h", bake: true }
      - { phase: Tag 2, text: "Auf dem Gitter auskühlen lassen.", pdf: "auf dem gitter auskühlen", duration: "mind. 2 h" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 12.5, kind: starter, label: starter, duration: "über nacht" }
        - { from: 12.5, to: 16, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 16, to: 16.75, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 16.75, to: 22, kind: dough, label: stockgare, duration: "5–6 h" }
        - { from: 22, to: 22.67, kind: dough, label: formen, duration: "40 min" }
        - { from: 22.67, to: 35.67, kind: fridge, label: kühlschrank, duration: "12–14 h" }
        - { from: 35.67, to: 36.47, kind: oven, label: ofen, duration: "45–50 min" }
        - { from: 36.47, to: 38.47, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 12.5, 15.75, 16, 16.75, 17.25, 17.75, 18.25, 18.75, 22, 22.67, 34.92, 35.67]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 12.5, text: "nochmal füttern", row: 1, align: left }
        - { at: 15.75, text: "quellstück ansetzen, mehl + wasser mischen", row: 2, align: left }
        - { at: 16.75, text: "starter + salz + saaten rein", row: 0, align: left }
        - { at: 17.75, text: "dehnen & falten", row: 1, align: left }
        - { at: 22, text: "formen", row: 2, align: left }
        - { at: 34.92, text: "ofen vorheizen", row: 1, align: left }
        - { at: 35.67, text: "einschneiden, ab in den ofen", row: 0, align: right }
  - id: tag
    label: An einem Tag
    choiceNote: "wenn's mal schnell gehen muss"
    duration: ca. 11 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h", note: "ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter." }
      - { phase: Morgens, text: "30 g Leinsamen mit 60 g kochendem Wasser übergießen und quellen lassen (Quellstück), noch bevor der Teig losgeht. Bis es in den Teig kommt, vergeht etwa 1 h, dann ist es kalt genug. Du kannst es auch schon am Vorabend machen, dann kommt es abgekühlt in den Kühlschrank.", pdf: "30 g leinsamen mit 60 g kochendem wasser (quellstück), vor dem teig, nach etwa 1 h kalt genug", duration: "5 min", note: "leinsamen müssen vorher quellen, sonst ziehen sie dem teig das wasser." }
      - { phase: Morgens, text: "Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + wasser mischen (autolyse), noch ohne starter + salz", duration: "45 min", note: "autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein." }
      - { phase: Mittags, text: "Starter einarbeiten.", pdf: "starter einarbeiten", duration: "" }
      - { phase: Mittags, text: "Salz, das abgekühlte Quellstück und 20 g Hanfsamen einarbeiten. Der Teig wirkt kurz zerrissen, das gibt sich beim Falten.", pdf: "salz, quellstück + 20 g hanfsamen einarbeiten", duration: "", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Mittags, text: "Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Die Zeit zählt ab dem Starter.", pdf: "stockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), bis +30–40 % (ab starter)", duration: "5–6 h", note: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem, wie weit der teig schon ist.", durationNote: "bei etwa 22 °C" }
      - { phase: Nachmittags, text: "Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Statt Gärkorb geht auch eine Schüssel mit Tuch, sie sollte aber höchstens zu zwei Dritteln voll sein.", pdf: "vorformen, 20 min ruhen, straff formen", duration: "35 min" }
      - { phase: Abends, text: "Den geformten Teigling oben kurz anfeuchten, in eine Schüssel mit Leinsamen drücken und mit der Saatenseite nach unten in den Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.", pdf: "oben anfeuchten, in leinsamen, saatenseite unten in den gärkorb, vernähen", duration: "5 min", note: "gärkorb großzügig bemehlen" }
      - { phase: Abends, text: "Stückgare im Gärkorb bei Raumtemperatur, bis eine Delle bei der Fingerprobe langsam zurückfedert.", pdf: "stückgare im gärkorb, bis die delle langsam zurückfedert", duration: "1–2 h" }
      - { phase: Abends, text: "Topf auf 250 °C vorheizen (Start noch während der Stückgare).", pdf: "topf auf 250 °C vorheizen (während der stückgare)", duration: "45 min" }
      - { phase: Abends, text: "Den heißen Topf bemehlen. Den Teig leicht bemehlen, aus dem Gärkorb in den Topf stürzen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C.", pdf: "topf und teig bemehlen, in den topf stürzen, 1 cm einschneiden · 20 min mit deckel 250 °C · 25–30 min ohne deckel 220 °C", duration: "45–50 min", bake: true }
      - { phase: Abends, text: "Auf dem Gitter auskühlen lassen.", pdf: "auf dem gitter auskühlen", duration: "mind. 2 h" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 11, kind: starter, label: starter, duration: "über nacht" }
        - { from: 11, to: 14.5, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 14.5, to: 15.25, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 15.25, to: 20.5, kind: dough, label: stockgare, duration: "5–6 h" }
        - { from: 20.5, to: 21.17, kind: dough, label: formen, duration: "40 min" }
        - { from: 21.17, to: 22.67, kind: dough, label: stückgare, duration: "1–2 h" }
        - { from: 22.67, to: 23.47, kind: oven, label: ofen, duration: "45–50 min" }
        - { from: 23.47, to: 25.47, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 11, 14.25, 14.5, 15.25, 15.75, 16.25, 16.75, 17.25, 20.5, 21.17, 21.92, 22.67]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 11, text: "nochmal füttern", row: 1, align: left }
        - { at: 14.25, text: "quellstück ansetzen, mehl + wasser mischen", row: 2, align: left }
        - { at: 15.25, text: "starter + salz + saaten rein", row: 0, align: left }
        - { at: 16.25, text: "dehnen & falten", row: 1, align: left }
        - { at: 20.5, text: "formen", row: 2, align: left }
        - { at: 21.92, text: "ofen vorheizen", row: 1, align: left }
        - { at: 22.67, text: "einschneiden, ab in den ofen", row: 0, align: right }
published: true
---
