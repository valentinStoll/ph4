---
code: BR-05
title: Sauerteig-Toast
subtitle: "TODO(valentin): ein Satz"
order: 5
loaf: { lengthCm: 25, widthCm: 11, basket: "kastenform mit deckel" }  # TODO(valentin): echte Maße
photos: { loaf: /photos/toast.jpg, crumb: /photos/toastscheibe.jpg }
variants:
  - id: standard
    label: Standard
    ingredients:
      - { amount: 440, unit: g, name: Weizenmehl T55 }
      - { amount: 120, unit: g, name: Starter }
      - { amount: 250, unit: g, name: Haferdrink }
      - { amount: 50, unit: g, name: Butter }
      - { amount: 15, unit: g, name: Zucker }
      - { amount: 9, unit: g, name: Salz }
  - id: dinkelvollkorn
    label: Dinkelvollkorn
    ingredients: [{ amount: 0, unit: g, name: "TODO(valentin)" }]
plans:
  - id: tag
    label: An einem Tag
    duration: ca. 12 h
    steps: [{ phase: Morgens, text: "TODO(valentin) – kneten bis Fenstertest, Butter am Ende, 3 gleiche Stücke, Deckel bei 1,5–2 cm unter Rand", duration: "" }]
    schedule: { start: { day: tag 1, clock: "07:00" }, segments: [], ticks: [], notes: [] }
faq: [{ tag: abkürzung, question: "TODO(valentin)", answer: "TODO(valentin)" }]
pdf: { lines: [{ part: morgens, text: "TODO(valentin)" }], tip: "TODO(valentin)" }
---
