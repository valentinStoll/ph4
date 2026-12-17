---
code: BR-05
title: Sauerteig-Toast
subtitle: "TODO(valentin): ein Satz"
order: 5
loaf: { lengthCm: 25, widthCm: 11, basket: "kastenform mit deckel, TODO(valentin): größe", yieldLabel: "1 toastbrot" }  # TODO(valentin): echte Maße der Form (lengthCm/widthCm sind Platzhalter)
photos: { loaf: /photos/toast.jpg, crumb: /photos/toastscheibe.jpg }
variants:
  - id: standard
    label: Standard
    ingredients:  # Mit Kochstück (Tangzhong): 25 g T55 und 125 g Haferdrink aus dem Teig nehmen und als Kochstück ansetzen (hält mehr Wasser, die Krume bleibt länger weich). TODO(valentin): als eigene Variante?
      - { amount: 440, unit: g, name: Weizenmehl T55 }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 250, unit: g, name: Haferdrink }
      - { amount: 50, unit: g, name: Butter }
      - { amount: 15, unit: g, name: Zucker }
      - { amount: 9, unit: g, name: Salz }
  - id: dinkelvollkorn
    label: Dinkelvollkorn
    ingredients:
      - { amount: 0, unit: g, name: "TODO(valentin)" }
plans:  # pdf lines: Entwurf, TODO(valentin): prüfen
  - id: tag
    label: An einem Tag
    duration: ca. 12 h
    steps:
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, warten bis verdoppelt", duration: "3–4 h" }
      - { phase: Morgens, text: "Mehl, Haferdrink, Zucker und Starter mischen, Salz zugeben, kräftig kneten bis zum Fenstertest, am Ende die Butter einarbeiten.", pdf: "mehl, haferdrink, zucker + starter mischen, salz rein, kräftig kneten bis zum fenstertest, am ende butter rein", duration: "" }
      - { phase: Mittags, text: "Stockgare bei Raumtemperatur, bis +50 % Volumen.", pdf: "stockgare bei raumtemperatur bis +50 % volumen", duration: "4–6 h" }
      - { phase: Nachmittags, text: "Teig in 3 gleich schwere Stücke teilen, Luft herausdrücken, eng aufrollen, in die Kastenform legen.", pdf: "teig in 3 gleich schwere stücke teilen, luft rausdrücken, eng aufrollen, in die kastenform", duration: "40 min" }
      - { phase: Abends, text: "Stückgare in der Form, Deckel drauf, sobald der Teig noch 1,5–2 cm unterhalb des Formrands ist.", pdf: "stückgare in der form, deckel drauf bei 1,5–2 cm unter formrand", duration: "1–1,5 h" }
      - { phase: Abends, text: "Ofen vorheizen (Start noch während der Stückgare). TODO(valentin): Temperatur.", pdf: "ofen vorheizen (während der stückgare). TODO(valentin): Temperatur", duration: "30 min" }
      - { phase: Abends, text: "Mit Deckel backen. TODO(valentin): Temperatur und Zeit.", pdf: "mit deckel backen. TODO(valentin): Temperatur und Zeit", duration: "", bake: true }
      - { phase: Abends, text: "Mindestens 2 h auskühlen lassen.", pdf: "mindestens 2 h auskühlen lassen", duration: "2 h" }
    schedule:
      start: { day: tag 1, clock: "07:00" }
      segments:
        - { from: 0, to: 3.5, kind: starter, label: starter, duration: "3–4 h" }
        - { from: 3.5, to: 4.25, kind: dough, label: kneten, duration: "45 min" }
        - { from: 4.25, to: 9.25, kind: dough, label: stockgare, duration: "4–6 h" }
        - { from: 9.25, to: 10, kind: dough, label: formen, duration: "40 min" }
        - { from: 10, to: 11.5, kind: dough, label: stückgare, duration: "1–1,5 h" }
        - { from: 11.5, to: 12.5, kind: oven, label: ofen, duration: "1 h" }
        - { from: 12.5, to: 14.5, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 3.5, 4.25, 9.25, 10, 11, 11.5]
      notes:
        - { at: 0, text: "starter füttern", row: 0, align: left }
        - { at: 3.5, text: "kneten, butter rein", row: 1, align: left }
        - { at: 9.25, text: "formen", row: 2, align: left }
        - { at: 11, text: "ofen vorheizen", row: 1, align: left }
        - { at: 11.5, text: "deckel drauf, ab in den ofen", row: 0, align: right }
  - id: nacht
    label: Über Nacht
    duration: ca. 24 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter aus dem kühlschrank nehmen + füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, warten bis verdoppelt", duration: "3–4 h" }
      - { phase: Morgens, text: "Mehl, Haferdrink, Zucker und Starter mischen, Salz zugeben, kräftig kneten bis zum Fenstertest, am Ende die Butter einarbeiten.", pdf: "mehl, haferdrink, zucker + starter mischen, salz rein, kräftig kneten bis zum fenstertest, am ende butter rein", duration: "" }
      - { phase: Mittags, text: "Stockgare, bis +50 % Volumen.", pdf: "stockgare bis +50 % volumen", duration: "4–6 h" }
      - { phase: Nachmittags, text: "Teig in 3 gleich schwere Stücke teilen, Luft herausdrücken, eng aufrollen, in die Kastenform legen.", pdf: "teig in 3 gleich schwere stücke teilen, luft rausdrücken, eng aufrollen, in die kastenform", duration: "40 min" }
      - { phase: Abends, text: "Abgedeckt in den Kühlschrank.", pdf: "abgedeckt in den kühlschrank", duration: "10–14 h" }
      - { phase: Tag 2, text: "Stückgare bei Raumtemperatur, Deckel drauf, sobald der Teig noch 1,5–2 cm unterhalb des Formrands ist.", pdf: "stückgare bei raumtemperatur, deckel drauf bei 1,5–2 cm unter formrand", duration: "1–1,5 h" }
      - { phase: Tag 2, text: "Ofen vorheizen (Start noch während der Stückgare). TODO(valentin): Temperatur.", pdf: "ofen vorheizen (während der stückgare). TODO(valentin): Temperatur", duration: "30 min" }
      - { phase: Tag 2, text: "Mit Deckel backen. TODO(valentin): Temperatur und Zeit.", pdf: "mit deckel backen. TODO(valentin): Temperatur und Zeit", duration: "", bake: true }
      - { phase: Tag 2, text: "Mindestens 2 h auskühlen lassen.", pdf: "mindestens 2 h auskühlen lassen", duration: "2 h" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 9, kind: starter, label: starter, duration: "über nacht" }
        - { from: 9, to: 13, kind: starter, label: starter, duration: "3–4 h" }
        - { from: 13, to: 13.75, kind: dough, label: kneten, duration: "45 min" }
        - { from: 13.75, to: 18.75, kind: dough, label: stockgare, duration: "4–6 h" }
        - { from: 18.75, to: 19.5, kind: dough, label: formen, duration: "40 min" }
        - { from: 19.5, to: 33.33, kind: fridge, label: kühlschrank, duration: "10–14 h" }
        - { from: 33.33, to: 34.58, kind: dough, label: stückgare, duration: "1–1,5 h" }
        - { from: 34.58, to: 35.58, kind: oven, label: ofen, duration: "1 h" }
        - { from: 35.58, to: 37.58, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 9, 13, 13.75, 18.75, 19.5, 33.33, 34.08, 34.58]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 9, text: "nochmal füttern", row: 1, align: left }
        - { at: 13, text: "kneten, butter rein", row: 2, align: left }
        - { at: 18.75, text: "formen", row: 0, align: left }
        - { at: 34.08, text: "ofen vorheizen", row: 1, align: left }
        - { at: 34.58, text: "deckel drauf, ab in den ofen", row: 0, align: right }
faq:
  - { tag: ging schief, question: "TODO(valentin): Frage", answer: "TODO(valentin)" }
  - { tag: abkürzung, question: "Wann wird der Toast gebacken, damit er mild bleibt?", answer: "Am selben Tag: kräftig kneten (Fenstertest), beim Formen die Luft herausdrücken und eng aufrollen." }
  # Valentin's text (round 4), word for word; draft until he confirms.
  - { tag: abkürzung, question: "Der Toast geht in der Form nicht bis zum Deckel auf.", answer: "Kein Problem, vorausgesetzt du hast der Gare lange genug Zeit gegeben. Falls der Teig immer noch nicht bis etwa 2 cm unter den Rand der Form geht, kannst du ihn trotzdem backen. Im Ofen geht er nochmal auf. Vielleicht bekommst du dann ein oben abgerundetes Brot statt eines perfekt eckigen, aber das macht keinen Unterschied." }
  - { tag: abkürzung, question: "Wie bleibt die Krume länger weich?", answer: "Mit Kochstück (Tangzhong): Es bindet mehr Wasser. Dafür 25 g T55 und 125 g Haferdrink aus dem Teig nehmen." }
draft: true
published: true
---
