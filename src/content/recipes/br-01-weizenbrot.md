---
code: BR-01
title: Weizenbrot
subtitle: "TODO(valentin): ein Satz"
order: 1
loaf: { lengthCm: 30, widthCm: 20, sizePlaceholder: true, basket: "gärkorb oval 30 cm" }  # TODO(valentin): echte Maße
# Photos: Valentin round 4 (IMG_1209, IMG_1226); rund.jpg stays in src/assets/photos.
photos: { loaf: /photos/weizenbrot.jpg, crumb: /photos/weizenbrot-krume.jpg }
# Round 5: incoming/rezepte-sauerteig.md + incoming/rezept-varianten.md are the
# source (Valentin lifted the "BR-01 protected" rule). Variant names are working
# titles (label), easy to rename here; flours = small line under the name.
variants:
  - id: malzig
    label: Malzig
    flours: T65 + T55
    tested: true
    ingredients:
      - { amount: 290, unit: g, name: Weizenmehl T65 }
      - { amount: 285, unit: g, name: Weizenmehl T55 }
      - { amount: 365, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
  - id: mild
    label: Mild
    taste: "Hellere, weniger malzige Kruste, milder im Geschmack."
    flours: 550 S-Fit
    tested: false
    note: "5 g mehr Wasser als die Basis, weil das 550 S-Fit etwas mehr Ballaststoffe hat. Sonst alles wie die Basis."
    ingredients:
      - { amount: 575, unit: g, name: Weizenmehl 550 S-Fit }
      - { amount: 370, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
  - id: herzhaft
    label: Herzhaft
    taste: "Kräftig gebräunte Kruste, deutlich aromatischer, fast wie ein helles Landbrot."
    flours: 550 S-Fit + 1050
    tested: false
    note: "375 g Wasser passt. Fühlt sich der Teig beim ersten Falten fest an, beim Salz 10 g Wasser dazugeben. Stockgare etwas kürzer, eher 4,5–5,5 h, weil das 1050 mehr Nährstoffe hat."
    ingredients:
      - { amount: 290, unit: g, name: Weizenmehl 550 S-Fit }
      - { amount: 285, unit: g, name: Weizenmehl Type 1050 }
      - { amount: 375, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
# TODO(valentin): confirm the work-plan margin notes (salt note from the approved Final-Rezept mockup; Stockgare tape tip and doneness tip are drafts)
plans:  # Grundablauf Laib from incoming/rezepte-sauerteig.md; preheat stays 50 min (round 4 rule), pdf lines: TODO(valentin): prüfen
  - id: nacht
    label: Über Nacht
    duration: ca. 24 h
    steps:
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", pdf: "starter raus, füttern", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–4 h" }
      - { phase: Mittags, text: "Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + wasser mischen (autolyse), noch ohne starter + salz", duration: "45 min" }
      - { phase: Mittags, text: "Starter einarbeiten und 30 min ruhen lassen.", pdf: "starter einarbeiten, 30 min ruhen", duration: "30 min" }
      - { phase: Mittags, text: "Salz einarbeiten und 30 min ruhen lassen.", pdf: "salz einarbeiten, 30 min ruhen", duration: "30 min", note: "salz kommt bei mir oft erst beim 1. falten rein. merkt keiner." }
      - { phase: Nachmittags, text: "Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +50 % Volumen, der Teig ist gewölbt und hat Blasen am Rand. Ab dem Starter gerechnet sind das etwa 5–6 h.", pdf: "stockgare, 3–4× falten alle 30 min, bis +50 % (5–6 h ab starter)", duration: "4–5 h", note: "klebeband ans gefäß: anfangsstand markieren, dann siehst du die +50 %." }
      - { phase: Abends, text: "Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen.", pdf: "vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb", duration: "40 min" }
      - { phase: Abends, text: "Abgedeckt in den Kühlschrank.", pdf: "abgedeckt in den kühlschrank", duration: "12–14 h" }
      - { phase: Tag 2, text: "Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 20–25 min ohne Deckel bei 220 °C.", pdf: "topf 50 min auf 250 °C · kalt stürzen, 1 cm einschneiden · 20 min mit deckel 250 °C · 20–25 min ohne deckel 220 °C", duration: "1,5 h", bake: true, note: "fertig? laib umdrehen und auf den boden klopfen: klingt hohl. farbe nur grob (nicht zu dunkel), sicher geht das thermometer, vor allem bei großen laiben." }
      - { phase: Tag 2, text: "Mindestens 2 h auf dem Gitter auskühlen lassen.", pdf: "mind. 2 h auf dem gitter auskühlen", duration: "2 h" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 12.5, kind: starter, label: starter, duration: "über nacht" }
        - { from: 12.5, to: 16, kind: starter, label: starter, duration: "3–4 h" }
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
    duration: ca. 12 h
    steps:
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", pdf: "starter füttern, etwas mehr ansetzen, bis verdoppelt", duration: "3–4 h" }
      - { phase: Mittags, text: "Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.", pdf: "mehl + wasser mischen (autolyse), noch ohne starter + salz", duration: "45 min" }
      - { phase: Mittags, text: "Starter einarbeiten und 30 min ruhen lassen.", pdf: "starter einarbeiten, 30 min ruhen", duration: "30 min" }
      - { phase: Mittags, text: "Salz einarbeiten und 30 min ruhen lassen.", pdf: "salz einarbeiten, 30 min ruhen", duration: "30 min", note: "salz kommt bei mir oft erst beim 1. falten rein. merkt keiner." }
      - { phase: Nachmittags, text: "Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +50 % Volumen, der Teig ist gewölbt und hat Blasen am Rand. Ab dem Starter gerechnet sind das etwa 5–6 h.", pdf: "stockgare, 3–4× falten alle 30 min, bis +50 % (5–6 h ab starter)", duration: "4–5 h", note: "klebeband ans gefäß: anfangsstand markieren, dann siehst du die +50 %." }
      - { phase: Abends, text: "Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen.", pdf: "vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb", duration: "40 min" }
      - { phase: Abends, text: "Stückgare im Gärkorb, bis eine Delle bei der Fingerprobe langsam zurückfedert.", pdf: "stückgare im gärkorb, bis die delle langsam zurückfedert", duration: "1–1,5 h", note: "die letzten 20–30 min stelle ich den gärkorb in den kühlschrank. dann lässt er sich leichter einschneiden." }
      - { phase: Abends, text: "Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare).", pdf: "topf 50 min auf 250 °C vorheizen (während der stückgare)", duration: "50 min" }
      - { phase: Abends, text: "Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 20–25 min ohne Deckel bei 220 °C.", pdf: "stürzen, 1 cm einschneiden · 20 min mit deckel 250 °C · 20–25 min ohne deckel 220 °C", duration: "40–45 min", bake: true, note: "fertig? laib umdrehen und auf den boden klopfen: klingt hohl. farbe nur grob (nicht zu dunkel), sicher geht das thermometer, vor allem bei großen laiben." }
      - { phase: Abends, text: "Mindestens 2 h auf dem Gitter auskühlen lassen.", pdf: "mind. 2 h auf dem gitter auskühlen", duration: "2 h" }
    schedule:
      start: { day: tag 1, clock: "09:30" }
      segments:
        - { from: 0, to: 3.5, kind: starter, label: starter, duration: "3–4 h" }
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
faq:
  - { tag: ging schief, question: "Der Laib reißt seitlich auf statt nach oben.", answer: "Wahrscheinlich lag der Schnitt zu tief an der Flanke. Er gehört auf die Oberseite: 2–3 cm seitlich der Mitte, etwa 1 cm tief, im flachen Winkel von rund 30°, ohne abzusetzen." }
  - { tag: abkürzung, question: "Der Teig lässt sich warm schlecht einschneiden.", answer: "Den Gärkorb vor dem Einschneiden 20–30 min in den Kühlschrank oder das Gefrierfach stellen." }
draft: true
published: true
---
