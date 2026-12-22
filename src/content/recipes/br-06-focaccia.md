---
code: BR-06
title: Focaccia
subtitle: "Viel Wasser, gutes Olivenöl und Meersalz. Außen knusprig, innen luftig mit großen Poren."
order: 6
loaf: { lengthCm: 30, widthCm: 20, sizePlaceholder: true, basket: "topf, backform ca. 30 × 20 cm oder\u00A0blech", yieldLabel: "1 Focaccia", scaledYields: { 0.5: "mini Focaccia", 0.75: "kleines Focaccia", 1.5: "großes Focaccia", 2: "2 Focaccias" } }  # TODO(valentin): Form und Maße (Valentin, 2026-12-19: reiche ich nach); 30 × 20 from incoming/rezepte-sauerteig.md is not shown as a measure. Vessel line: draft after Valentin, 2026-12-22 evening ("Ich backe sie tatsächlich im Topf. Man kann sie aber auch in einer Backform oder auf dem Blech machen."), TODO(valentin): prüfen
# photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
variants:
  - id: standard
    label: Standard
    ingredients:  # Entwurf aus incoming/rezepte-sauerteig.md (80 % Hydration), TODO(valentin): prüfen
      - { amount: 500, unit: g, name: "Weizenmehl T55, mind. 12 % Eiweiß" }
      - { amount: 390, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 15, unit: ml, name: "Olivenöl (im Teig)" }
      - { amount: 10, unit: g, name: Salz }
