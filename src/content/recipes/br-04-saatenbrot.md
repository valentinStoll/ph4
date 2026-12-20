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
    ingredients:  # Entwurf aus incoming/rezepte-sauerteig.md (normale Größe), TODO(valentin): prüfen
      # Einbau 09 (Valentin 2026-12-19): the light flours are one entry, as in BR-03; water unchanged
      - { amount: 475, unit: g, name: "Weizenmehl T65/T55/550 S-Fit" }
      - { amount: 100, unit: g, name: Weizenvollkornmehl }
      - { amount: 385, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
      - { amount: 30, unit: g, name: "Leinsamen (Quellstück)" }
      - { amount: 60, unit: g, name: "Wasser, kochend (Quellstück)" }
      - { amount: 20, unit: g, name: Hanfsamen }
      - { amount: 1, unit: Handvoll, name: Leinsamen für die Kruste, fixed: true }
# Round 6, block 33: Valentin recommends this plan (it is also the default).
recommendedPlan: nacht
# 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words);
# the shaping step uses the sentences of BR-01 to BR-03.
# TODO(valentin): draft, the Vernähen sentence and its pdf word at the basket step.
plans:  # Entwurf aus incoming/rezepte-sauerteig.md (Grundablauf Laib), pdf lines: TODO(valentin): prüfen
  - id: nacht
    label: Über Nacht
    choiceNote: "für mehr aroma und bessere verträglichkeit"
    duration: ca. 25 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Vorabend, text: "30 g Leinsamen mit 60 g kochendem Wasser übergießen und quellen lassen (Quellstück). Es braucht mindestens 2 h und muss vor dem Einarbeiten komplett abgekühlt sein.", pdf: "30 g leinsamen mit 60 g kochendem wasser (quellstück), mind. 2 h, ganz abkühlen", duration: "5 min", note: "leinsamen müssen vorher quellen, sonst ziehen sie dem teig das wasser." }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h" }
      - { phase: Mittags, text: "Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + wasser mischen (autolyse), noch ohne starter + salz", duration: "45 min", note: "autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein." }
      - { phase: Mittags, text: "Starter einarbeiten und 30 min ruhen lassen.", pdf: "starter einarbeiten, 30 min ruhen", duration: "30 min" }
      - { phase: Mittags, text: "Salz, das abgekühlte Quellstück und 20 g Hanfsamen einarbeiten und 30 min ruhen lassen. Der Teig wirkt kurz zerrissen, das gibt sich beim Falten.", pdf: "salz, quellstück + 20 g hanfsamen einarbeiten, 30 min ruhen", duration: "30 min", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Nachmittags, text: "Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Ab dem Starter gerechnet sind das etwa 5–6 h.", pdf: "stockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), bis +30–40 % (5–6 h ab starter)", duration: "4–5 h", note: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist." }
      - { phase: Abends, text: "Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Statt Gärkorb geht auch eine Schüssel mit Tuch, sie sollte aber höchstens zu zwei Dritteln voll sein.", pdf: "vorformen, 20 min ruhen, straff formen", duration: "35 min" }
      - { phase: Abends, text: "Den geformten Teigling oben kurz anfeuchten, in eine Schüssel mit Leinsamen drücken und mit der Saatenseite nach unten in den Gärkorb legen. Dann die Naht vernähen, also kleine Teiglaschen im Wechsel von links und von rechts über die Naht ziehen, vom hinteren bis zum vorderen Ende.", pdf: "oben anfeuchten, in leinsamen, saatenseite unten in gärkorb, vernähen", duration: "5 min", note: "gärkorb großzügig bemehlen" }
      - { phase: Abends, text: "Abgedeckt in den Kühlschrank.", pdf: "abgedeckt in kühlschrank", duration: "12–14 h" }
      - { phase: Tag 2, text: "Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C.", pdf: "topf 50 min auf 250 °C vorheizen · kalt stürzen, bemehlen, 1 cm einschneiden · 20 min mit deckel 250 °C · 25–30 min ohne deckel 220 °C", duration: "1,5 h", bake: true }
      - { phase: Tag 2, text: "Mindestens 2 h auf dem Gitter auskühlen lassen.", pdf: "mind. 2 h auf dem gitter auskühlen", duration: "2 h" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 12.5, kind: starter, label: starter, duration: "über nacht" }
        - { from: 12.5, to: 16, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 16, to: 16.75, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 16.75, to: 22.5, kind: dough, label: stockgare, duration: "5–6 h" }
        - { from: 22.5, to: 23.17, kind: dough, label: formen, duration: "40 min" }
        - { from: 23.17, to: 36.17, kind: fridge, label: kühlschrank, duration: "12–14 h" }
        - { from: 36.17, to: 37, kind: oven, label: ofen, duration: "45–50 min" }
        - { from: 37, to: 39, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 12.5, 16, 16.75, 17.25, 17.75, 18.25, 18.75, 22.5, 23.17, 35.33, 36.17]
      notes:
        - { at: 0, text: "starter füttern, quellstück ansetzen", row: 0, align: left }
        - { at: 12.5, text: "nochmal füttern", row: 1, align: left }
        - { at: 16, text: "mehl + wasser mischen", row: 2, align: left }
        - { at: 16.75, text: "starter + salz + saaten rein", row: 0, align: left }
        - { at: 17.75, text: "dehnen & falten", row: 1, align: left }
        - { at: 22.5, text: "formen", row: 2, align: left }
        - { at: 35.33, text: "ofen vorheizen", row: 1, align: left }
        - { at: 36.17, text: "einschneiden, ab in den ofen", row: 0, align: right }
  - id: tag
    label: An einem Tag
    choiceNote: "wenn's mal schnell gehen muss"
    duration: ca. 13 h
    steps:
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h" }
      - { phase: Morgens, text: "30 g Leinsamen mit 60 g kochendem Wasser übergießen und quellen lassen (Quellstück). Es braucht mindestens 2 h und muss vor dem Einarbeiten komplett abgekühlt sein.", pdf: "30 g leinsamen mit 60 g kochendem wasser (quellstück), mind. 2 h, ganz abkühlen", duration: "5 min", note: "leinsamen müssen vorher quellen, sonst ziehen sie dem teig das wasser." }
      - { phase: Mittags, text: "Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + wasser mischen (autolyse), noch ohne starter + salz", duration: "45 min", note: "autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein." }
      - { phase: Mittags, text: "Starter einarbeiten und 30 min ruhen lassen.", pdf: "starter einarbeiten, 30 min ruhen", duration: "30 min" }
      - { phase: Mittags, text: "Salz, das abgekühlte Quellstück und 20 g Hanfsamen einarbeiten und 30 min ruhen lassen. Der Teig wirkt kurz zerrissen, das gibt sich beim Falten.", pdf: "salz, quellstück + 20 g hanfsamen einarbeiten, 30 min ruhen", duration: "30 min", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Nachmittags, text: "Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Ab dem Starter gerechnet sind das etwa 5–6 h.", pdf: "stockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), bis +30–40 % (5–6 h ab starter)", duration: "4–5 h", note: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist." }
      - { phase: Abends, text: "Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Statt Gärkorb geht auch eine Schüssel mit Tuch, sie sollte aber höchstens zu zwei Dritteln voll sein.", pdf: "vorformen, 20 min ruhen, straff formen", duration: "35 min" }
      - { phase: Abends, text: "Den geformten Teigling oben kurz anfeuchten, in eine Schüssel mit Leinsamen drücken und mit der Saatenseite nach unten in den Gärkorb legen. Dann die Naht vernähen, also kleine Teiglaschen im Wechsel von links und von rechts über die Naht ziehen, vom hinteren bis zum vorderen Ende.", pdf: "oben anfeuchten, in leinsamen, saatenseite unten in gärkorb, vernähen", duration: "5 min", note: "gärkorb großzügig bemehlen" }
      - { phase: Abends, text: "Stückgare im Gärkorb bei Raumtemperatur.", pdf: "stückgare im gärkorb", duration: "1–1,5 h" }
      - { phase: Abends, text: "Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare).", pdf: "topf 50 min auf 250 °C vorheizen (während der stückgare)", duration: "50 min" }
      - { phase: Abends, text: "Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C.", pdf: "stürzen, bemehlen, 1 cm einschneiden · 20 min mit deckel 250 °C · 25–30 min ohne deckel 220 °C", duration: "45–50 min", bake: true }
      - { phase: Abends, text: "Mindestens 2 h auf dem Gitter auskühlen lassen.", pdf: "mind. 2 h auf dem gitter auskühlen", duration: "2 h" }
    schedule:
      start: { day: tag 1, clock: "09:30" }
      segments:
        - { from: 0, to: 3.5, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 3.5, to: 4.25, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 4.25, to: 10, kind: dough, label: stockgare, duration: "5–6 h" }
        - { from: 10, to: 10.67, kind: dough, label: formen, duration: "40 min" }
        - { from: 10.67, to: 11.92, kind: dough, label: stückgare, duration: "1–1,5 h" }
        - { from: 11.92, to: 12.75, kind: oven, label: ofen, duration: "45–50 min" }
        - { from: 12.75, to: 14.75, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 3.5, 4.25, 4.75, 5.25, 5.75, 6.25, 10, 11.08, 11.92]
      notes:
        - { at: 0, text: "starter füttern, quellstück ansetzen", row: 0, align: left }
        - { at: 3.5, text: "mehl + wasser mischen", row: 1, align: left }
        - { at: 4.25, text: "starter + salz + saaten rein", row: 0, align: left }
        - { at: 5.25, text: "dehnen & falten", row: 2, align: left }
        - { at: 10, text: "formen", row: 1, align: left }
        - { at: 11.08, text: "ofen vorheizen", row: 2, align: left }
        - { at: 11.92, text: "einschneiden, ab in den ofen", row: 0, align: right }
published: true
---
