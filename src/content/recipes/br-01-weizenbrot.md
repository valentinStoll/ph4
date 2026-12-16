---
code: BR-01
title: Weizenbrot
subtitle: "TODO(valentin): ein Satz"
order: 1
loaf: { lengthCm: 30, widthCm: 20, basket: "gärkorb oval 30 cm" }  # TODO(valentin): echte Maße
photos: { loaf: /photos/rund.jpg, crumb: /photos/krume.jpg }
variants:
  - id: standard
    label: Standard
    ingredients:
      - { amount: 350, unit: g, name: Weizenmehl T65 }
      - { amount: 225, unit: g, name: Weizenmehl T55 }
      - { amount: 365, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
# TODO(valentin): confirm the work-plan margin notes (salt note from the approved Final-Rezept mockup; Stockgare tape tip and doneness tip are drafts)
# TODO(valentin): confirm the core temperature 96–98 °C in the FAQ "Krume feucht" (draft, from the notes)
plans:
  - id: nacht
    label: Über Nacht
    duration: ca. 24 h
    steps:  # Platzhalter-Ablauf, Texte TODO(valentin)
      - { phase: Vorabend, text: "Starter aus dem Kühlschrank nehmen und füttern.", duration: "5 min" }
      - { phase: Morgens, text: "Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", duration: "3–4 h" }
      - { phase: Morgens, text: "Mehl und Wasser mischen (Autolyse).", duration: "45 min" }
      - { phase: Mittags, text: "Starter und Salz einarbeiten.", duration: "10 min", note: "salz kommt bei mir oft erst beim 1. falten rein. merkt keiner." }
      - { phase: Mittags, text: "Stockgare mit 3–4 Mal Dehnen und Falten, bis +50 % Volumen.", duration: "4–6 h", note: "klebeband ans gefäß: anfangsstand markieren, dann siehst du die +50 %." }
      - { phase: Nachmittags, text: "Vorformen, 20 min ruhen, straff formen, in den Gärkorb.", duration: "40 min" }
      - { phase: Abends, text: "Abgedeckt in den Kühlschrank.", duration: "10–14 h" }
      - { phase: Tag 2, text: "Topf 50 min bei 250 °C vorheizen, einschneiden, 20 min mit Deckel bei 250 °C, 20–25 min ohne Deckel bei 220 °C.", duration: "1,5 h", bake: true, note: "fertig? laib umdrehen und auf den boden klopfen: klingt hohl. farbe nur grob (nicht zu dunkel), sicher geht das thermometer, vor allem bei großen laiben." }
      - { phase: Tag 2, text: "Mindestens 2 h auskühlen lassen.", duration: "2 h" }
    schedule:
      start: { day: vorabend, clock: "21:00" }
      segments:
        - { from: 0, to: 9, kind: starter, label: starter, duration: über nacht }
        - { from: 9, to: 13, kind: starter, label: starter, duration: 3–4 h }
        - { from: 13, to: 14, kind: dough, label: autolyse, duration: 45 min }
        - { from: 14, to: 19, kind: dough, label: stockgare, duration: 4–6 h }
        - { from: 19, to: 20, kind: dough, label: formen, duration: 40 min }
        - { from: 20, to: 33.83, kind: fridge, label: kühlschrank, duration: 10–14 h }
        - { from: 33.83, to: 34.5, kind: oven, label: ofen, duration: 40–45 min }
        - { from: 34.5, to: 36.5, kind: cool, label: auskühlen, duration: 2 h }
      ticks: [0, 9, 13, 14, 15, 16, 17, 19, 20, 33, 33.83]
      notes:
        - { at: 0, text: "starter raus, füttern", row: 0, align: left }
        - { at: 9, text: "nochmal füttern", row: 1, align: left }
        - { at: 13, text: "mehl + wasser mischen", row: 2, align: left }
        - { at: 14, text: "starter + salz rein", row: 0, align: left }
        - { at: 15, text: "dehnen & falten", row: 1, align: left }
        - { at: 19, text: "formen", row: 2, align: left }
        - { at: 33, text: "ofen vorheizen", row: 1, align: left }
        - { at: 33.83, text: "einschneiden, ab in den ofen", row: 0, align: right }
  - id: tag
    label: An einem Tag
    duration: ca. 13 h
    steps:  # ENTWURF: Annahmen von Claude, nicht von Valentin getestet (siehe progress.md); gleicher Ablauf wie "Über Nacht", nur ohne Kühlschrank
      - { phase: Morgens, text: "Entwurf: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.", duration: "3–4 h" }
      - { phase: Morgens, text: "Entwurf: Mehl und Wasser mischen (Autolyse).", duration: "45 min" }
      - { phase: Mittags, text: "Entwurf: Starter und Salz einarbeiten.", duration: "10 min", note: "salz kommt bei mir oft erst beim 1. falten rein. merkt keiner." }
      - { phase: Mittags, text: "Entwurf: Stockgare bei Raumtemperatur mit 3–4 Mal Dehnen und Falten, bis +50 % Volumen.", duration: "4–6 h", note: "klebeband ans gefäß: anfangsstand markieren, dann siehst du die +50 %." }
      - { phase: Nachmittags, text: "Entwurf: Vorformen, 20 min ruhen, straff formen, in den Gärkorb.", duration: "40 min" }
      - { phase: Abends, text: "Entwurf: Stückgare im Gärkorb bei Raumtemperatur.", duration: "1–1,5 h" }
      - { phase: Abends, text: "Entwurf: Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare).", duration: "50 min" }
      - { phase: Abends, text: "Entwurf: Einschneiden, 20 min mit Deckel bei 250 °C, 20–25 min ohne Deckel bei 220 °C.", duration: "40–45 min", bake: true, note: "fertig? laib umdrehen und auf den boden klopfen: klingt hohl. farbe nur grob (nicht zu dunkel), sicher geht das thermometer, vor allem bei großen laiben." }
      - { phase: Abends, text: "Entwurf: Mindestens 2 h auskühlen lassen.", duration: "2 h" }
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
        - { at: 9.5, text: "formen", row: 1, align: left }
        - { at: 10.92, text: "ofen vorheizen", row: 2, align: left }
        - { at: 11.75, text: "einschneiden, ab in den ofen", row: 0, align: right }
faq:
  - { tag: ging schief, question: "Der Laib reißt seitlich auf statt nach oben.", answer: "Wahrscheinlich lag der Schnitt zu tief an der Flanke. Er gehört auf die Oberseite: 2–3 cm seitlich der Mitte, etwa 1 cm tief, im flachen Winkel von rund 30°, ohne abzusetzen." }
  - { tag: ging schief, question: "Die Krume ist feucht und klebrig.", answer: "Meist wurde es zu früh angeschnitten, oder der Deckel blieb zu lange drauf. 2–3 h auskühlen lassen, den Deckel früher abnehmen (z. B. nach 15 statt 20 Minuten) und auf 96–98 °C Kerntemperatur backen." }
  - { tag: abkürzung, question: "Der Teig lässt sich warm schlecht einschneiden.", answer: "Den Gärkorb vor dem Einschneiden 20–30 min in den Kühlschrank oder das Gefrierfach stellen." }
draft: true
published: true
---
