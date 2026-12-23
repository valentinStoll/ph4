---
code: ST-00
title: Starter
subtitle: "Ein Starter ist Mehl und Wasser, in dem wilde Hefen und Milchsäurebakterien leben. Die Hefen lassen das Brot aufgehen, die Bakterien machen es sauer."
flour: Weizenvollkorn
# Valentin round 5 (final wording).
feeding:
  ratio: "1:1:1"
  schedule: "am Tag vor dem Backen, sonst alle 5–7 Tage"
  storage: Kühlschrank
jarStages:
  - { label: gefüttert, time: "0 h", hint: "TODO(valentin)" }
  - {
      label: "verdoppelt, jetzt backen",
      time: "3–6 h",
      hint: "TODO(valentin)",
      note: "im winter eher 4–6 h",
    }
  - { label: fällt wieder zusammen, time: danach, hint: "TODO(valentin)" }
# Valentin round 5 (final wording, use exactly).
sections:
  - heading: Was 1:1:1 heißt
    body:
      - "1:1:1 sind Anteile von Starter, Mehl und Wasser. Zum Beispiel 50 g Starter, 50 g Mehl und 50 g Wasser. Ein höheres Verhältnis, z. B. 1:3:3, füttere ich ab und zu, wenn es sehr warm ist oder ich erst zu einem späteren Zeitpunkt backen will."
  - heading: Temperatur und Zeit
    body:
      - "Je wärmer, desto schneller erreicht der Starter seinen Peak. Bei Raumtemperatur erreicht mein Starter nach etwa 3–6 h sein Maximum. Du wirst aber merken, dass das im Sommer schneller geht als im Winter."
    # Valentin, 2026-12-23 (baker check 2, question 6): "2–4 h" instead of "2–3 h".
    note:
      text: "Wenn es mal schnell gehen soll: Starter in den Ofen und Licht an. Bei 26–28 °C erreicht der Starter oft schon nach 2–4 h seinen Peak."
  - heading: Welches Mehl
    body:
      - "Roggenvollkorn ist eigentlich das beste Futter für den Starter. Da ich aber nicht in allen Broten einen Roggenanteil haben will, nehme ich meistens Weizenvollkorn. Das passt für alle meine Rezepte."
    note:
      text: "Der Starter, der in deinem Teig landet, besteht ja zur Hälfte aus Mehl."
  - heading: Weizen auf Roggen umstellen
    body:
      - "Man kann den Starter auch ganz einfach umstellen. Ich füttere meinen Weizenstarter einfach ein paar Mal mit Roggenmehl. Dann ist der Weizenanteil irgendwann nur noch verschwindend gering, und ich habe einen reinen Roggenstarter."
# Merkhilfe (Valentin round 5): when to bake, feed ratio, peak after about.
# Times are Valentin's uniform values (round 5, block 17), used everywhere.
# Round 5, block 26: times only in the right column, none in "wann backen".
feedGuide:
  - { when: bald backen, ratio: "1:1:1", peak: "3–6 h" }
  - { when: nachmittags backen, ratio: "1:3:3", peak: "8–12 h" }
  - { when: nächster Morgen, ratio: "1:5:5", peak: "10–16 h" }
feedGuideNote: "im Sommer schneller, im Winter langsamer"
# Valentin round 4 (IMG_1190, photo look, square crop around the jar).
photo:
  src: /photos/starter-glas.jpg
  alt: "Aktiver Weizenvollkorn-Starter im Glas, von oben, mit Blasen an der Oberfläche."
  caption: "So sieht mein aktiver Starter vor dem Backen aus (hier als Weizenvollkorn-Starter)."
---
