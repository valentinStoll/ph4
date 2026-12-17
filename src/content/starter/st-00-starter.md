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
      time: "3–4 h",
      hint: "TODO(valentin)",
      note: "im winter eher 4–6 h",
    }
  - { label: fällt wieder zusammen, time: danach, hint: "TODO(valentin)" }
# Home starter box text (the starter page no longer shows it, Valentin round 5).
# ENTWURF, TODO(valentin): rewrite in your own words
intro: "Entwurf: Mein Starter ist ein Weizenvollkorn-Starter. Ich füttere ihn einmal am Tag und backe, wenn er verdoppelt ist."
# Valentin round 5 (final wording, use exactly).
sections:
  - heading: Was 1:1:1 heißt
    body:
      - "1:1:1 sind Anteile von Starter, Mehl und Wasser. Zum Beispiel 50 g Starter, 50 g Mehl und 50 g Wasser. Ein höheres Verhältnis, z. B. 1:3:3, füttere ich ab und zu, wenn es sehr warm ist oder ich erst zu einem späteren Zeitpunkt backen will."
  - heading: Temperatur und Zeit
    body:
      - "Je wärmer, desto schneller erreicht der Starter seinen Peak. Bei Zimmertemperatur erreicht mein Starter nach etwa 3–4 h sein Maximum. Du wirst aber merken, dass das im Sommer schneller geht als im Winter."
    note:
      text: "Wenn es mal schnell gehen soll: Starter in den Ofen und Licht an. Bei 26–28 °C erreicht der Starter oft schon nach 2–3 h seinen Peak."
  - heading: Welches Mehl
    body:
      - "Roggenvollkorn ist eigentlich das beste Futter für den Starter. Da ich aber nicht in allen Broten einen Roggenanteil haben will, nehme ich meistens Weizenvollkorn. Das passt für alle meine Rezepte."
    note:
      text: "Der Starter, der in deinem Teig landet, besteht ja zur Hälfte aus Mehl."
      target: Roggenanteil
  - heading: Weizen auf Roggen umstellen
    body:
      - "Man kann den Starter auch ganz einfach umstellen. Ich füttere meinen Weizenstarter einfach ein paar Mal mit Roggenmehl. Dann ist der Weizenanteil irgendwann nur noch verschwindend gering, und ich habe einen reinen Roggenstarter."
# Merkhilfe (Valentin round 5): when to bake, feed ratio, peak after about.
# 1:3:3 is not in incoming/rezepte-sauerteig.md (it has 1:2:2 → 5–6 h and
# 1:5:5 → 10–12 h); 6–8 h is interpolated from that logic, TODO(valentin): bestätigen.
feedGuide:
  - { when: "in 3–4 h backen", ratio: "1:1:1", peak: "3–4 h" }
  - { when: nachmittags backen, ratio: "1:3:3", peak: "6–8 h", unconfirmed: true }
  - { when: nächster Morgen, ratio: "1:5:5 (abends)", peak: "10–12 h" }
# TODO(valentin): confirm wording (from mockup)
jarNote: "die = striche sind mein gummiband."
# Valentin round 4 (IMG_1190, photo look, square crop around the jar).
photo:
  src: /photos/starter-glas.jpg
  alt: "Aktiver Weizenvollkorn-Starter im Glas, von oben, mit Blasen an der Oberfläche."
  caption: "so sieht mein aktiver starter aus (hier mit weizenvollkorn)"
---
