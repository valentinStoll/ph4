---
code: BR-08
title: Baguette
subtitle: "Französisches T65, lange geführt. Goldene Kruste mit aufgesprungenen Schnitten, innen weich und aromatisch."
order: 8
loaf: { lengthCm: 35, widthCm: 8, sizePlaceholder: true, basket: "bemehltes geschirrtuch", yieldLabel: "3 baguettes" }  # Länge aus incoming/rezepte-sauerteig.md (auf ca. 35 cm auslängen), Breite TODO(valentin)
# photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
variants:
  - id: standard
    label: Standard
    ingredients:  # Entwurf aus incoming/rezepte-sauerteig.md (71 % Hydration, gerechnet), TODO(valentin): prüfen
      - { amount: 500, unit: g, name: Weizenmehl T65 }
      - { amount: 320, unit: g, name: Wasser }
      - { amount: 20, unit: g, name: "Wasser (mit dem Salz)" }
      - { amount: 100, unit: g, name: Starter }
      - { amount: 10, unit: g, name: Salz }
# 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words).
plans:  # Entwurf aus incoming/rezepte-sauerteig.md, pdf lines: TODO(valentin): prüfen
  - id: nacht
    label: Über Nacht
    duration: ca. 26 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h" }
      - { phase: Morgens, text: "Mehl mit 320 g Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + 320 g wasser mischen (autolyse)", duration: "45 min", note: "autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein." }
      - { phase: Morgens, text: "Starter einarbeiten und 30 min ruhen lassen.", pdf: "starter einarbeiten, 30 min ruhen", duration: "30 min" }
      - { phase: Morgens, text: "Salz mit den restlichen 20 g Wasser einarbeiten und 30 min ruhen lassen.", pdf: "salz + 20 g wasser einarbeiten, 30 min ruhen", duration: "30 min", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Mittags, text: "3 Runden Dehnen und Falten im Abstand von 30 min. Die Stockgare läuft hier nur bis etwa +40 % Volumen.", pdf: "3× falten alle 30 min (dehnen, dann coil folds), nur bis +40 %", duration: "ca. 2 h", note: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem, wie weit der teig schon ist." }
      - { phase: Mittags, text: "Den Teig in einer Dose in den Kühlschrank stellen.", pdf: "in einer dose in den kühlschrank", duration: "12–16 h" }
      - { phase: Tag 2, text: "Den kalten Teig in 3 Stücke teilen, locker zu Rechtecken vorformen und 30 min ruhen lassen.", pdf: "kalt in 3 stücke teilen, locker vorformen, ruhen", duration: "30 min" }
      - { phase: Tag 2, text: "Jedes Stück zu einem Rechteck von etwa 20 cm flach drücken. Das obere Drittel zur Mitte falten und andrücken, dann das untere Drittel darüber legen und andrücken. Längs zuklappen und die Naht mit dem Handballen fest verschließen. Dann von der Mitte nach außen rollen und zu den Enden hin mehr Druck geben, in 2–3 Durchgängen bis auf etwa 35 cm. Mit der Naht nach oben ins bemehlte Tuch legen, mit einer Falte im Tuch zwischen den Teiglingen. Dann im Tuch gehen lassen (Stückgare). Kalter Teig braucht länger.", pdf: "auf 20 cm flach drücken, drittel falten, längs zu, naht fest, auf 35 cm rollen, naht oben ins tuch, stückgare (kalt länger)", duration: "1–1,5 h", note: "naht richtig fest verschließen." }
      - { phase: Tag 2, text: "Die Baguettes auf Backpapier rollen und mit 3–4 Schnitten fast längs einschneiden. Die Klinge liegt dabei flach, etwa 20°, und jeder Schnitt überlappt den nächsten ein wenig.", pdf: "auf backpapier rollen, 3–4 schnitte fast längs, flach (20°), überlappend", duration: "" }
      - { phase: Tag 2, text: "Den Ofen mit einem Blech und einem leeren Blech am Boden auf 250 °C vorheizen, am besten schon während der Stückgare. Die Baguettes aufs heiße Blech ziehen und eine Tasse heißes Wasser aufs untere Blech gießen. 10 min mit Dampf backen, dann das untere Blech herausnehmen und bei 230 °C etwa 12 min fertig backen.", pdf: "250 °C mit leerem blech am boden · aufs heiße blech ziehen, heißes wasser aufs untere blech · 10 min dampf · blech raus, 230 °C, ca. 12 min", duration: "ca. 22 min", bake: true }
      - { phase: Tag 2, text: "20 min auskühlen lassen.", pdf: "auskühlen", duration: "20 min" }
    schedule:
      start: { day: vorabend, clock: "18:00" }
      segments:
        # design-7.2: two starter segments as in BR-01 to BR-04 (evening feed over night, morning feed 3–6 h).
        - { from: 0, to: 12, kind: starter, label: starter, duration: "über nacht" }
        - { from: 12, to: 16, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 16, to: 16.75, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 16.75, to: 20, kind: dough, label: stockgare, duration: "ca. 3 h" }
        - { from: 20, to: 36, kind: fridge, label: kühlschrank, duration: "12–16 h" }
        - { from: 36, to: 36.5, kind: dough, label: vorformen, duration: "30 min" }
        - { from: 36.5, to: 37.75, kind: dough, label: stückgare, duration: "1–1,5 h" }
        - { from: 37.75, to: 38.12, kind: oven, label: ofen, duration: "ca. 22 min" }
        - { from: 38.12, to: 38.45, kind: cool, label: auskühlen, duration: "20 min" }
      ticks: [0, 12, 16, 16.75, 17.25, 17.75, 18.25, 18.75, 20, 36, 36.5, 37.75]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 12, text: "nochmal füttern", row: 1, align: left }
        - { at: 16, text: "mehl + wasser mischen", row: 2, align: left }
        - { at: 16.75, text: "starter + salz rein", row: 0, align: left }
        - { at: 17.75, text: "dehnen & falten", row: 1, align: left }
        - { at: 20, text: "in die dose, kühlschrank", row: 2, align: left }
        - { at: 36.5, text: "formen", row: 1, align: left }
        - { at: 37.75, text: "schneiden, ab in den ofen", row: 0, align: right }
  - id: tag
    label: An einem Tag
    duration: ca. 10 h
    steps:
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h" }
      - { phase: Morgens, text: "Mehl mit 320 g Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + 320 g wasser mischen (autolyse)", duration: "45 min", note: "autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein." }
      - { phase: Morgens, text: "Starter einarbeiten und 30 min ruhen lassen.", pdf: "starter einarbeiten, 30 min ruhen", duration: "30 min" }
      - { phase: Morgens, text: "Salz mit den restlichen 20 g Wasser einarbeiten und 30 min ruhen lassen.", pdf: "salz + 20 g wasser einarbeiten, 30 min ruhen", duration: "30 min", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Mittags, text: "Stockgare warm mit 3 Runden Dehnen und Falten im Abstand von 30 min, bis der Teig etwa +50–60 % Volumen hat. Ab dem Starter gerechnet sind das etwa 4 h.", pdf: "stockgare warm, 3× falten alle 30 min (dehnen, dann coil folds), bis +50–60 % (ca. 4 h ab starter)", duration: "ca. 3 h", note: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem, wie weit der teig schon ist." }
      - { phase: Nachmittags, text: "Den Teig in 3 Stücke teilen, locker zu Rechtecken vorformen und 20 min ruhen lassen.", pdf: "in 3 stücke teilen, locker vorformen, ruhen", duration: "20 min" }
      - { phase: Nachmittags, text: "Jedes Stück zu einem Rechteck von etwa 20 cm flach drücken. Das obere Drittel zur Mitte falten und andrücken, dann das untere Drittel darüber legen und andrücken. Längs zuklappen und die Naht mit dem Handballen fest verschließen. Dann von der Mitte nach außen rollen und zu den Enden hin mehr Druck geben, in 2–3 Durchgängen bis auf etwa 35 cm. Mit der Naht nach oben ins bemehlte Tuch legen, mit einer Falte im Tuch zwischen den Teiglingen. Dann im Tuch gehen lassen (Stückgare).", pdf: "auf 20 cm flach drücken, drittel falten, längs zu, naht fest, auf 35 cm rollen, naht oben ins tuch, stückgare", duration: "45–60 min", note: "naht richtig fest verschließen." }
      - { phase: Nachmittags, text: "Die Baguettes auf Backpapier rollen und mit 3–4 Schnitten fast längs einschneiden. Die Klinge liegt dabei flach, etwa 20°, und jeder Schnitt überlappt den nächsten ein wenig.", pdf: "auf backpapier rollen, 3–4 schnitte fast längs, flach (20°), überlappend", duration: "" }
      - { phase: Nachmittags, text: "Den Ofen mit einem Blech und einem leeren Blech am Boden auf 250 °C vorheizen, am besten schon während der Stückgare. Die Baguettes aufs heiße Blech ziehen und eine Tasse heißes Wasser aufs untere Blech gießen. 10 min mit Dampf backen, dann das untere Blech herausnehmen und bei 230 °C etwa 12 min fertig backen.", pdf: "250 °C mit leerem blech am boden · aufs heiße blech ziehen, heißes wasser aufs untere blech · 10 min dampf · blech raus, 230 °C, ca. 12 min", duration: "ca. 22 min", bake: true }
      - { phase: Nachmittags, text: "20 min auskühlen lassen.", pdf: "auskühlen", duration: "20 min" }
    schedule:
      start: { day: tag 1, clock: "06:30" }
      segments:
        - { from: 0, to: 3.5, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 3.5, to: 4.25, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 4.25, to: 8.25, kind: dough, label: stockgare, duration: "ca. 4 h" }
        - { from: 8.25, to: 8.58, kind: dough, label: vorformen, duration: "20 min" }
        - { from: 8.58, to: 9.5, kind: dough, label: stückgare, duration: "45–60 min" }
        - { from: 9.5, to: 9.87, kind: oven, label: ofen, duration: "ca. 22 min" }
        - { from: 9.87, to: 10.2, kind: cool, label: auskühlen, duration: "20 min" }
      ticks: [0, 3.5, 4.25, 4.75, 5.25, 5.75, 6.25, 8.25, 8.58, 9.5]
      notes:
        - { at: 0, text: "starter füttern", row: 0, align: left }
        - { at: 3.5, text: "mehl + wasser mischen", row: 1, align: left }
        - { at: 4.25, text: "starter + salz rein", row: 0, align: left }
        - { at: 5.25, text: "dehnen & falten", row: 2, align: left }
        - { at: 8.25, text: "teilen + formen", row: 1, align: left }
        - { at: 9.5, text: "schneiden, ab in den ofen", row: 0, align: right }
bakeTimeHint: false  # loaf hint does not fit tin/tray bakes, TODO(valentin): eigene werte
draft: true
published: false
---
