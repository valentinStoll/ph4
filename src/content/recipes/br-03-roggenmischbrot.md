---
code: BR-03
title: Roggenmischbrot
subtitle: "20 % Roggen. Etwas säuerlicher, kräftiger und bleibt länger frisch."
order: 3
loaf: { lengthCm: 25, widthCm: 20, heightCm: 10, sizeApprox: true, basket: "gärkorb rund ø 22 cm" }  # Valentin, 2026-12-19: ca. 25 × 20 cm, Höhe ca. 10 cm
# Photos: Valentin, 2026-12-20 (Mischbrot; loaf cut to 4:3, bread whole);
# Bauernbrot shows "foto folgt" in the same formats.
photos: { loaf: /photos/mischbrot-4zu3.jpg, crumb: /photos/mischbrot-krume.jpg }
# Round 5: Mischbrot (550 S-Fit) and Bauernbrot (1050) from incoming/rezept-varianten.md
# (Varianten 7 and 8); the 10 % rye variant is gone. Names are working titles.
variants:
  - id: mild
    label: Mischbrot
    # Valentin, 2026-12-20: new photos of this variant.
    photo: /photos/mischbrot-4zu3.jpg
    crumbPhoto: /photos/mischbrot-krume.jpg
    taste: "Feine Roggensäure, helle Kruste und lange frisch."
    flours: "T65/T55/550 S-Fit + Roggenvollkorn"
    note: "Der Roggen bringt eine feine Säure und hält das Brot länger frisch."
    ingredients:  # Variante 7
      # Round 6, block 35: T65, T55 and 550 S-Fit count as one light flour; amounts confirmed round 7 (550 S-Fit water)
      - { amount: 460, unit: g, name: "Weizenmehl T65/T55/550 S-Fit" }
      - { amount: 115, unit: g, name: Roggenvollkornmehl }
      - { amount: 390, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
  - id: herzhaft
    label: Bauernbrot
    taste: "Dunkle Krume, kräftige Kruste und herzhaft wie vom Bäcker."
    flours: "1050 + Roggenvollkorn"
    note: "Das 1050 bindet mehr Wasser, deshalb kommt hier etwas mehr rein."
    ingredients:  # Variante 8
      - { amount: 460, unit: g, name: Weizenmehl Type 1050 }
      - { amount: 115, unit: g, name: Roggenvollkornmehl }
      - { amount: 400, unit: g, name: Wasser }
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
      - { phase: Mittags, text: "Salz einarbeiten und 30 min ruhen lassen.", pdf: "salz einarbeiten, 30 min ruhen", duration: "30 min", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Nachmittags, text: "Stockgare mit 3–4 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Ab dem Starter gerechnet dauert sie etwa 4,5–5 h, also 30–60 min kürzer als beim Weizenbrot. Der Teig riecht säuerlicher, das ist normal.", pdf: "stockgare, 3–4× sanft falten alle 30 min (dehnen, dann coil folds, 4,5–5 h ab starter)", duration: "3,5–4 h", note: "mit nassen händen arbeiten, roggen macht den teig klebriger.", extraNote: { text: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist." } }
      - { phase: Abends, text: "Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann die Naht vernähen, also kleine Teiglaschen im Wechsel von links und von rechts über die Naht ziehen, vom hinteren bis zum vorderen Ende.", pdf: "vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb, vernähen", duration: "40 min", note: "gärkorb großzügig bemehlen" }
      - { phase: Abends, text: "Abgedeckt in den Kühlschrank.", pdf: "abgedeckt in den kühlschrank", duration: "12–14 h" }
      - { phase: Tag 2, text: "Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 15–20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. Die letzten 10 min backe ich ohne Topf direkt auf dem Rost.", pdf: "topf 50 min auf 250 °C vorheizen · kalt stürzen, bemehlen, 1 cm einschneiden · 15–20 min mit deckel 250 °C · 25–30 min ohne deckel 220 °C, letzte 10 min ohne topf aufs rost", duration: "1,5 h", bake: true }
      - { phase: Tag 2, text: "Mindestens 2 h auf dem Gitter auskühlen lassen.", pdf: "mind. 2 h auf dem gitter auskühlen", duration: "2 h" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 12.5, kind: starter, label: starter, duration: "über nacht" }
        - { from: 12.5, to: 16, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 16, to: 16.75, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 16.75, to: 21.5, kind: dough, label: stockgare, duration: "4,5–5 h" }
        - { from: 21.5, to: 22.17, kind: dough, label: formen, duration: "40 min" }
        - { from: 22.17, to: 35.17, kind: fridge, label: kühlschrank, duration: "12–14 h" }
        - { from: 35.17, to: 35.92, kind: oven, label: ofen, duration: "40–50 min" }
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
      - { phase: Mittags, text: "Salz einarbeiten und 30 min ruhen lassen.", pdf: "salz einarbeiten, 30 min ruhen", duration: "30 min", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Nachmittags, text: "Stockgare mit 3–4 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Ab dem Starter gerechnet dauert sie etwa 4,5–5 h, also 30–60 min kürzer als beim Weizenbrot. Der Teig riecht säuerlicher, das ist normal.", pdf: "stockgare, 3–4× sanft falten alle 30 min (dehnen, dann coil folds, 4,5–5 h ab starter)", duration: "3,5–4 h", note: "mit nassen händen arbeiten, roggen macht den teig klebriger.", extraNote: { text: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist." } }
      - { phase: Abends, text: "Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann die Naht vernähen, also kleine Teiglaschen im Wechsel von links und von rechts über die Naht ziehen, vom hinteren bis zum vorderen Ende.", pdf: "vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb, vernähen", duration: "40 min", note: "gärkorb großzügig bemehlen" }
      - { phase: Abends, text: "Stückgare im Gärkorb bei Raumtemperatur.", pdf: "stückgare im gärkorb", duration: "ca. 1 h" }
      - { phase: Abends, text: "Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare).", pdf: "topf 50 min auf 250 °C vorheizen (während der stückgare)", duration: "50 min" }
      - { phase: Abends, text: "Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 15–20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. Die letzten 10 min backe ich ohne Topf direkt auf dem Rost.", pdf: "stürzen, bemehlen, 1 cm einschneiden · 15–20 min mit deckel 250 °C · 25–30 min ohne deckel 220 °C, letzte 10 min ohne topf aufs rost", duration: "40–50 min", bake: true }
      - { phase: Abends, text: "Mindestens 2 h auf dem Gitter auskühlen lassen.", pdf: "mind. 2 h auf dem gitter auskühlen", duration: "2 h" }
    schedule:
      start: { day: tag 1, clock: "09:30" }
      segments:
        - { from: 0, to: 3.5, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 3.5, to: 4.25, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 4.25, to: 9, kind: dough, label: stockgare, duration: "4,5–5 h" }
        - { from: 9, to: 9.67, kind: dough, label: formen, duration: "40 min" }
        - { from: 9.67, to: 10.67, kind: dough, label: stückgare, duration: "ca. 1 h" }
        - { from: 10.67, to: 11.42, kind: oven, label: ofen, duration: "40–50 min" }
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
