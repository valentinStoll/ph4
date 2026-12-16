---
code: BR-04
title: Saatenbrot
subtitle: "TODO(valentin): ein Satz"
order: 4
loaf: { lengthCm: 30, widthCm: 20, basket: "gärkorb oval 30 cm" }  # TODO(valentin): echte Maße
# photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
variants:
  - id: standard
    label: Standard
    ingredients:  # ANNAHME: Mehl, Wasser, Starter und Salz wie BR-01 (die Notizen nennen nur Saaten und "groß = 1,5-fach"); TODO(valentin): Basis und Saatenmengen
      - { amount: 350, unit: g, name: Weizenmehl T65 }
      - { amount: 225, unit: g, name: Weizenmehl T55 }
      - { amount: 365, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
      - { amount: 0, unit: g, name: "TODO(valentin): Leinsamen (Quellstück), Menge" }
      - { amount: 0, unit: g, name: "TODO(valentin): Hanfsamen, Menge" }
  - id: gross
    label: Groß (1,5×)
    ingredients:
      - { amount: 525, unit: g, name: Weizenmehl T65 }
      - { amount: 337.5, unit: g, name: Weizenmehl T55 }
      - { amount: 547.5, unit: g, name: Wasser }
      - { amount: 180, unit: g, name: Starter }
      - { amount: 16.5, unit: g, name: Salz }
      - { amount: 0, unit: g, name: "TODO(valentin): Leinsamen (Quellstück), Menge" }
      - { amount: 0, unit: g, name: "TODO(valentin): Hanfsamen, Menge" }
plans:
  - id: nacht
    label: Über Nacht
    duration: ca. 24 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, warten bis er verdoppelt ist.", duration: "3–4 h" }
      - { phase: Morgens, text: "Leinsamen als Quellstück ansetzen.", duration: "5 min" }
      - { phase: Morgens, text: "Mehl und Wasser mischen (Autolyse).", duration: "45 min" }
      - { phase: Mittags, text: "Starter, Salz und Saaten (Hanfsamen, Leinsamen-Quellstück) einarbeiten.", duration: "10 min" }
      - { phase: Mittags, text: "Stockgare mit 3–4 Mal Dehnen und Falten, bis +30–40 % Volumen.", duration: "4–6 h" }
      - { phase: Nachmittags, text: "Vorformen, 20 min ruhen, straff formen, in den Gärkorb.", duration: "40 min" }
      - { phase: Abends, text: "Abgedeckt in den Kühlschrank.", duration: "10–14 h" }
      - { phase: Tag 2, text: "Topf 50 min bei 250 °C vorheizen, einschneiden, 20 min mit Deckel, 25–30 min ohne bei 230 °C.", duration: "1,5 h" }
      - { phase: Tag 2, text: "Mindestens 2 h auskühlen lassen.", duration: "2 h" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 9, kind: starter, label: starter, duration: "über nacht" }
        - { from: 9, to: 13, kind: starter, label: starter, duration: "3–4 h" }
        - { from: 13, to: 14, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 14, to: 19, kind: dough, label: stockgare, duration: "4–6 h" }
        - { from: 19, to: 20, kind: dough, label: formen, duration: "40 min" }
        - { from: 20, to: 33.83, kind: fridge, label: kühlschrank, duration: "10–14 h" }
        - { from: 33.83, to: 34.5, kind: oven, label: ofen, duration: "45–50 min" }
        - { from: 34.5, to: 36.5, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 9, 13, 14, 15, 16, 17, 19, 20, 33, 33.83]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 9, text: "nochmal füttern", row: 1, align: left }
        - { at: 13, text: "mehl + wasser mischen", row: 2, align: left }
        - { at: 14, text: "starter + salz + saaten rein", row: 0, align: left }
        - { at: 15, text: "dehnen & falten", row: 1, align: left }
        - { at: 19, text: "formen", row: 2, align: left }
        - { at: 33, text: "ofen vorheizen", row: 1, align: left }
        - { at: 33.83, text: "einschneiden, ab in den ofen", row: 0, align: right }
  - id: tag
    label: An einem Tag
    duration: ca. 13 h
    steps:
      - { phase: Morgens, text: "Starter füttern, warten bis er verdoppelt ist.", duration: "3–4 h" }
      - { phase: Morgens, text: "Leinsamen als Quellstück ansetzen.", duration: "5 min" }
      - { phase: Morgens, text: "Mehl und Wasser mischen (Autolyse).", duration: "45 min" }
      - { phase: Mittags, text: "Starter, Salz und Saaten (Hanfsamen, Leinsamen-Quellstück) einarbeiten.", duration: "10 min" }
      - { phase: Mittags, text: "Stockgare bei Raumtemperatur mit 3–4 Mal Dehnen und Falten, bis +30–40 % Volumen.", duration: "4–6 h" }
      - { phase: Nachmittags, text: "Vorformen, 20 min ruhen, straff formen, in den Gärkorb.", duration: "40 min" }
      - { phase: Abends, text: "Stückgare im Gärkorb bei Raumtemperatur.", duration: "1–1,5 h" }
      - { phase: Abends, text: "Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare).", duration: "50 min" }
      - { phase: Abends, text: "Einschneiden, 20 min mit Deckel, 25–30 min ohne bei 230 °C.", duration: "45–50 min" }
      - { phase: Abends, text: "Mindestens 2 h auskühlen lassen.", duration: "2 h" }
    schedule:
      start: { day: tag 1, clock: "07:00" }
      segments:
        - { from: 0, to: 3.5, kind: starter, label: starter, duration: "3–4 h" }
        - { from: 3.5, to: 4.5, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 4.5, to: 9.5, kind: dough, label: stockgare, duration: "4–6 h" }
        - { from: 9.5, to: 10.25, kind: dough, label: formen, duration: "40 min" }
        - { from: 10.25, to: 11.75, kind: dough, label: stückgare, duration: "1–1,5 h" }
        - { from: 11.75, to: 12.5, kind: oven, label: ofen, duration: "45–50 min" }
        - { from: 12.5, to: 14.5, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 3.5, 4.5, 5.5, 6.5, 7.5, 9.5, 10.92, 11.75]
      notes:
        - { at: 0, text: "starter füttern", row: 0, align: left }
        - { at: 3.5, text: "mehl + wasser mischen", row: 1, align: left }
        - { at: 4.5, text: "starter + salz + saaten rein", row: 0, align: left }
        - { at: 5.5, text: "dehnen & falten", row: 2, align: left }
        - { at: 9.5, text: "formen", row: 1, align: left }
        - { at: 10.92, text: "ofen vorheizen", row: 2, align: left }
        - { at: 11.75, text: "einschneiden, ab in den ofen", row: 0, align: right }
faq:
  - { tag: ging schief, question: "Die Stockgare lief 12–16 Stunden.", answer: "Bei Raumtemperatur reichen 4–6 h. Läuft sie viel länger, wird das Glutengerüst schwach und der Teig hält seine Form nicht mehr." }
  - { tag: ging schief, question: "Im Ofen geht das Brot kaum auf.", answer: "Mögliche Ursachen: Übergare, ein Starter, der nicht auf dem Höhepunkt war, ein zu kalter Topf (großen Topf 50–60 min vorheizen) oder ein zu flacher Schnitt. Bei viel Vollkorn oder Saaten fällt der Ofentrieb ohnehin geringer aus." }
  - { tag: abkürzung, question: "Wohin mit den Saaten?", answer: "Die Saaten kommen erst mit dem Salz dazu, nicht schon in die Autolyse. Leinsamen vorher quellen lassen." }
  - { tag: abkürzung, question: "Wann ist die Stockgare fertig?", answer: "Nach Volumen statt nach Uhr: bei hellem Teig etwa +50 %, bei Vollkorn oder Saaten etwa +30–40 %. Eine Markierung mit Klebeband am Gefäß hilft." }
draft: true
published: false
---
