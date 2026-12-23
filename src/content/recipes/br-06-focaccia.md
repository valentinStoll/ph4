---
code: BR-06
title: Focaccia
subtitle: "Viel Wasser, gutes Olivenöl und Meersalz. Außen knusprig, innen luftig mit großen Poren."
order: 6
loaf: { lengthCm: 30, widthCm: 20, sizePlaceholder: true, basket: "topf", yieldLabel: "1 focaccia", scaledYields: { 0.5: "mini focaccia", 0.75: "kleine focaccia", 1.5: "große focaccia", 2: "2 focaccias" } }  # TODO(valentin): Form und Maße (Valentin, 2026-12-19: reiche ich nach); 30 × 20 from incoming/rezepte-sauerteig.md is not shown as a measure. Basket and yields: Valentin's text pass (2026-12-22); the tin or tray is a hand note at the step.
# photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
variants:
  - id: standard
    label: Standard
    ingredients:  # from incoming/rezepte-sauerteig.md (80 % Hydration); amounts as in Valentin's text pass (part 4)
      - { amount: 500, unit: g, name: "Weizenmehl T55, mind. 12 % Eiweiß" }
      - { amount: 390, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 15, unit: ml, name: "Olivenöl (im Teig)" }
      - { amount: 10, unit: g, name: Salz }
