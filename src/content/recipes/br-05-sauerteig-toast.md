---
code: BR-05
title: Sauerteig-Toast
overviewTitle: Toast
subtitle: "Duftet schon im Ofen nach Butter. Goldbraun, fluffig und so, wie Toast eigentlich schmecken sollte."
order: 5
loaf: { lengthCm: 21.5, widthCm: 12, heightCm: 11, sizeOf: form, basket: "kastenform 21,5 × 12 cm", yieldLabel: "1 Toastbrot", scaledYields: { 0.5: "mini Toast", 0.75: "kleiner Toast", 1.5: "großer Toast", 2: "2 Toastbrote" } }  # Valentin, 2026-12-19: the tin, 21,5 × 12 cm, Höhe 11 cm
photos: { loaf: /photos/toast.jpg, crumb: /photos/toastscheibe-quadrat.jpg }
# Round 5: Buttertoast (was "Hell") · Dinkelvollkorn · Weizenvollkorn
# (incoming/rezepte-sauerteig.md).
variants:
  # Round 6, block 35: one light flour entry; round 7, block 41: written "T65/T55/550 S-Fit"; amounts confirmed round 7 (550 S-Fit water)
  - id: standard
    label: Buttertoast
    # Round 12 (Valentin): the toast photos show Buttertoast; the other
    # variants show "foto folgt" (as block 47).
    photo: /photos/toast.jpg
    crumbPhoto: /photos/toastscheibe-quadrat.jpg
    note: "Hier wird hauptsächlich geknetet, das Dehnen danach ist nur ein kleiner Zusatzschritt. Die Butter erst einkneten, wenn der Teig schon glatt ist."
    flours: "T65/T55/550 S-Fit"
    taste: "Der Klassiker. Weich, fluffig und goldbraun aus der Form."
    ingredients:  # Kochstück-Version
      - { amount: 25, unit: g, name: "Weizenmehl T65/T55/550 S-Fit (Kochstück)" }
      - { amount: 125, unit: g, name: "Haferdrink (Kochstück)" }
      - { amount: 415, unit: g, name: "Weizenmehl T65/T55/550 S-Fit" }
      - { amount: 125, unit: g, name: Haferdrink }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 15, unit: g, name: Zucker }
      - { amount: 9, unit: g, name: Salz }
      - { amount: 50, unit: g, name: "Butter, weich" }
  - id: dinkelvollkorn
    label: Dinkelvollkorn
    # Valentin, 2026-12-20: new photos of this variant; the loaf cut to 4:3 like
    # Buttertoast's, and Buttertoast's slice cut square like this crumb (bread
    # whole in both), so the page does not jump on a variant switch.
    photo: /photos/dinkeltoast-4zu3.jpg
    crumbPhoto: /photos/dinkeltoast-krume.jpg
    taste: "Etwas kerniger als der Klassiker, mit nussiger Dinkelnote."
    flours: "T65/T55/550 S-Fit + Dinkelvollkorn"
    note: "Etwas mehr Haferdrink, weil das Vollkorn mehr aufnimmt. Kürzer kneten als beim hellen, der Dinkel verträgt nicht so viel."
    ingredients:  # 30 % Dinkelvollkorn
      - { amount: 25, unit: g, name: "Weizenmehl T65/T55/550 S-Fit (Kochstück)" }
      - { amount: 125, unit: g, name: "Haferdrink (Kochstück)" }
      - { amount: 265, unit: g, name: "Weizenmehl T65/T55/550 S-Fit" }
      - { amount: 150, unit: g, name: Dinkelvollkornmehl }
      - { amount: 140, unit: g, name: Haferdrink }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 15, unit: g, name: Zucker }
      - { amount: 9, unit: g, name: Salz }
      - { amount: 50, unit: g, name: "Butter, weich" }
  - id: weizenvollkorn
    label: Weizenvollkorn
    taste: "Herzhafter und kräftiger im Geschmack, mit vollem Getreidearoma."
    flours: "T65/T55/550 S-Fit + Weizenvollkorn"
    note: "Etwas mehr Haferdrink, weil das Vollkorn mehr aufnimmt."
    ingredients:  # "Mit Weizenvollkorn gleiche Mengen, normal 10 Min kneten."
      - { amount: 25, unit: g, name: "Weizenmehl T65/T55/550 S-Fit (Kochstück)" }
      - { amount: 125, unit: g, name: "Haferdrink (Kochstück)" }
      - { amount: 265, unit: g, name: "Weizenmehl T65/T55/550 S-Fit" }
      - { amount: 150, unit: g, name: Weizenvollkornmehl }
      - { amount: 140, unit: g, name: Haferdrink }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 15, unit: g, name: Zucker }
      - { amount: 9, unit: g, name: Salz }
      - { amount: 50, unit: g, name: "Butter, weich" }
