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
    ingredients:  # ANNAHME: Teig wie BR-01 (Weizenbrot), dazu Saaten; Basis TODO(valentin): bestätigen. Quellstück: 30 g Leinsamen + 60 g heißes Wasser.
      - { amount: 350, unit: g, name: Weizenmehl T65 }
      - { amount: 225, unit: g, name: Weizenmehl T55 }
      - { amount: 365, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
      - { amount: 30, unit: g, name: "Leinsamen (Quellstück)" }
      - { amount: 60, unit: g, name: "Wasser, heiß (Quellstück)" }
      - { amount: 20, unit: g, name: Hanfsamen }
plans:  # pdf lines: Entwurf, TODO(valentin): prüfen
  - id: nacht
    label: Über Nacht
    duration: ca. 24 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter aus dem kühlschrank nehmen + füttern", duration: "5 min" }
      - { phase: Vorabend, text: "30 g Leinsamen mit 60 g heißem Wasser übergießen und mindestens 1 h quellen lassen, besser über Nacht oder bis es abgekühlt ist (Quellstück).", pdf: "quellstück: 30 g leinsamen mit 60 g heißem wasser übergießen, mind. 1 h quellen, besser über nacht oder bis abgekühlt", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, warten bis verdoppelt", duration: "3–4 h" }
      - { phase: Morgens, text: "Mehl und Wasser mischen (Autolyse).", pdf: "mehl + wasser mischen (autolyse)", duration: "45 min" }
      - { phase: Mittags, text: "Starter, Salz, 20 g Hanfsamen und das Quellstück einarbeiten.", pdf: "starter, salz, 20 g hanfsamen + quellstück einarbeiten", duration: "10 min" }
      - { phase: Mittags, text: "Stockgare mit 3–4 Mal Dehnen und Falten, bis +30–40 % Volumen.", pdf: "stockgare, 3–4× dehnen + falten, bis +30–40 % volumen", duration: "4–6 h" }
      - { phase: Nachmittags, text: "Vorformen, 20 min ruhen, straff formen, in den Gärkorb.", pdf: "vorformen, 20 min ruhen, straff formen, in den gärkorb", duration: "40 min" }
      - { phase: Abends, text: "Abgedeckt in den Kühlschrank.", pdf: "abgedeckt in den kühlschrank", duration: "10–14 h" }
      - { phase: Tag 2, text: "Topf 50 min bei 250 °C vorheizen, einschneiden, 20 min mit Deckel bei 250 °C, 25–30 min ohne Deckel bei 220 °C.", pdf: "topf 50 min bei 250 °C vorheizen · einschneiden · 20 min mit deckel 250 °C · 25–30 min ohne deckel 220 °C", duration: "1,5 h", bake: true, note: "fertig? laib umdrehen und auf den boden klopfen: klingt hohl. farbe nur grob (nicht zu dunkel), sicher geht das thermometer, vor allem bei großen laiben." }
      - { phase: Tag 2, text: "Mindestens 2 h auskühlen lassen.", pdf: "mindestens 2 h auskühlen lassen", duration: "2 h" }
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
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, warten bis verdoppelt", duration: "3–4 h" }
      - { phase: Morgens, text: "30 g Leinsamen mit 60 g heißem Wasser übergießen und mindestens 1 h quellen lassen (Quellstück).", pdf: "quellstück: 30 g leinsamen mit 60 g heißem wasser übergießen, mind. 1 h quellen", duration: "5 min" }
      - { phase: Morgens, text: "Mehl und Wasser mischen (Autolyse).", pdf: "mehl + wasser mischen (autolyse)", duration: "45 min" }
      - { phase: Mittags, text: "Starter, Salz, 20 g Hanfsamen und das Quellstück einarbeiten.", pdf: "starter, salz, 20 g hanfsamen + quellstück einarbeiten", duration: "10 min" }
      - { phase: Mittags, text: "Stockgare bei Raumtemperatur mit 3–4 Mal Dehnen und Falten, bis +30–40 % Volumen.", pdf: "stockgare bei raumtemperatur, 3–4× dehnen + falten, bis +30–40 % volumen", duration: "4–6 h" }
      - { phase: Nachmittags, text: "Vorformen, 20 min ruhen, straff formen, in den Gärkorb.", pdf: "vorformen, 20 min ruhen, straff formen, in den gärkorb", duration: "40 min" }
      - { phase: Abends, text: "Stückgare im Gärkorb bei Raumtemperatur.", pdf: "stückgare im gärkorb bei raumtemperatur", duration: "1–1,5 h" }
      - { phase: Abends, text: "Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare).", pdf: "topf 50 min bei 250 °C vorheizen (noch während der stückgare)", duration: "50 min" }
      - { phase: Abends, text: "Einschneiden, 20 min mit Deckel bei 250 °C, 25–30 min ohne Deckel bei 220 °C.", pdf: "einschneiden · 20 min mit deckel 250 °C · 25–30 min ohne deckel 220 °C", duration: "45–50 min", bake: true, note: "fertig? laib umdrehen und auf den boden klopfen: klingt hohl. farbe nur grob (nicht zu dunkel), sicher geht das thermometer, vor allem bei großen laiben." }
      - { phase: Abends, text: "Mindestens 2 h auskühlen lassen.", pdf: "mindestens 2 h auskühlen lassen", duration: "2 h" }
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
  - { tag: abkürzung, question: "Wohin mit den Saaten?", answer: "Die Saaten kommen erst mit dem Salz dazu, nicht schon in die Autolyse. Leinsamen vorher als Quellstück quellen lassen." }
draft: true
published: false
---
