---
code: BR-06
title: Focaccia
subtitle: "TODO(valentin): ein Satz"
order: 6
loaf: { lengthCm: 35, widthCm: 25, basket: "backform" }  # TODO(valentin): echte Maße und Form
# photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
variants:
  - id: standard
    label: Standard
    ingredients:  # TODO(valentin): Mengen; aus den Notizen nur 75–85 % Hydration und starkes Mehl (13 % Eiweiß oder mehr)
      - { amount: 0, unit: g, name: "Weizenmehl, stark, mind. 13 % Eiweiß (TODO(valentin): Menge)" }
      - { amount: 0, unit: g, name: "Wasser, 75–85 % vom Mehl (TODO(valentin): Menge)" }
      - { amount: 0, unit: g, name: "Starter (TODO(valentin): Menge)" }
      - { amount: 0, unit: g, name: "Salz (TODO(valentin): Menge)" }
plans:  # pdf lines: Entwurf, TODO(valentin): prüfen
  - id: nacht
    label: Über Nacht
    duration: ca. 24 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter aus dem kühlschrank nehmen + füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, warten bis verdoppelt", duration: "3–4 h" }
      - { phase: Morgens, text: "Mehl und Wasser mischen (Autolyse).", pdf: "mehl + wasser mischen (autolyse)", duration: "45 min" }
      - { phase: Mittags, text: "Starter und Salz einarbeiten.", pdf: "starter + salz einarbeiten", duration: "10 min" }
      - { phase: Mittags, text: "Stockgare mit 3–4 Mal Dehnen und Falten, bis +50 % Volumen.", pdf: "stockgare, 3–4× dehnen + falten, bis +50 % volumen", duration: "4–6 h" }
      - { phase: Nachmittags, text: "In die Form geben, bis in die Ecken dehnen.", pdf: "in die form geben, bis in die ecken dehnen", duration: "40 min" }
      - { phase: Abends, text: "Abgedeckt in den Kühlschrank.", pdf: "abgedeckt in den kühlschrank", duration: "10–14 h" }
      - { phase: Tag 2, text: "Ofen vorheizen und backen. TODO(valentin): Temperatur und Zeit.", pdf: "ofen vorheizen + backen. TODO(valentin): Temperatur und Zeit", duration: "", bake: true }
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
        - { from: 33.83, to: 34.5, kind: oven, label: ofen, duration: "40–45 min" }
        - { from: 34.5, to: 36.5, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 9, 13, 14, 15, 16, 17, 19, 20, 33, 33.83]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 9, text: "nochmal füttern", row: 1, align: left }
        - { at: 13, text: "mehl + wasser mischen", row: 2, align: left }
        - { at: 14, text: "starter + salz rein", row: 0, align: left }
        - { at: 15, text: "dehnen & falten", row: 1, align: left }
        - { at: 19, text: "in die form", row: 2, align: left }
        - { at: 33, text: "ofen vorheizen", row: 1, align: left }
        - { at: 33.83, text: "ab in den ofen", row: 0, align: right }
  - id: tag
    label: An einem Tag
    duration: ca. 13 h
    steps:
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, warten bis verdoppelt", duration: "3–4 h" }
      - { phase: Morgens, text: "Mehl und Wasser mischen (Autolyse).", pdf: "mehl + wasser mischen (autolyse)", duration: "45 min" }
      - { phase: Mittags, text: "Starter und Salz einarbeiten.", pdf: "starter + salz einarbeiten", duration: "10 min" }
      - { phase: Mittags, text: "Stockgare bei Raumtemperatur mit 3–4 Mal Dehnen und Falten, bis +50 % Volumen.", pdf: "stockgare bei raumtemperatur, 3–4× dehnen + falten, bis +50 % volumen", duration: "4–6 h" }
      - { phase: Nachmittags, text: "In die Form geben, bis in die Ecken dehnen.", pdf: "in die form geben, bis in die ecken dehnen", duration: "40 min" }
      - { phase: Abends, text: "Stückgare in der Form bei Raumtemperatur.", pdf: "stückgare in der form bei raumtemperatur", duration: "1–1,5 h" }
      - { phase: Abends, text: "Ofen vorheizen (Start noch während der Stückgare). TODO(valentin): Temperatur.", pdf: "ofen vorheizen (noch während der stückgare). TODO(valentin): Temperatur", duration: "50 min" }
      - { phase: Abends, text: "Backen. TODO(valentin): Temperatur und Zeit.", pdf: "backen. TODO(valentin): Temperatur und Zeit", duration: "", bake: true }
      - { phase: Abends, text: "Mindestens 2 h auskühlen lassen.", pdf: "mindestens 2 h auskühlen lassen", duration: "2 h" }
    schedule:
      start: { day: tag 1, clock: "07:00" }
      segments:
        - { from: 0, to: 3.5, kind: starter, label: starter, duration: "3–4 h" }
        - { from: 3.5, to: 4.5, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 4.5, to: 9.5, kind: dough, label: stockgare, duration: "4–6 h" }
        - { from: 9.5, to: 10.25, kind: dough, label: formen, duration: "40 min" }
        - { from: 10.25, to: 11.75, kind: dough, label: stückgare, duration: "1–1,5 h" }
        - { from: 11.75, to: 12.5, kind: oven, label: ofen, duration: "40–45 min" }
        - { from: 12.5, to: 14.5, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 3.5, 4.5, 5.5, 6.5, 7.5, 9.5, 10.92, 11.75]
      notes:
        - { at: 0, text: "starter füttern", row: 0, align: left }
        - { at: 3.5, text: "mehl + wasser mischen", row: 1, align: left }
        - { at: 4.5, text: "starter + salz rein", row: 0, align: left }
        - { at: 5.5, text: "dehnen & falten", row: 2, align: left }
        - { at: 9.5, text: "in die form", row: 1, align: left }
        - { at: 10.92, text: "ofen vorheizen", row: 2, align: left }
        - { at: 11.75, text: "ab in den ofen", row: 0, align: right }
faq:
  - { tag: ging schief, question: "Der Teig riss beim Dehnen und war zu flüssig.", answer: "Zu schwaches Mehl für 80 % Wasser (Tipo 00 mit etwa 9,8 % Eiweiß). Auf den Eiweißwert achten, nicht auf die Type: mindestens 13 %." }
  - { tag: abkürzung, question: "TODO(valentin): Frage", answer: "TODO(valentin)" }
draft: true
published: false
---
