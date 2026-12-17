---
code: BR-05
title: Sauerteig-Toast
subtitle: "TODO(valentin): ein Satz"
order: 5
loaf: { lengthCm: 25, widthCm: 11, sizePlaceholder: true, basket: "kastenform mit deckel, TODO(valentin): größe", yieldLabel: "1 toastbrot" }  # TODO(valentin): echte Maße der Form (lengthCm/widthCm sind Platzhalter)
photos: { loaf: /photos/toast.jpg, crumb: /photos/toastscheibe.jpg }
# Round 5: Hell · Dinkelvollkorn · Weizenvollkorn (incoming/rezepte-sauerteig.md);
# names are working titles. Whether the two wholegrain versions were baked is
# not in the source: marked untested, TODO(valentin): bestätigen.
variants:
  - id: standard
    label: Hell
    flours: T55
    tested: true
    ingredients:  # Kochstück-Version
      - { amount: 25, unit: g, name: "Weizenmehl T55 (Kochstück)" }
      - { amount: 125, unit: g, name: "Haferdrink (Kochstück)" }
      - { amount: 415, unit: g, name: Weizenmehl T55 }
      - { amount: 125, unit: g, name: Haferdrink }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 15, unit: g, name: Zucker }
      - { amount: 9, unit: g, name: Salz }
      - { amount: 50, unit: g, name: "Butter, weich" }
  - id: dinkelvollkorn
    label: Dinkelvollkorn
    taste: "TODO(valentin): geschmack im Vergleich zu Hell"
    flours: T55 + Dinkelvollkorn
    tested: false
    note: "Nur 6–8 min kneten. Die Stockgare ist kürzer, eher 2,5–3,5 h."
    ingredients:  # 30 % Dinkelvollkorn
      - { amount: 25, unit: g, name: "Weizenmehl T55 (Kochstück)" }
      - { amount: 125, unit: g, name: "Haferdrink (Kochstück)" }
      - { amount: 265, unit: g, name: Weizenmehl T55 }
      - { amount: 150, unit: g, name: Dinkelvollkornmehl }
      - { amount: 140, unit: g, name: Haferdrink }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 15, unit: g, name: Zucker }
      - { amount: 9, unit: g, name: Salz }
      - { amount: 50, unit: g, name: "Butter, weich" }
  - id: weizenvollkorn
    label: Weizenvollkorn
    taste: "TODO(valentin): geschmack im Vergleich zu Hell"
    flours: T55 + Weizenvollkorn
    tested: false
    note: "Gleiche Mengen wie mit Dinkelvollkorn, aber normal 10 min kneten."
    ingredients:  # "Mit Weizenvollkorn gleiche Mengen, normal 10 Min kneten."
      - { amount: 25, unit: g, name: "Weizenmehl T55 (Kochstück)" }
      - { amount: 125, unit: g, name: "Haferdrink (Kochstück)" }
      - { amount: 265, unit: g, name: Weizenmehl T55 }
      - { amount: 150, unit: g, name: Weizenvollkornmehl }
      - { amount: 140, unit: g, name: Haferdrink }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 15, unit: g, name: Zucker }
      - { amount: 9, unit: g, name: Salz }
      - { amount: 50, unit: g, name: "Butter, weich" }
