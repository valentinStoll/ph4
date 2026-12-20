---
code: BR-02
title: Vollkornbrot
subtitle: "Saftige Krume und volles Getreidearoma. Ein Brot, das lange satt hält und tagelang frisch bleibt."
order: 2
loaf: { lengthCm: 25, widthCm: 20, heightCm: 10, sizeApprox: true, basket: "gärkorb rund ø 22 cm" }  # Valentin, 2026-12-19: ca. 25 × 20 cm, Höhe ca. 10 cm
photos: { loaf: /photos/oval.jpg, crumb: /photos/vollkornbrot-krume.jpg }
# Round 5: four amount sets from incoming/rezept-varianten.md on a two-row
# toggle (Basis × Vollkorn). Names are working titles (labels), easy to rename.
# Round 7, block 44: order in "Welches Mehl ergibt welches Brot?" (Valentin's list).
overviewOrder: [mild-weizen, mild-weizen-dinkel, herzhaft-weizen, standard]
variantAxes:
  - id: basis
    label: basis
    options:
      - { id: mild, label: Hell, flours: "T65/T55/550 S-Fit" }
      - { id: herzhaft, label: Dunkel, flours: "1050" }
  - id: vollkorn
    label: vollkorn
    options:
      - { id: weizen, label: Weizen, flours: Weizenvollkorn }
      - { id: weizen-dinkel, label: Weizen + Dinkel, flours: "Weizen- + Dinkelvollkorn" }
