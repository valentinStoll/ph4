---
code: BR-02
title: Vollkornbrot
subtitle: "TODO(valentin): ein Satz"
order: 2
loaf: { lengthCm: 28, widthCm: 19, basket: "gärkorb rund ø 22 cm oder oval 25 × 15 cm" }  # TODO(valentin): echte Maße
photos: { loaf: /photos/rund.jpg, crumb: /photos/krume.jpg }
variants:
  - id: weizenvollkorn
    label: Weizenvollkorn 50 %
    ingredients:  # TODO(valentin): echte Mengen; Struktur wie BR-01, ca. 72 % Hydration
      - { amount: 290, unit: g, name: Weizenmehl T65 }
      - { amount: 290, unit: g, name: Weizenvollkornmehl }
      - { amount: 415, unit: g, name: Wasser }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 11, unit: g, name: Salz }
plans:
  - id: nacht
    label: Über Nacht
    duration: ca. 24 h
    steps: [{ phase: Mittags, text: "TODO(valentin) – Ablauf wie BR-01, Stockgare bis +30–40 %", duration: "" }]
    schedule: { start: { day: vorabend, clock: "21:00" }, segments: [], ticks: [], notes: [] }
faq: [{ tag: ging schief, question: "TODO(valentin)", answer: "TODO(valentin)" }]
pdf: { lines: [{ part: mittags, text: "TODO(valentin)" }], tip: "TODO(valentin)" }
---