plans:  # Entwurf aus incoming/rezepte-sauerteig.md, pdf lines: TODO(valentin): prüfen
  - id: tag
    label: An einem Tag
    duration: ca. 12 h
    steps:
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–4 h" }
      - { phase: Morgens, text: "25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend.", pdf: "kochstück, 25 g mehl + 125 g haferdrink zur dicken paste erhitzen, abkühlen (auch am vorabend)", duration: "1 h" }
      - { phase: Morgens, text: "Das Kochstück mit Mehl, Haferdrink, Starter und Zucker mischen und 30 min ruhen lassen.", pdf: "kochstück, mehl, haferdrink, starter + zucker mischen, 30 min ruhen", duration: "30 min" }
      - { phase: Morgens, text: "Salz zugeben und 10 min kneten. Mit Dinkelvollkorn knete ich nur 6–8 min. Dann die Butter stückweise einkneten, bis der Teig den Fenstertest besteht.", pdf: "salz rein, 10 min kneten (dinkel 6–8 min), butter stückweise rein bis zum fenstertest", duration: "" }
      - { phase: Mittags, text: "Stockgare warm, bis der Teig etwa +50 % Volumen hat. Mit Dinkelvollkorn geht es schneller, dann sind es eher 2,5–3,5 h.", pdf: "stockgare warm bis +50 % (dinkel 2,5–3,5 h)", duration: "3–4 h", note: "warm heißt bei mir 24–26 °C. zum beispiel im ofen, nur mit licht an." }
      - { phase: Nachmittags, text: "Den Teig in 3 gleich schwere Stücke teilen, rund formen und 15 min ruhen lassen. Dann flach drücken, die Luft herausdrücken, eng aufrollen und mit der Naht nach unten in die gefettete Form legen.", pdf: "3 gleiche stücke, rund formen, 15 min ruhen, flach drücken, eng aufrollen, naht unten in die gefettete form", duration: "30 min" }
      - { phase: Nachmittags, text: "Stückgare in der Form. Wenn zum Rand nur noch 1,5–2 cm fehlen, kommt der Deckel drauf.", pdf: "stückgare bis 1,5–2 cm unter den rand, deckel drauf", duration: "3–4 h" }
      - { phase: Abends, text: "Den Ofen auf 200 °C vorheizen. Den Toast mit Deckel 35–40 min bei 200 °C backen.", pdf: "ofen auf 200 °C · 35–40 min mit deckel 200 °C", duration: "35–40 min", bake: true }
      - { phase: Abends, text: "Sofort aus der Form stürzen und 2 h auskühlen lassen.", pdf: "sofort stürzen, 2 h auskühlen lassen", duration: "2 h" }
    schedule:
      start: { day: tag 1, clock: "06:30" }
      segments:
        - { from: 0, to: 3.5, kind: starter, label: starter, duration: "3–4 h" }
        - { from: 3.5, to: 4, kind: dough, label: mischen, duration: "30 min" }
        - { from: 4, to: 7.5, kind: dough, label: stockgare, duration: "3–4 h" }
        - { from: 7.5, to: 8, kind: dough, label: formen, duration: "30 min" }
        - { from: 8, to: 11, kind: dough, label: stückgare, duration: "3–4 h" }
        - { from: 11, to: 11.67, kind: oven, label: ofen, duration: "35–40 min" }
        - { from: 11.67, to: 13.67, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 2.5, 3.5, 4, 7.5, 11]
      notes:
        - { at: 0, text: "starter füttern", row: 0, align: left }
        - { at: 2.5, text: "kochstück kochen", row: 1, align: left }
        - { at: 4, text: "kneten, butter rein", row: 2, align: left }
        - { at: 7.5, text: "formen", row: 0, align: left }
        - { at: 11, text: "deckel drauf, ab in den ofen", row: 1, align: right }
  - id: nacht
    label: Über Nacht
    duration: ca. 28 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–4 h" }
      - { phase: Morgens, text: "25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend.", pdf: "kochstück, 25 g mehl + 125 g haferdrink zur dicken paste erhitzen, abkühlen (auch am vorabend)", duration: "1 h" }
      - { phase: Morgens, text: "Das Kochstück mit Mehl, Haferdrink, Starter und Zucker mischen und 30 min ruhen lassen.", pdf: "kochstück, mehl, haferdrink, starter + zucker mischen, 30 min ruhen", duration: "30 min" }
      - { phase: Morgens, text: "Salz zugeben und 10 min kneten. Mit Dinkelvollkorn knete ich nur 6–8 min. Dann die Butter stückweise einkneten, bis der Teig den Fenstertest besteht.", pdf: "salz rein, 10 min kneten (dinkel 6–8 min), butter stückweise rein bis zum fenstertest", duration: "" }
      - { phase: Mittags, text: "Stockgare warm, bis der Teig etwa +50 % Volumen hat. Mit Dinkelvollkorn geht es schneller, dann sind es eher 2,5–3,5 h.", pdf: "stockgare warm bis +50 % (dinkel 2,5–3,5 h)", duration: "3–4 h", note: "warm heißt bei mir 24–26 °C. zum beispiel im ofen, nur mit licht an." }
      - { phase: Nachmittags, text: "Den Teig in 3 gleich schwere Stücke teilen, rund formen und 15 min ruhen lassen. Dann flach drücken, die Luft herausdrücken, eng aufrollen und mit der Naht nach unten in die gefettete Form legen.", pdf: "3 gleiche stücke, rund formen, 15 min ruhen, flach drücken, eng aufrollen, naht unten in die gefettete form", duration: "30 min" }
      - { phase: Nachmittags, text: "Die Form abdecken und direkt in den Kühlschrank stellen. Über Nacht wird der Toast etwas säuerlicher.", pdf: "abgedeckt direkt in den kühlschrank", duration: "über nacht" }
      - { phase: Tag 2, text: "Morgens 1–2 h bei Raumtemperatur stehen lassen. Wenn zum Rand nur noch 1,5–2 cm fehlen, kommt der Deckel drauf.", pdf: "bei raumtemperatur bis 1,5–2 cm unter den rand, deckel drauf", duration: "1–2 h" }
      - { phase: Tag 2, text: "Den Ofen auf 200 °C vorheizen. Den Toast mit Deckel 35–40 min bei 200 °C backen.", pdf: "ofen auf 200 °C · 35–40 min mit deckel 200 °C", duration: "35–40 min", bake: true }
      - { phase: Tag 2, text: "Sofort aus der Form stürzen und 2 h auskühlen lassen.", pdf: "sofort stürzen, 2 h auskühlen lassen", duration: "2 h" }
    schedule:
      start: { day: vorabend, clock: "18:00" }
      segments:
        - { from: 0, to: 16, kind: starter, label: starter, duration: "über nacht" }
        - { from: 16, to: 16.5, kind: dough, label: mischen, duration: "30 min" }
        - { from: 16.5, to: 20.5, kind: dough, label: stockgare, duration: "3–4 h" }
        - { from: 20.5, to: 21, kind: dough, label: formen, duration: "30 min" }
        - { from: 21, to: 37.5, kind: fridge, label: kühlschrank, duration: "über nacht" }
        - { from: 37.5, to: 39, kind: dough, label: stückgare, duration: "1–2 h" }
        - { from: 39, to: 39.67, kind: oven, label: ofen, duration: "35–40 min" }
        - { from: 39.67, to: 41.67, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 12, 15, 16, 16.5, 20.5, 21, 37.5, 39]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 12, text: "nochmal füttern", row: 1, align: left }
        - { at: 15, text: "kochstück kochen", row: 2, align: left }
        - { at: 16.5, text: "kneten, butter rein", row: 0, align: left }
        - { at: 20.5, text: "formen, kühlschrank", row: 1, align: left }
        - { at: 37.5, text: "raus aus dem kühlschrank", row: 2, align: left }
        - { at: 39, text: "deckel drauf, ab in den ofen", row: 0, align: right }