# Valentin, 2026-12-19: the one-day plan is the recommendation and the default
# (the first plan is the one a page opens with).
recommendedPlan: tag
# 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words).
plans:  # Entwurf aus incoming/rezepte-sauerteig.md, pdf lines: TODO(valentin): prüfen
  - id: tag
    label: An einem Tag
    choiceNote: "mild und frisch, mit wenig säure"
    duration: ca. 10 h
    steps:
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h" }
      - { phase: Mittags, text: "Mehl, Wasser und Starter mischen. Dann Salz und 15 ml Olivenöl einarbeiten.", pdf: "mehl, wasser + starter mischen, salz + 15 ml olivenöl rein", duration: "", extraNote: { text: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." } }
      - { phase: Nachmittags, text: "Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min. Nur falten, nie kneten. Ab dem Starter gerechnet dauert die Stockgare etwa 5 h.", pdf: "stockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), nie kneten (ca. 5 h ab starter)", duration: "ca. 5 h", note: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist." }
      - { phase: Abends, text: "Die Form mit Backpapier auslegen und reichlich Olivenöl hineingeben. Den Teig hineingeben, mit geölten Fingern in die Ecken schieben und 45 min ruhen lassen. Nicht mehr falten.", pdf: "form mit backpapier + viel öl, teig rein, in die ecken schieben, 45 min ruhen", duration: "45 min", note: "mit geölten fingern in die ecken schieben und kleine kuhlen in den teig drücken." }
      - { phase: Abends, text: "Den Ofen auf 220 °C vorheizen. Mit geölten Fingern Dellen in den Teig drücken, Olivenöl und grobes Meersalz darauf geben, dazu Belag nach Wahl. Auf der untersten Schiene 22–25 min bei 220 °C backen.", pdf: "ofen auf 220 °C vorheizen · dellen, öl, grobes meersalz, belag · unten 22–25 min bei 220 °C", duration: "22–25 min", bake: true }
      - { phase: Abends, text: "Sofort aus der Form nehmen und 15–20 min auskühlen lassen.", pdf: "sofort aus der form, auskühlen", duration: "15–20 min" }
    schedule:
      start: { day: tag 1, clock: "09:30" }
      segments:
        - { from: 0, to: 3.5, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 3.5, to: 8.5, kind: dough, label: stockgare, duration: "ca. 5 h" }
        - { from: 8.5, to: 9.25, kind: dough, label: "in der form", duration: "45 min" }
        - { from: 9.25, to: 9.67, kind: oven, label: ofen, duration: "22–25 min" }
        - { from: 9.67, to: 10, kind: cool, label: auskühlen, duration: "15–20 min" }
      ticks: [0, 3.5, 4, 4.5, 5, 5.5, 8.5, 9.25]
      notes:
        - { at: 0, text: "starter füttern", row: 0, align: left }
        - { at: 3.5, text: "mischen, salz + öl rein", row: 1, align: left }
        - { at: 4.5, text: "dehnen & falten", row: 2, align: left }
        - { at: 8.5, text: "in die form", row: 1, align: left }
        - { at: 9.25, text: "dellen, ab in den ofen", row: 0, align: right }
  - id: nacht
    label: Über Nacht
    choiceNote: "für ein stärkeres sauerteig-aroma"
    duration: ca. 24 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h" }
      - { phase: Mittags, text: "Mehl, Wasser und Starter mischen. Dann Salz und 15 ml Olivenöl einarbeiten.", pdf: "mehl, wasser + starter mischen, salz + 15 ml olivenöl rein", duration: "", extraNote: { text: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." } }
      - { phase: Mittags, text: "Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min. Nur falten, nie kneten.", pdf: "stockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), nie kneten", duration: "3–4 h", note: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist." }
      - { phase: Nachmittags, text: "Die Form mit Backpapier auslegen und reichlich Olivenöl hineingeben. Den Teig in die Form geben, abdecken und in den Kühlschrank stellen.", pdf: "form mit backpapier + viel öl, teig rein, abgedeckt in den kühlschrank", duration: "12–16 h" }
      - { phase: Tag 2, text: "Den Teig bei Raumtemperatur stehen lassen, bis er weich und blasig ist. Mit geölten Fingern in die Ecken schieben, nicht mehr falten.", pdf: "bei raumtemperatur bis weich + blasig, mit geölten fingern in die ecken", duration: "1,5–2 h", note: "mit geölten fingern in die ecken schieben und kleine kuhlen in den teig drücken." }
      - { phase: Tag 2, text: "Den Ofen auf 220 °C vorheizen. Mit geölten Fingern Dellen in den Teig drücken, Olivenöl und grobes Meersalz darauf geben, dazu Belag nach Wahl. Auf der untersten Schiene 22–25 min bei 220 °C backen.", pdf: "ofen auf 220 °C vorheizen · dellen, öl, grobes meersalz, belag · unten 22–25 min bei 220 °C", duration: "22–25 min", bake: true }
      - { phase: Tag 2, text: "Sofort aus der Form nehmen und 15–20 min auskühlen lassen.", pdf: "sofort aus der form, auskühlen", duration: "15–20 min" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        # design-7.2: two starter segments as in BR-01 to BR-04 (evening feed over night, morning feed 3–6 h).
        - { from: 0, to: 12, kind: starter, label: starter, duration: "über nacht" }
        - { from: 12, to: 16, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 16, to: 20, kind: dough, label: stockgare, duration: "3–4 h" }
        - { from: 20, to: 34, kind: fridge, label: kühlschrank, duration: "12–16 h" }
        - { from: 34, to: 35.75, kind: dough, label: gare, duration: "1,5–2 h" }
        - { from: 35.75, to: 36.17, kind: oven, label: ofen, duration: "22–25 min" }
        - { from: 36.17, to: 36.5, kind: cool, label: auskühlen, duration: "15–20 min" }
      ticks: [0, 12, 16, 16.5, 17, 17.5, 18, 20, 34, 35.75]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 12, text: "nochmal füttern", row: 1, align: left }
        - { at: 16, text: "mischen, salz + öl rein", row: 2, align: left }
        - { at: 17, text: "dehnen & falten", row: 0, align: left }
        - { at: 20, text: "in die form, kühlschrank", row: 1, align: left }
        - { at: 34, text: "raus aus dem kühlschrank", row: 2, align: left }
        - { at: 35.75, text: "dellen, ab in den ofen", row: 0, align: right }
bakeTimeHint: false  # loaf hint does not fit tin/tray bakes, TODO(valentin): eigene werte
published: true
---
