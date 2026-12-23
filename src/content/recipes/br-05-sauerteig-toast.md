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
    crumbName: dinkelvollkorn-toast
    # Valentin, 2026-12-20: new photos of this variant; the loaf cut to 4:3 like
    # Buttertoast's, and Buttertoast's slice cut square like this crumb (bread
    # whole in both), so the page does not jump on a variant switch.
    photo: /photos/dinkeltoast-4zu3.jpg
    crumbPhoto: /photos/dinkeltoast-krume.jpg
    taste: "Etwas kerniger als der Klassiker, mit nussiger Dinkelnote."
    flours: "T65/T55/550 S-Fit + Dinkelvollkorn"
    note: "Etwas mehr Haferdrink, weil das Vollkorn mehr aufnimmt. Kürzer kneten als beim Buttertoast, der Dinkel verträgt nicht so viel."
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
    crumbName: weizenvollkorn-toast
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
# The Dinkelvollkorn hand note at the Stockgare (answer 1 of the text pass), confirmed by Valentin 2026-12-23.
# Valentin's text pass (2026-12-22, incoming/ph4-texte-gesamtstand.md part 4): steps, times,
# hand notes and schedules. Work plan and schedule show the same times; step texts only part-times.
plans:
  - id: tag
    label: An einem Tag
    choiceNote: "für einen milden, leichten toast"
    duration: ca. 11 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h", note: "ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter." }
      - { phase: Morgens, text: "25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend, dann abgedeckt in den Kühlschrank.", pdf: "kochstück, 25 g mehl + 125 g haferdrink zur dicken paste erhitzen, abkühlen (auch am vorabend)", duration: "1 h" }
      - { phase: Morgens, text: "Das Kochstück mit Mehl, Haferdrink und Zucker mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "kochstück, mehl, haferdrink + zucker mischen (autolyse), noch ohne starter + salz", duration: "45 min", note: "autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein." }
      - { phase: Morgens, text: "Starter einarbeiten.", pdf: "starter einarbeiten", duration: "" }
      - { phase: Morgens, text: "Salz zugeben und 10 min kneten, bis der Teig glatt ist. Mit Dinkelvollkorn knete ich nur 6–8 min. Dann die Butter stückweise einkneten.", pdf: "salz rein, 10 min kneten (dinkel 6–8 min), butter stückweise rein", duration: "", note: "salz und butter gebe ich meistens jeweils in 3 häppchen dazu, während alles knetet." }
      - { phase: Mittags, text: "Stockgare warm, bis der Teig etwa +50 % Volumen hat. Nach den ersten 30 min mache ich eine Runde Dehnen. Mit Dinkelvollkorn geht es schneller.", pdf: "stockgare warm bis +50 % (ab kneten), nach 30 min einmal dehnen (dinkel 2,5–3,5 h)", duration: "3–4 h", note: "warm heißt bei mir in einer warmen küche oder im ofen, nur mit licht. so 26–28 °C sind gut.", extraNote: { text: "mit dinkelvollkorn sind es eher 2,5–3,5 h.", variants: [dinkelvollkorn] } }
      - { phase: Nachmittags, text: "Den Teig in 3 gleich schwere Stücke teilen, rund formen und 15 min ruhen lassen. Dann flach drücken, die Luft herausdrücken, eng aufrollen und mit der Naht nach unten in die gefettete Form legen.", pdf: "3 gleiche stücke, rund formen, 15 min ruhen, flach drücken, eng aufrollen, naht unten in die gefettete form", duration: "30 min", note: "die 15 min ruhe skippe ich sogar meistens." }
      - { phase: Nachmittags, text: "Stückgare in der Form, der Deckel kommt direkt drauf. Wenn zum Rand nur noch 1–2 cm fehlen, ist der Toast bereit für den Ofen.", pdf: "stückgare mit deckel, bis 1–2 cm unter den rand", duration: "3–4 h" }
      - { phase: Abends, text: "Den Ofen auf 200 °C vorheizen, am besten schon, während der Teig noch geht. Den Toast mit Deckel bei 200 °C backen.", pdf: "ofen auf 200 °C vorheizen · 35–40 min mit deckel 200 °C", duration: "35–40 min", bake: true }
      - { phase: Abends, text: "Sofort aus der Form stürzen und auf dem Gitter auskühlen lassen.", pdf: "sofort stürzen, auf dem gitter auskühlen", duration: "2 h" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 11, kind: starter, label: starter, duration: "über nacht" }
        - { from: 11, to: 14.5, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 14.5, to: 15.25, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 15.25, to: 18.75, kind: dough, label: stockgare, duration: "3–4 h" }
        - { from: 18.75, to: 19.25, kind: dough, label: formen, duration: "30 min" }
        - { from: 19.25, to: 22.75, kind: dough, label: stückgare, duration: "3–4 h" }
        - { from: 22.75, to: 23.38, kind: oven, label: ofen, duration: "35–40 min" }
        - { from: 23.38, to: 25.38, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 11, 13.5, 14.5, 15.25, 15.75, 18.75, 19.25, 22.75]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 11, text: "nochmal füttern", row: 1, align: left }
        - { at: 13.5, text: "kochstück kochen", row: 2, align: left }
        - { at: 15.25, text: "kneten, butter rein", row: 0, align: left }
        - { at: 15.75, text: "einmal dehnen", row: 1, align: left }
        - { at: 18.75, text: "formen, deckel drauf", row: 2, align: left }
        - { at: 22.75, text: "ab in den ofen", row: 0, align: right }
  - id: nacht
    label: Über Nacht
    choiceNote: "für bessere verträglichkeit und eine sauerteig-note"
    duration: ca. 21 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Nachmittags, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h", note: "ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter." }
      - { phase: Nachmittags, text: "25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend, dann abgedeckt in den Kühlschrank.", pdf: "kochstück, 25 g mehl + 125 g haferdrink zur dicken paste erhitzen, abkühlen (auch am vorabend)", duration: "1 h" }
      - { phase: Abends, text: "Das Kochstück mit Mehl, Haferdrink und Zucker mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "kochstück, mehl, haferdrink + zucker mischen (autolyse), noch ohne starter + salz", duration: "45 min", note: "autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein." }
      - { phase: Abends, text: "Starter einarbeiten.", pdf: "starter einarbeiten", duration: "" }
      - { phase: Abends, text: "Salz zugeben und 10 min kneten, bis der Teig glatt ist. Mit Dinkelvollkorn knete ich nur 6–8 min. Dann die Butter stückweise einkneten.", pdf: "salz rein, 10 min kneten (dinkel 6–8 min), butter stückweise rein", duration: "", note: "salz und butter gebe ich meistens jeweils in 3 häppchen dazu, während alles knetet." }
      - { phase: Abends, text: "Stockgare warm, bis der Teig etwa +50 % Volumen hat. Nach den ersten 30 min mache ich eine Runde Dehnen. Mit Dinkelvollkorn geht es schneller.", pdf: "stockgare warm bis +50 % (ab kneten), nach 30 min einmal dehnen (dinkel 2,5–3,5 h)", duration: "3–4 h", note: "warm heißt bei mir in einer warmen küche oder im ofen, nur mit licht. so 26–28 °C sind gut.", extraNote: { text: "mit dinkelvollkorn sind es eher 2,5–3,5 h.", variants: [dinkelvollkorn] } }
      - { phase: Abends, text: "Den Teig in 3 gleich schwere Stücke teilen, rund formen und 15 min ruhen lassen. Dann flach drücken, die Luft herausdrücken, eng aufrollen und mit der Naht nach unten in die gefettete Form legen.", pdf: "3 gleiche stücke, rund formen, 15 min ruhen, flach drücken, eng aufrollen, naht unten in die gefettete form", duration: "30 min", note: "die 15 min ruhe skippe ich sogar meistens." }
      - { phase: Abends, text: "Den Deckel draufsetzen und die Form direkt in den Kühlschrank stellen. Über Nacht wird der Toast etwas säuerlicher.", pdf: "deckel drauf, direkt in den kühlschrank", duration: "8–12 h" }
      - { phase: Tag 2, text: "Morgens bei Raumtemperatur stehen lassen, bis zum Rand nur noch 1–2 cm fehlen. Geh hier nach der Höhe, nicht nach der Uhr.", pdf: "bei raumtemperatur, bis 1–2 cm unter den rand", duration: "2–4 h" }
      - { phase: Tag 2, text: "Den Ofen auf 200 °C vorheizen, am besten schon, während der Teig noch geht. Den Toast mit Deckel bei 200 °C backen.", pdf: "ofen auf 200 °C vorheizen · 35–40 min mit deckel 200 °C", duration: "35–40 min", bake: true }
      - { phase: Tag 2, text: "Sofort aus der Form stürzen und auf dem Gitter auskühlen lassen.", pdf: "sofort stürzen, auf dem gitter auskühlen", duration: "2 h" }
    # Valentin, 2026-12-23 (baker check 2, question 12): the dough is made in
    # the evening, so the fridge comes close to its 8–12 h (drawn 10 h). The
    # second feeding moves to the afternoon so the starter peaks in the evening.
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 17, kind: starter, label: starter, duration: "über nacht" }
        - { from: 17, to: 20.5, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 20.5, to: 21.25, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 21.25, to: 24.75, kind: dough, label: stockgare, duration: "3–4 h" }
        - { from: 24.75, to: 25.25, kind: dough, label: formen, duration: "30 min" }
        - { from: 25.25, to: 35.25, kind: fridge, label: kühlschrank, duration: "8–12 h" }
        - { from: 35.25, to: 38.25, kind: dough, label: stückgare, duration: "2–4 h" }
        - { from: 38.25, to: 38.88, kind: oven, label: ofen, duration: "35–40 min" }
        - { from: 38.88, to: 40.88, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 17, 19.5, 20.5, 21.25, 21.75, 24.75, 25.25, 35.25, 38.25]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 17, text: "nochmal füttern", row: 1, align: left }
        - { at: 19.5, text: "kochstück kochen", row: 2, align: left }
        - { at: 21.25, text: "kneten, butter rein", row: 0, align: left }
        - { at: 21.75, text: "einmal dehnen", row: 1, align: left }
        - { at: 24.75, text: "formen, deckel drauf, kühlschrank", row: 2, align: left }
        - { at: 35.25, text: "raus aus dem kühlschrank", row: 1, align: left }
        - { at: 38.25, text: "ab in den ofen", row: 0, align: right }
bakeTimeHint: false  # loaf hint does not fit tin/tray bakes, TODO(valentin): eigene werte
published: true
---
