---
code: BR-01
title: Weizenbrot
subtitle: "TODO(valentin): ein Satz"
order: 1
loaf: { lengthCm: 30, widthCm: 20, basket: "gärkorb oval 30 cm" }  # TODO(valentin): echte Maße
photos: { loaf: /photos/oval.jpg, crumb: /photos/krume.jpg }
variants:
  - id: standard
    label: Standard
    ingredients:
      - { amount: 350, unit: g, name: Weizenmehl T65 }
      - { amount: 225, unit: g, name: Weizenmehl T55 }
      - { amount: 365, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
plans:
  - id: nacht
    label: Über Nacht
    duration: ca. 24 h
    steps:  # Platzhalter-Ablauf, Texte TODO(valentin)
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, warten bis er verdoppelt ist.", duration: "3–4 h" }
      - { phase: Mittags, text: "Mehl und Wasser mischen (Autolyse).", duration: "45 min" }
      - { phase: Mittags, text: "Starter und Salz einarbeiten.", duration: "10 min" }
      - { phase: Nachmittags, text: "Stockgare mit 3–4 Mal Dehnen und Falten, bis +50 % Volumen.", duration: "4–6 h", note: "geh nach dem teig, nicht nach der uhr" }
      - { phase: Abends, text: "Vorformen, 20 min ruhen, straff formen, in den Gärkorb.", duration: "40 min" }
      - { phase: Nachts, text: "Abgedeckt in den Kühlschrank.", duration: "10–14 h" }
      - { phase: Tag 2, text: "Topf 50 min bei 250 °C vorheizen, einschneiden, 20 min mit Deckel, 20–25 min ohne bei 230 °C.", duration: "1,5 h" }
      - { phase: Tag 2, text: "Mindestens 2 h auskühlen lassen.", duration: "2 h" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 9, kind: starter, label: starter, duration: über nacht }
        - { from: 9, to: 13, kind: starter, label: starter, duration: 3–4 h }
        - { from: 13, to: 14, kind: dough, label: autolyse, duration: 45 min }
        - { from: 14, to: 19, kind: dough, label: stockgare, duration: 4–6 h }
        - { from: 19, to: 20, kind: dough, label: formen, duration: 40 min }
        - { from: 20, to: 33, kind: fridge, label: kühlschrank, duration: 10–14 h }
        - { from: 33, to: 34.5, kind: oven, label: ofen, duration: "1,5 h" }
        - { from: 34.5, to: 36.5, kind: cool, label: auskühlen, duration: 2 h }
      ticks: [0, 9, 13, 14, 15, 16, 17, 19, 20, 33]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 9, text: "nochmal füttern", row: 1, align: left }
        - { at: 14, text: "starter + salz rein", row: 0, align: left }
        - { at: 15, text: "dehnen & falten", row: 1, align: left }
        - { at: 19, text: "formen", row: 2, align: left }
        - { at: 33, text: "einschneiden, ab in den ofen", row: 0, align: right }
  - id: tag
    label: An einem Tag
    duration: ca. 12 h
    steps:
      - { phase: Morgens, text: "TODO(valentin)", duration: "" }
    schedule: { start: { day: tag 1, clock: "07:00" }, segments: [], ticks: [], notes: [] }
faq:
  - { tag: ging schief, question: "TODO(valentin): Frage", answer: "TODO(valentin)" }
  - { tag: abkürzung, question: "TODO(valentin): Frage", answer: "TODO(valentin)" }
pdf:
  lines: [{ part: vorabend, text: "TODO(valentin)" }]
  tip: "TODO(valentin)"
---
