---
code: BR-01
title: Weizenbrot
subtitle: "Krachende Kruste, offene Krume und gerade so viel Säure, dass man es merkt."
order: 1
loaf: { lengthCm: 25, widthCm: 20, heightCm: 10, sizeApprox: true, basket: "gärkorb rund ø 22 cm" }  # Valentin, 2026-12-19: ca. 25 × 20 cm, Höhe ca. 10 cm
# Photos: Valentin round 4 (IMG_1209, IMG_1226); rund.jpg stays in src/assets/photos.
photos: { loaf: /photos/weizenbrot.jpg, crumb: /photos/weizenbrot-krume-mittig.jpg }
# Round 5: incoming/rezepte-sauerteig.md + incoming/rezept-varianten.md are the
# source (Valentin lifted the "BR-01 protected" rule). Variant names are working
# titles (label), easy to rename here; flours = small line under the name.
# Round 7 answers: Landbrot is preselected while the other variants have no
# photos; set back to the first variant (remove this line) once they do.
defaultVariant: herzhaft
variants:
  - id: malzig
    label: Pain de Campagne
    note: "Das T65 hat Malz und bräunt dadurch schön kräftig."
    flours: T65 + T55
    taste: "Krachende Kruste, offene Krume und eine feine Säure."
    ingredients:
      - { amount: 290, unit: g, name: Weizenmehl T65 }
      - { amount: 285, unit: g, name: Weizenmehl T55 }
      - { amount: 365, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
  - id: mild
    label: Weißbrot
    # Valentin, 2026-12-20: new photos of this variant; the loaf cut to 4:3 like
    # Landbrot's (bread whole), so the page does not jump on a variant switch.
    photo: /photos/weissbrot-4zu3.jpg
    crumbPhoto: /photos/weissbrot-krume.jpg
    taste: "Hellere Kruste und ein milder, runder Geschmack."
    flours: 550 S-Fit
    note: "Das 550 S-Fit nimmt etwas mehr Wasser auf, deshalb kommt hier ein bisschen mehr rein."
    ingredients:
      - { amount: 575, unit: g, name: Weizenmehl 550 S-Fit }
      - { amount: 370, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
  - id: herzhaft
    label: Landbrot
    # Round 7, block 47: the current BR-01 photos show this variant.
    photo: /photos/weizenbrot.jpg
    crumbPhoto: /photos/weizenbrot-krume-mittig.jpg
    taste: "Kräftig gebräunte Kruste, cremefarbene Krume und deutlich mehr Aroma."
    flours: 550 S-Fit + 1050
    note: "Das 1050 bindet mehr Wasser, deshalb kommt hier etwas mehr rein. Dafür bekommt das Brot eine kräftige Kruste und deutlich mehr Aroma."
    ingredients:
      - { amount: 290, unit: g, name: Weizenmehl 550 S-Fit }
      - { amount: 285, unit: g, name: Weizenmehl Type 1050 }
      - { amount: 375, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
# TODO(valentin): confirm the work-plan margin notes (salt note from the approved Final-Rezept mockup; Stockgare tape tip and doneness tip are drafts)
# Round 6, block 33: Valentin recommends this plan (it is also the default).
recommendedPlan: nacht
# 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words).
# TODO(valentin): draft, the Vernähen sentence and its pdf word in the shaping step.
plans:  # Grundablauf Laib from incoming/rezepte-sauerteig.md; preheat stays 50 min (round 4 rule), pdf lines: TODO(valentin): prüfen
  - id: nacht
    label: Über Nacht
    choiceNote: "für mehr aroma und bessere verträglichkeit"
    duration: ca. 24 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h" }
      - { phase: Mittags, text: "Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + wasser mischen (autolyse), noch ohne starter + salz", duration: "45 min", note: "autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein." }
      - { phase: Mittags, text: "Starter einarbeiten und 30 min ruhen lassen.", pdf: "starter einarbeiten, 30 min ruhen", duration: "30 min" }
      - { phase: Mittags, text: "Salz einarbeiten und 30 min ruhen lassen.", pdf: "salz einarbeiten, 30 min ruhen", duration: "30 min", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Nachmittags, text: "Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +50 % Volumen, der Teig ist gewölbt und hat Blasen am Rand. Ab dem Starter gerechnet sind das etwa 5–6 h.", pdf: "stockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), bis +50 % (5–6 h ab starter)", duration: "4–5 h", note: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist." }
      - { phase: Abends, text: "Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann die Naht vernähen, also kleine Teiglaschen im Wechsel von links und von rechts über die Naht ziehen, vom hinteren bis zum vorderen Ende.", pdf: "vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb, vernähen", duration: "40 min", note: "gärkorb großzügig bemehlen" }
      - { phase: Abends, text: "Abgedeckt in den Kühlschrank.", pdf: "abgedeckt in den kühlschrank", duration: "12–14 h" }
      - { phase: Tag 2, text: "Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 20–25 min ohne Deckel bei 220 °C.", pdf: "topf 50 min auf 250 °C vorheizen · kalt stürzen, bemehlen, 1 cm einschneiden · 20 min mit deckel 250 °C · 20–25 min ohne deckel 220 °C", duration: "1,5 h", bake: true }
      - { phase: Tag 2, text: "Mindestens 2 h auf dem Gitter auskühlen lassen.", pdf: "mind. 2 h auf dem gitter auskühlen", duration: "2 h" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 12.5, kind: starter, label: starter, duration: "über nacht" }
        - { from: 12.5, to: 16, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 16, to: 16.75, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 16.75, to: 22, kind: dough, label: stockgare, duration: "5–6 h" }
        - { from: 22, to: 22.67, kind: dough, label: formen, duration: "40 min" }
        - { from: 22.67, to: 35.67, kind: fridge, label: kühlschrank, duration: "12–14 h" }
        - { from: 35.67, to: 36.42, kind: oven, label: ofen, duration: "40–45 min" }
        - { from: 36.42, to: 38.42, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 12.5, 16, 16.75, 17.25, 17.75, 18.25, 18.75, 19.25, 22, 22.67, 34.83, 35.67]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 12.5, text: "nochmal füttern", row: 1, align: left }
        - { at: 16, text: "mehl + wasser mischen", row: 2, align: left }
        - { at: 16.75, text: "starter + salz rein", row: 0, align: left }
        - { at: 17.75, text: "dehnen & falten", row: 1, align: left }
        - { at: 22, text: "formen", row: 2, align: left }
        - { at: 34.83, text: "ofen vorheizen", row: 1, align: left }
        - { at: 35.67, text: "einschneiden, ab in den ofen", row: 0, align: right }
  - id: tag
    label: An einem Tag
    choiceNote: "wenn's mal schnell gehen muss"
    duration: ca. 12 h
    steps:
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–6 h" }
      - { phase: Mittags, text: "Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + wasser mischen (autolyse), noch ohne starter + salz", duration: "45 min", note: "autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein." }
      - { phase: Mittags, text: "Starter einarbeiten und 30 min ruhen lassen.", pdf: "starter einarbeiten, 30 min ruhen", duration: "30 min" }
      - { phase: Mittags, text: "Salz einarbeiten und 30 min ruhen lassen.", pdf: "salz einarbeiten, 30 min ruhen", duration: "30 min", note: "das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon." }
      - { phase: Nachmittags, text: "Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +50 % Volumen, der Teig ist gewölbt und hat Blasen am Rand. Ab dem Starter gerechnet sind das etwa 5–6 h.", pdf: "stockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), bis +50 % (5–6 h ab starter)", duration: "4–5 h", note: "meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist." }
      - { phase: Abends, text: "Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann die Naht vernähen, also kleine Teiglaschen im Wechsel von links und von rechts über die Naht ziehen, vom hinteren bis zum vorderen Ende.", pdf: "vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb, vernähen", duration: "40 min", note: "gärkorb großzügig bemehlen" }
      - { phase: Abends, text: "Stückgare im Gärkorb, bis eine Delle bei der Fingerprobe langsam zurückfedert.", pdf: "stückgare im gärkorb, bis die delle langsam zurückfedert", duration: "1–1,5 h" }
      - { phase: Abends, text: "Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare).", pdf: "topf 50 min auf 250 °C vorheizen (während der stückgare)", duration: "50 min" }
      - { phase: Abends, text: "Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 20–25 min ohne Deckel bei 220 °C.", pdf: "stürzen, bemehlen, 1 cm einschneiden · 20 min mit deckel 250 °C · 20–25 min ohne deckel 220 °C", duration: "40–45 min", bake: true }
      - { phase: Abends, text: "Mindestens 2 h auf dem Gitter auskühlen lassen.", pdf: "mind. 2 h auf dem gitter auskühlen", duration: "2 h" }
    schedule:
      start: { day: tag 1, clock: "09:30" }
      segments:
        - { from: 0, to: 3.5, kind: starter, label: starter, duration: "3–6 h" }
        - { from: 3.5, to: 4.25, kind: dough, label: autolyse, duration: "45 min" }
        - { from: 4.25, to: 9.5, kind: dough, label: stockgare, duration: "5–6 h" }
        - { from: 9.5, to: 10.17, kind: dough, label: formen, duration: "40 min" }
        - { from: 10.17, to: 11.17, kind: dough, label: stückgare, duration: "1–1,5 h" }
        - { from: 11.17, to: 11.92, kind: oven, label: ofen, duration: "40–45 min" }
        - { from: 11.92, to: 13.92, kind: cool, label: auskühlen, duration: "2 h" }
      ticks: [0, 3.5, 4.25, 4.75, 5.25, 5.75, 6.25, 6.75, 9.5, 10.33, 11.17]
      notes:
        - { at: 0, text: "starter füttern", row: 0, align: left }
        - { at: 3.5, text: "mehl + wasser mischen", row: 1, align: left }
        - { at: 4.25, text: "starter + salz rein", row: 0, align: left }
        - { at: 5.25, text: "dehnen & falten", row: 2, align: left }
        - { at: 9.5, text: "formen", row: 1, align: left }
        - { at: 10.33, text: "ofen vorheizen", row: 2, align: left }
        - { at: 11.17, text: "einschneiden, ab in den ofen", row: 0, align: right }
published: true
---