# Valentin, 2026-12-19: the one-day plan is the recommendation and the default
# (the first plan is the one a page opens with).
recommendedPlan: tag
# 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words).
# Valentin's text pass (2026-12-22, incoming/ph4-texte-gesamtstand.md part 4): steps, times,
# hand notes and schedules. Work plan and schedule show the same times; step texts only part-times.
# Valentin, 2026-12-23 (baker check 2, question 11): the doneness cue ends the bake step.
# Valentin, 2026-12-23 (~06:30, answer 1): the baker's cue "Er wackelt dann und hat Blasen an
# der Oberfläche." as normal text here too, after the +70 % of the one-day bulk (as at the ciabatta).
plans:
  - id: tag
    label: An einem Tag
    choiceNote: "mild und frisch, mit wenig säure"
    duration: ca. 9 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h", note: "ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter." }
      - { phase: Morgens, text: "Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + wasser mischen (autolyse), noch ohne starter + salz", duration: "45 min", note: "autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein." }
      - { phase: Mittags, text: "Starter einarbeiten.", pdf: "starter einarbeiten", duration: "" }
      - { phase: Mittags, text: "Salz und 15 ml Olivenöl einarbeiten.", pdf: "salz + 15 ml olivenöl einarbeiten", duration: "", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Mittags, text: "Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min. Nur falten, nie kneten. Dann weiter gehen lassen bis etwa +70 % Volumen. Er wackelt dann und hat Blasen an der Oberfläche. Die Zeit zählt ab dem Starter.", pdf: "stockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), nie kneten, bis +70 % (ab starter)", duration: "5–6 h", note: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem, wie weit der teig schon ist.", durationNote: "bei etwa 22 °C" }
      - { phase: Nachmittags, text: "Den Topf mit Backpapier auslegen und reichlich Olivenöl hineingeben. Den Teig hineingeben, mit geölten Fingern bis an den Rand schieben und ruhen lassen, bis er weich und blasig ist. Nicht mehr falten.", pdf: "topf mit backpapier + viel öl, teig rein, bis an den rand schieben, ruhen, bis er weich und blasig ist", duration: "1,5–2 h", note: "mit geölten fingern bis an den rand schieben. die dellen kommen erst vor dem backen.", extraNote: { text: "form oder blech gehen auch. ungefähr so groß wie der topf oder etwas größer." } }
      - { phase: Abends, text: "Den Ofen auf 220 °C vorheizen, am besten schon, während der Teig noch geht. Mit geölten Fingern Dellen in den Teig drücken, Olivenöl und grobes Meersalz darauf geben, dazu Belag nach Wahl. Auf der untersten Schiene ohne Deckel bei 220 °C backen. Sie ist fertig, wenn sie oben kräftig goldbraun und am Boden knusprig ist.", pdf: "ofen auf 220 °C vorheizen · dellen, öl, grobes meersalz, belag · unten 25–30 min ohne deckel bei 220 °C, bis oben goldbraun + boden knusprig", duration: "25–30 min", bake: true }
      - { phase: Abends, text: "Sofort aus dem Topf nehmen und auf dem Gitter auskühlen lassen.", pdf: "sofort aus dem topf, auf dem gitter auskühlen", duration: "15–20 min" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 11, kind: starter, label: starter, duration: "über nacht" }
        - { from: 11, to: 14.5, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 14.5, to: 15.25, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 15.25, to: 20.5, kind: dough, label: stockgare, duration: "5–6 h" }
        - { from: 20.5, to: 22.25, kind: dough, label: "im topf", duration: "1,5–2 h" }
        - { from: 22.25, to: 22.71, kind: oven, label: ofen, duration: "25–30 min" }
        - { from: 22.71, to: 23, kind: cool, label: auskühlen, duration: "15–20 min" }
      ticks: [0, 11, 14.5, 15.25, 15.75, 16.25, 16.75, 17.25, 20.5, 22.25]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 11, text: "nochmal füttern", row: 1, align: left }
        - { at: 14.5, text: "mehl + wasser mischen", row: 2, align: left }
        - { at: 15.25, text: "starter, salz + öl rein", row: 0, align: left }
        - { at: 16.25, text: "dehnen & falten", row: 1, align: left }
        - { at: 20.5, text: "in den topf", row: 2, align: left }
        - { at: 22.25, text: "dellen, ab in den ofen", row: 0, align: right }
  - id: nacht
    label: Über Nacht
    choiceNote: "für ein stärkeres sauerteig-aroma"
    duration: ca. 21 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h", note: "ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter." }
      - { phase: Mittags, text: "Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + wasser mischen (autolyse), noch ohne starter + salz", duration: "45 min", note: "autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein." }
      - { phase: Mittags, text: "Starter einarbeiten.", pdf: "starter einarbeiten", duration: "" }
      - { phase: Mittags, text: "Salz und 15 ml Olivenöl einarbeiten.", pdf: "salz + 15 ml olivenöl einarbeiten", duration: "", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Mittags, text: "Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min. Nur falten, nie kneten. Sie läuft hier nur bis etwa +40 % Volumen. Die Zeit zählt ab dem Starter.", pdf: "stockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), nie kneten, nur bis +40 % (ab starter)", duration: "3–4 h", note: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem, wie weit der teig schon ist.", durationNote: "bei etwa 22 °C" }
      - { phase: Nachmittags, text: "Den Topf mit Backpapier auslegen und reichlich Olivenöl hineingeben. Den Teig in den Topf geben, abdecken und in den Kühlschrank stellen.", pdf: "topf mit backpapier + viel öl, teig rein, abgedeckt in den kühlschrank", duration: "12–16 h", note: "form oder blech gehen auch. ungefähr so groß wie der topf oder etwas größer." }
      - { phase: Tag 2, text: "Den Teig bei Raumtemperatur stehen lassen, bis er weich und blasig ist. Mit geölten Fingern bis an den Rand schieben, nicht mehr falten.", pdf: "bei raumtemperatur, bis er weich und blasig ist, mit geölten fingern bis an den rand schieben", duration: "1,5–2 h", note: "mit geölten fingern bis an den rand schieben. die dellen kommen erst vor dem backen." }
      - { phase: Tag 2, text: "Den Ofen auf 220 °C vorheizen, am besten schon, während der Teig noch geht. Mit geölten Fingern Dellen in den Teig drücken, Olivenöl und grobes Meersalz darauf geben, dazu Belag nach Wahl. Auf der untersten Schiene ohne Deckel bei 220 °C backen. Sie ist fertig, wenn sie oben kräftig goldbraun und am Boden knusprig ist.", pdf: "ofen auf 220 °C vorheizen · dellen, öl, grobes meersalz, belag · unten 25–30 min ohne deckel bei 220 °C, bis oben goldbraun + boden knusprig", duration: "25–30 min", bake: true }
      - { phase: Tag 2, text: "Sofort aus dem Topf nehmen und auf dem Gitter auskühlen lassen.", pdf: "sofort aus dem topf, auf dem gitter auskühlen", duration: "15–20 min" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 12.5, kind: starter, label: starter, duration: "über nacht" }
        - { from: 12.5, to: 16, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 16, to: 16.75, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 16.75, to: 20.25, kind: dough, label: stockgare, duration: "3–4 h" }
        - { from: 20.25, to: 34.25, kind: fridge, label: kühlschrank, duration: "12–16 h" }
        - { from: 34.25, to: 36, kind: dough, label: akklimatisieren, duration: "1,5–2 h" }
        - { from: 36, to: 36.46, kind: oven, label: ofen, duration: "25–30 min" }
        - { from: 36.46, to: 36.75, kind: cool, label: auskühlen, duration: "15–20 min" }
      ticks: [0, 12.5, 16, 16.75, 17.25, 17.75, 18.25, 18.75, 20.25, 34.25, 36]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 12.5, text: "nochmal füttern", row: 1, align: left }
        - { at: 16, text: "mehl + wasser mischen", row: 2, align: left }
        - { at: 16.75, text: "starter, salz + öl rein", row: 0, align: left }
        - { at: 17.75, text: "dehnen & falten", row: 1, align: left }
        - { at: 20.25, text: "in den topf, kühlschrank", row: 2, align: left }
        - { at: 34.25, text: "raus aus dem kühlschrank", row: 1, align: left }
        - { at: 36, text: "dellen, ab in den ofen", row: 0, align: right }
bakeTimeHint: false  # loaf hint does not fit tin/tray bakes, TODO(valentin): eigene werte
published: true
---