faq:
  - { tag: ging schief, question: "TODO(valentin): Frage", answer: "TODO(valentin)" }
  - { tag: abkürzung, question: "Wann wird der Toast gebacken, damit er mild bleibt?", answer: "Am selben Tag: kräftig kneten (Fenstertest), beim Formen die Luft herausdrücken und eng aufrollen." }
  # Valentin's text (round 4), word for word; draft until he confirms.
  - { tag: abkürzung, question: "Der Toast geht in der Form nicht bis zum Deckel auf.", answer: "Kein Problem, vorausgesetzt du hast der Gare lange genug Zeit gegeben. Falls der Teig immer noch nicht bis etwa 2 cm unter den Rand der Form geht, kannst du ihn trotzdem backen. Im Ofen geht er nochmal auf. Vielleicht bekommst du dann ein oben abgerundetes Brot statt eines perfekt eckigen, aber das macht keinen Unterschied." }
  # Answer: Valentin's text (batch rezepte-sauerteig), word for word; question wording is a draft.
  - { tag: abkürzung, question: "Geht es auch ohne Kochstück?", answer: "Das Kochstück kannst du auch weglassen. Dann gibst du die 25 g Mehl und die 125 g Haferdrink einfach direkt mit in den Teig." }
bakeTimeHint: false  # loaf hint does not fit tin/tray bakes, TODO(valentin): eigene werte
draft: true
published: true
---