# Round 6, block 33: Valentin recommends this plan (it is also the default).
recommendedPlan: tag
# 2026-12-20 (order point 3): the salt note is gone from the toast.
# 2026-12-20 (order point 4): the sugar stays in the mixing step (Valentin), so
# the kneading note names salt and butter only.
# TODO(valentin): drafts, the kneading note (salt and butter in 3 portions),
# the sentence and pdf words "ab dem Ende des Knetens" in the Stockgare, and the
# relativized Buttertoast note.
plans:  # Entwurf aus incoming/rezepte-sauerteig.md, pdf lines: TODO(valentin): prüfen
  - id: tag
    label: An einem Tag
    choiceNote: "für einen milden, leichten toast"
    duration: ca. 12 h
    steps:
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h" }
      - { phase: Morgens, text: "25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend.", pdf: "kochstück, 25 g mehl + 125 g haferdrink zur dicken paste erhitzen, abkühlen (auch am vorabend)", duration: "1 h" }
      - { phase: Morgens, text: "Das Kochstück mit Mehl, Haferdrink, Starter und Zucker mischen und 30 min ruhen lassen.", pdf: "kochstück, mehl, haferdrink, starter + zucker mischen, 30 min ruhen", duration: "30 min", note: "autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein." }
      - { phase: Morgens, text: "Salz zugeben und 10 min kneten. Mit Dinkelvollkorn knete ich nur 6–8 min. Dann die Butter stückweise einkneten.", pdf: "salz rein, 10 min kneten (dinkel 6–8 min), butter stückweise rein", duration: "", note: "salz und butter gebe ich meistens jeweils in 3 häppchen dazu, während alles knetet." }
      - { phase: Mittags, text: "Stockgare warm, bis der Teig etwa +50 % Volumen hat. Ab dem Ende des Knetens gerechnet sind das etwa 3–4 h. Nach den ersten 30 min mache ich eine Runde Dehnen. Mit Dinkelvollkorn geht es schneller, dann sind es eher 2,5–3,5 h.", pdf: "stockgare warm bis +50 % (3–4 h ab kneten), nach 30 min einmal dehnen (dinkel 2,5–3,5 h)", duration: "3–4 h" }
      - { phase: Nachmittags, text: "Den Teig in 3 gleich schwere Stücke teilen, rund formen und 15 min ruhen lassen. Dann flach drücken, die Luft herausdrücken, eng aufrollen und mit der Naht nach unten in die gefettete Form legen.", pdf: "3 gleiche stücke, rund formen, 15 min ruhen, flach drücken, eng aufrollen, naht unten in die gefettete form", duration: "30 min" }
      - { phase: Nachmittags, text: "Stückgare in der Form. Wenn zum Rand nur noch 1,5–2 cm fehlen, kommt der Deckel drauf.", pdf: "stückgare bis 1,5–2 cm unter den rand, deckel drauf", duration: "3–4 h" }
      - { phase: Abends, text: "Den Ofen auf 200 °C vorheizen. Den Toast mit Deckel 35–40 min bei 200 °C backen.", pdf: "ofen auf 200 °C vorheizen · 35–40 min mit deckel 200 °C", duration: "35–40 min", bake: true }
      - { phase: Abends, text: "Sofort aus der Form stürzen und 2 h auskühlen lassen.", pdf: "sofort stürzen, 2 h auskühlen", duration: "2 h" }
    schedule:
      start: { day: tag 1, clock: "06:30" }
      segments:
        - { from: 0, to: 3.5, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 3.5, to: 4, kind: dough, label: mischen, duration: "30 min" }
        - { from: 4, to: 7.5, kind: dough, label: stockgare, duration: "3–4 h" }
        - { from: 7.5, to: 8, kind: dough, label: formen, duration: "30 min" }
        - { from: 8, to: 11, kind: dough, label: stückgare, duration: "3–4 h" }
        - { from: 11, to: 11.67, kind: oven, label: ofen, duration: "35–40 min" }
        - { from: 11.67, to: 13.67, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 2.5, 3.5, 4, 4.5, 7.5, 11]
      notes:
        - { at: 0, text: "starter füttern", row: 0, align: left }
        - { at: 2.5, text: "kochstück kochen", row: 1, align: left }
        - { at: 4, text: "kneten, butter rein", row: 2, align: left }
        - { at: 4.5, text: "einmal dehnen", row: 0, align: left }
        - { at: 7.5, text: "formen", row: 0, align: left }
        - { at: 11, text: "deckel drauf, ab in den ofen", row: 1, align: right }
  - id: nacht
    label: Über Nacht
    choiceNote: "für bessere verträglichkeit und eine sauerteig-note"
    duration: ca. 28 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h" }
      - { phase: Morgens, text: "25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend.", pdf: "kochstück, 25 g mehl + 125 g haferdrink zur dicken paste erhitzen, abkühlen (auch am vorabend)", duration: "1 h" }
      - { phase: Morgens, text: "Das Kochstück mit Mehl, Haferdrink, Starter und Zucker mischen und 30 min ruhen lassen.", pdf: "kochstück, mehl, haferdrink, starter + zucker mischen, 30 min ruhen", duration: "30 min", note: "autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein." }
      - { phase: Morgens, text: "Salz zugeben und 10 min kneten. Mit Dinkelvollkorn knete ich nur 6–8 min. Dann die Butter stückweise einkneten.", pdf: "salz rein, 10 min kneten (dinkel 6–8 min), butter stückweise rein", duration: "", note: "salz und butter gebe ich meistens jeweils in 3 häppchen dazu, während alles knetet." }
      - { phase: Mittags, text: "Stockgare warm, bis der Teig etwa +50 % Volumen hat. Ab dem Ende des Knetens gerechnet sind das etwa 3–4 h. Nach den ersten 30 min mache ich eine Runde Dehnen. Mit Dinkelvollkorn geht es schneller, dann sind es eher 2,5–3,5 h.", pdf: "stockgare warm bis +50 % (3–4 h ab kneten), nach 30 min einmal dehnen (dinkel 2,5–3,5 h)", duration: "3–4 h" }
      - { phase: Nachmittags, text: "Den Teig in 3 gleich schwere Stücke teilen, rund formen und 15 min ruhen lassen. Dann flach drücken, die Luft herausdrücken, eng aufrollen und mit der Naht nach unten in die gefettete Form legen.", pdf: "3 gleiche stücke, rund formen, 15 min ruhen, flach drücken, eng aufrollen, naht unten in die gefettete form", duration: "30 min" }
      - { phase: Nachmittags, text: "Die Form abdecken und direkt in den Kühlschrank stellen. Über Nacht wird der Toast etwas säuerlicher.", pdf: "abgedeckt direkt in den kühlschrank", duration: "über nacht" }
      - { phase: Tag 2, text: "Morgens 1–2 h bei Raumtemperatur stehen lassen. Wenn zum Rand nur noch 1,5–2 cm fehlen, kommt der Deckel drauf.", pdf: "bei raumtemperatur bis 1,5–2 cm unter den rand, deckel drauf", duration: "1–2 h" }
      - { phase: Tag 2, text: "Den Ofen auf 200 °C vorheizen. Den Toast mit Deckel 35–40 min bei 200 °C backen.", pdf: "ofen auf 200 °C vorheizen · 35–40 min mit deckel 200 °C", duration: "35–40 min", bake: true }
      - { phase: Tag 2, text: "Sofort aus der Form stürzen und 2 h auskühlen lassen.", pdf: "sofort stürzen, 2 h auskühlen", duration: "2 h" }
    schedule:
      start: { day: vorabend, clock: "18:00" }
      segments:
        # design-7.2: two starter segments as in BR-01 to BR-04 (evening feed over night, morning feed 3–6 h).
        - { from: 0, to: 12, kind: starter, label: starter, duration: "über nacht" }
        - { from: 12, to: 16, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 16, to: 16.5, kind: dough, label: mischen, duration: "30 min" }
        - { from: 16.5, to: 20.5, kind: dough, label: stockgare, duration: "3–4 h" }
        - { from: 20.5, to: 21, kind: dough, label: formen, duration: "30 min" }
        - { from: 21, to: 37.5, kind: fridge, label: kühlschrank, duration: "über nacht" }
        - { from: 37.5, to: 39, kind: dough, label: stückgare, duration: "1–2 h" }
        - { from: 39, to: 39.67, kind: oven, label: ofen, duration: "35–40 min" }
        - { from: 39.67, to: 41.67, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 12, 15, 16, 16.5, 17, 20.5, 21, 37.5, 39]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 12, text: "nochmal füttern", row: 1, align: left }
        - { at: 15, text: "kochstück kochen", row: 2, align: left }
        - { at: 16.5, text: "kneten, butter rein", row: 0, align: left }
        - { at: 17, text: "einmal dehnen", row: 1, align: left }
        - { at: 20.5, text: "formen, kühlschrank", row: 1, align: left }
        - { at: 37.5, text: "raus aus dem kühlschrank", row: 2, align: left }
        - { at: 39, text: "deckel drauf, ab in den ofen", row: 0, align: right }
bakeTimeHint: false  # loaf hint does not fit tin/tray bakes, TODO(valentin): eigene werte
published: true
---