variants:
  - id: standard
    label: Dunkel mit Weizen + Dinkel
    note: "Etwas vorsichtiger kneten und falten, der Dinkel reißt schneller."
    # Round 7, block 47: the current BR-02 photos show this variant.
    photo: /photos/oval.jpg
    crumbPhoto: /photos/vollkornbrot-krume.jpg
    flours: "1050 + Weizen- und Dinkelvollkorn"
    taste: "Volles Getreidearoma mit nussiger Dinkelnote."
    axes: { basis: herzhaft, vollkorn: weizen-dinkel }
    ingredients:  # incoming/rezept-varianten.md Variante 6 (= Basis, gebacken 14.12.)
      - { amount: 285, unit: g, name: Weizenmehl 1050 }
      - { amount: 160, unit: g, name: Weizenvollkornmehl }
      - { amount: 130, unit: g, name: Dinkelvollkornmehl }
      - { amount: 400, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
  - id: herzhaft-weizen
    label: Dunkel mit Weizen
    taste: "Dunkle Krume und ein kräftiger, weiziger Geschmack."
    flours: "1050 + Weizenvollkorn"
    axes: { basis: herzhaft, vollkorn: weizen }
    note: "Etwas mehr Flüssigkeit, das 1050 und Weizenvollkorn ziehen beide Wasser."
    ingredients:  # Variante 5
      - { amount: 285, unit: g, name: Weizenmehl 1050 }
      - { amount: 290, unit: g, name: Weizenvollkornmehl }
      - { amount: 405, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
  - id: mild-weizen-dinkel
    label: Hell mit Weizen + Dinkel
    taste: "Helle Krume, zartere Kruste und die nussige Note vom Dinkel."
    flours: "T65/T55/550 S-Fit + Weizen- und Dinkelvollkorn"
    axes: { basis: mild, vollkorn: weizen-dinkel }
    note: "Etwas vorsichtiger kneten und falten, der Dinkel reißt schneller."
    ingredients:  # Variante 4
      # Round 6, block 35: one light flour row (was 175 g T65 + 110 g T55); amounts confirmed round 7
      - { amount: 285, unit: g, name: "Weizenmehl T65/T55/550 S-Fit" }
      - { amount: 160, unit: g, name: Weizenvollkornmehl }
      - { amount: 130, unit: g, name: Dinkelvollkornmehl }
      - { amount: 390, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
  - id: mild-weizen
    label: Hell mit Weizen
    taste: "Helle, lockere Krume. Mild und weizig."
    flours: "T65/T55/550 S-Fit + Weizenvollkorn"
    axes: { basis: mild, vollkorn: weizen }
    note: "Schön locker und mild, lässt sich gut formen."
    ingredients:  # Variante 3
      # Round 6, block 35: one light flour row (was 175 g T65 + 110 g T55); amounts confirmed round 7
      - { amount: 285, unit: g, name: "Weizenmehl T65/T55/550 S-Fit" }
      - { amount: 290, unit: g, name: Weizenvollkornmehl }
      - { amount: 395, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
# Round 6, block 33: Valentin recommends this plan (it is also the default).
recommendedPlan: nacht
# 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words).
# TODO(valentin): draft, the Vernähen sentence and its pdf word in the shaping step.
plans:  # Entwurf aus incoming/rezepte-sauerteig.md (Grundablauf Laib), pdf lines: TODO(valentin): prüfen
  - id: nacht
    label: Über Nacht
    choiceNote: "für mehr aroma und bessere verträglichkeit"
    duration: ca. 23 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h" }
      - { phase: Mittags, text: "Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + wasser mischen (autolyse), noch ohne starter + salz", duration: "45 min", note: "autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein." }
      - { phase: Mittags, text: "Starter einarbeiten und 30 min ruhen lassen.", pdf: "starter einarbeiten, 30 min ruhen", duration: "30 min" }
      - { phase: Mittags, text: "Salz einarbeiten und 30 min ruhen lassen. Wenn der Teig sehr fest ist, gebe ich mit dem Salz noch 10–15 g Wasser dazu.", pdf: "salz einarbeiten, 30 min ruhen, teig sehr fest? 10–15 g wasser dazu", duration: "30 min", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Nachmittags, text: "Stockgare mit 3 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Ab dem Starter gerechnet sind das etwa 4–5 h.", pdf: "stockgare, 3× sanft falten alle 30 min (dehnen, dann coil folds), bis +30–40 % (4–5 h ab starter)", duration: "3–4 h", extraNote: { text: "dinkel reißt schneller, beim dehnen und falten vorsichtiger sein.", variants: [standard, mild-weizen-dinkel] }, note: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist." }
      - { phase: Abends, text: "Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann die Naht vernähen, also kleine Teiglaschen im Wechsel von links und von rechts über die Naht ziehen, vom hinteren bis zum vorderen Ende.", pdf: "vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb, vernähen", duration: "40 min", note: "gärkorb großzügig bemehlen" }
      - { phase: Abends, text: "Abgedeckt in den Kühlschrank.", pdf: "abgedeckt in den kühlschrank", duration: "12–14 h" }
      - { phase: Tag 2, text: "Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C.", pdf: "topf 50 min auf 250 °C vorheizen · kalt stürzen, bemehlen, 1 cm einschneiden · 20 min mit deckel 250 °C · 25–30 min ohne deckel 220 °C", duration: "1,5 h", bake: true }
      - { phase: Tag 2, text: "Mindestens 2 h auf dem Gitter auskühlen lassen.", pdf: "mind. 2 h auf dem gitter auskühlen", duration: "2 h" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 12.5, kind: starter, label: starter, duration: "über nacht" }
        - { from: 12.5, to: 16, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 16, to: 16.75, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 16.75, to: 21.5, kind: dough, label: stockgare, duration: "4–5 h" }
        - { from: 21.5, to: 22.17, kind: dough, label: formen, duration: "40 min" }
        - { from: 22.17, to: 35.17, kind: fridge, label: kühlschrank, duration: "12–14 h" }
        - { from: 35.17, to: 35.92, kind: oven, label: ofen, duration: "45–50 min" }
        - { from: 35.92, to: 37.92, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 12.5, 16, 16.75, 17.25, 17.75, 18.25, 18.75, 21.5, 22.17, 34.33, 35.17]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 12.5, text: "nochmal füttern", row: 1, align: left }
        - { at: 16, text: "mehl + wasser mischen", row: 2, align: left }
        - { at: 16.75, text: "starter + salz rein", row: 0, align: left }
        - { at: 17.75, text: "sanft falten", row: 1, align: left }
        - { at: 21.5, text: "formen", row: 2, align: left }
        - { at: 34.33, text: "ofen vorheizen", row: 1, align: left }
        - { at: 35.17, text: "einschneiden, ab in den ofen", row: 0, align: right }
  - id: tag
    label: An einem Tag
    choiceNote: "wenn's mal schnell gehen muss"
    duration: ca. 11 h
    steps:
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h" }
      - { phase: Mittags, text: "Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + wasser mischen (autolyse), noch ohne starter + salz", duration: "45 min", note: "autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein." }
      - { phase: Mittags, text: "Starter einarbeiten und 30 min ruhen lassen.", pdf: "starter einarbeiten, 30 min ruhen", duration: "30 min" }
      - { phase: Mittags, text: "Salz einarbeiten und 30 min ruhen lassen. Wenn der Teig sehr fest ist, gebe ich mit dem Salz noch 10–15 g Wasser dazu.", pdf: "salz einarbeiten, 30 min ruhen, teig sehr fest? 10–15 g wasser dazu", duration: "30 min", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Nachmittags, text: "Stockgare mit 3 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Ab dem Starter gerechnet sind das etwa 4–5 h.", pdf: "stockgare, 3× sanft falten alle 30 min (dehnen, dann coil folds), bis +30–40 % (4–5 h ab starter)", duration: "3–4 h", extraNote: { text: "dinkel reißt schneller, beim dehnen und falten vorsichtiger sein.", variants: [standard, mild-weizen-dinkel] }, note: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist." }
      - { phase: Abends, text: "Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann die Naht vernähen, also kleine Teiglaschen im Wechsel von links und von rechts über die Naht ziehen, vom hinteren bis zum vorderen Ende.", pdf: "vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb, vernähen", duration: "40 min", note: "gärkorb großzügig bemehlen" }
      - { phase: Abends, text: "Stückgare im Gärkorb bei Raumtemperatur. Vollkorn gärt schneller, also früh prüfen.", pdf: "stückgare im gärkorb, früh prüfen", duration: "ca. 1 h" }
      - { phase: Abends, text: "Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare).", pdf: "topf 50 min auf 250 °C vorheizen (während der stückgare)", duration: "50 min" }
      - { phase: Abends, text: "Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C.", pdf: "stürzen, bemehlen, 1 cm einschneiden · 20 min mit deckel 250 °C · 25–30 min ohne deckel 220 °C", duration: "45–50 min", bake: true }
      - { phase: Abends, text: "Mindestens 2 h auf dem Gitter auskühlen lassen.", pdf: "mind. 2 h auf dem gitter auskühlen", duration: "2 h" }
    schedule:
      start: { day: tag 1, clock: "09:30" }
      segments:
        - { from: 0, to: 3.5, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 3.5, to: 4.25, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 4.25, to: 9, kind: dough, label: stockgare, duration: "4–5 h" }
        - { from: 9, to: 9.67, kind: dough, label: formen, duration: "40 min" }
        - { from: 9.67, to: 10.67, kind: dough, label: stückgare, duration: "ca. 1 h" }
        - { from: 10.67, to: 11.42, kind: oven, label: ofen, duration: "45–50 min" }
        - { from: 11.42, to: 13.42, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 3.5, 4.25, 4.75, 5.25, 5.75, 6.25, 9, 9.83, 10.67]
      notes:
        - { at: 0, text: "starter füttern", row: 0, align: left }
        - { at: 3.5, text: "mehl + wasser mischen", row: 1, align: left }
        - { at: 4.25, text: "starter + salz rein", row: 0, align: left }
        - { at: 5.25, text: "sanft falten", row: 2, align: left }
        - { at: 9, text: "formen", row: 1, align: left }
        - { at: 9.83, text: "ofen vorheizen", row: 2, align: left }
        - { at: 10.67, text: "einschneiden, ab in den ofen", row: 0, align: right }
published: true
---
