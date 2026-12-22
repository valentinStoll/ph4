---
# General questions (not tied to one recipe). Shown once on the home page
# ("Was ich gelernt habe", #gelernt), grouped by topic in the order of
# GENERAL_FAQ_TOPICS (src/lib/faqTopics.ts) and, within a topic, in the
# order a baker meets them; recipe pages link here.
# FAQ revision FQ1 (2026-12-22, docs/faq-ueberarbeitung.md): 1 merged, new
# order, one tag scheme. "Lieblingsbrot" and "Discard" are back (Valentin,
# 2026-12-22: "Die habe ich beide selbst formuliert, die sollen drinbleiben.").
# Each entry: topic, tag?, refs?, question, answer.
#   tag  = the kind of question, one of FAQ_TAGS (ging schief / abkürzung /
#          faustregel); every question outside "Erste Schritte" has one.
#   refs = codes of the pages the question belongs to (ST-00, MH-00, BR-xx),
#          only where it belongs to one page, not to every recipe.
# Valentin's own texts (round 4), kept word for word; draft until he confirms.
draft: true
entries:
  # Erste Schritte: before the first bake. No kind tag here (orientation questions).
  - topic: Erste Schritte
    question: "Ich will anfangen. Was sollte ich wissen?"
    answer: "Probier es einfach aus. Es ist wirklich gar nicht so schwer, und du hast schnell Erfolge. Bei mir hat tatsächlich schon das allererste Brot richtig gut geklappt. Die ganzen Feinheiten lernst du im Prozess, und du entwickelst langsam ein Verständnis dafür, worauf es wirklich ankommt."
  # TODO(valentin): draft (2026-12-22). The feeding sentence follows your rule
  # ("Wenn man den Starter aus dem Kühlschrank nimmt, füttert man direkt. Wenn man
  # dann am nächsten Tag backt, füttert man morgens ein paar Stunden vorher
  # nochmal."). Was: "Abends den Starter rausstellen, morgens füttern und am
  # Nachmittag einmal kurz den Teig machen." The "Entwurf: " marks the paragraph.
  - topic: Erste Schritte
    question: "Wie oft backe ich, und passt das in den Alltag?"
    answer: |-
      Ich backe in der Regel 1 bis 2 Mal die Woche, meistens direkt 2 Brote auf einmal. Das lässt sich eigentlich gut in den Alltag integrieren, gerade wenn man mal einen Nachmittag in der Woche von zu Hause aus lernen oder arbeiten kann.

      Entwurf: Abends den Starter rausstellen und direkt füttern, morgens nochmal füttern und am Nachmittag einmal kurz den Teig machen. Dann lerne ich meistens weiter und gehe alle 30 Minuten kurz in die Küche, um den Teig zu falten.

      Auf den ersten Blick wirkt das alles sehr aufwendig, aber die meiste Zeit wartest du einfach und lässt den Teig arbeiten.
  # Valentin's own wording, restored from before FQ1 (Valentin, 2026-12-22).
  - topic: Erste Schritte
    question: "Was ist dein Lieblingsbrot?"
    answer: "Momentan ist mein Lieblingsbrot das Saatenbrot. Aber ein klassisches, reines Weizenbrot ist auch immer richtig gut."
  # TODO(valentin): the section "Gärkorb" in this answer is a draft ("Entwurf: ");
  # FQ1 changed "weiter oben" to "weiter unten" (the basket question now stands below).
  - topic: Erste Schritte
    question: "Was brauche ich am Anfang?"
    answer: |-
      Ich kann gar nicht genau sagen, was man am Anfang wirklich braucht. Als ich angefangen habe, habe ich direkt ein Sauerteig-Starter-Kit mit Gärkorb, Starterglas, Messer und Topf bekommen. Mehr braucht man definitiv nicht.

      ### Gläser

      Was die Arbeit angenehmer macht, sind 2 bis 3 alte Gläser für den Starter, da tun es auch Joghurtgläser.

      ### Topf

      Als Topf habe ich mir damals einfach einen Gusseisentopf von Ikea geholt. Der kostet unter 50 € und macht seinen Job wirklich gut. Ich habe ehrlich gesagt keinen Unterschied zu einem Topf von Le Creuset gemerkt, außer dass der deutlich cooler aussieht, haha.

      ### Rühren und Kneten

      Den Danish Dough Whisk, also diesen Stab zum Umrühren, finde ich dagegen extrem unpraktisch und verwende ihn kaum. Ich rühre am Anfang lieber alles mit einem Löffel um und knete den Teig dann mit der Hand.

      Wenn du eine Küchenmaschine hast, ist das natürlich viel entspannter. Gerade beim Toast, den man eine Weile kneten sollte, erleichtert das den Ablauf enorm.

      ### Gärkorb

      Entwurf: Einen Gärkorb würde ich mir von Anfang an besorgen, weil er für die Gare wirklich wichtig ist. Im Notfall geht am Anfang aber auch eine Schüssel. Was du dabei beachten solltest, steht weiter unten bei der Frage zum zu kleinen Gärkorb.

      ### Für den Anfang

      Zusammengefasst tun es für den Anfang ein Gärkorb und ein Glas für den Starter. Einen Gusseisentopf kannst du dir besorgen, wenn du merkst, dass dir das Backen Spaß macht. Vorher reicht auch eine Schale Wasser im Ofen, so wie beim Ciabatta.
    # One drawing beside each section (Valentin, 2026-12-19); "Für den Anfang" has none.
    figures:
      Gläser: [starter-jar]
      Topf: [pot]
      Rühren und Kneten: [spoon, dough-whisk]
      Gärkorb: [basket-round]
  # TODO(valentin): question, answer and labels are a draft (Arbeitstitel), the
  # measures are yours. Remove `draft: true` once you have approved the texts.
  - topic: Erste Schritte
    draft: true
    question: "Welches Equipment benutze ich?"
    answer: "Das sind die Sachen, mit denen ich backe. Die Knetmaschine hilft und macht es entspannter, vor allem beim Toast, den man länger kneten muss."
    equipment:
      - { kind: basket-round, name: "Gärkorb rund", width: "ø 22 cm", height: "9,5 cm" }
      - { kind: basket-oval, name: "Gärkorb oval", width: "25 cm", height: "15 cm", detail: "8 cm hoch" }
      - { kind: pot, name: "Ikea VARDAGEN Topf", width: "ø 22 cm", height: "11 cm", detail: "gusseisen, 3 l" }
      - { kind: roaster, name: "Le Creuset ovaler Bräter", width: "29 cm", detail: "gusseisen, 4,7 l" }
      - { kind: loaf-tin, name: "Städter Brotbackform mit Deckel", width: "21,5 cm", height: "11 cm", detail: "edelstahl, 12\u00A0cm breit, 2,36\u00A0l" }
      - { kind: starter-jar, name: "Starterglas" }
      - { kind: blade, name: "Klinge" }
      - { kind: mixer, name: "Knetmaschine" }
  # Starter: from getting one to putting it back in the fridge.
  - topic: Starter
    tag: abkürzung
    refs: [ST-00]
    question: "Woher bekomme ich einen Starter?"
    answer: |-
      Ich habe meinen Starter bei der KEEK Bakkerij in Utrecht gekauft. Der Starter ist bereits über 10 Jahre alt. Das ist der einfachste und schnellste Weg, um an eine schon richtig aktive Sauerteigkultur zu kommen.

      Ehrlich gesagt habe ich keine andere Möglichkeit getestet. Ich habe einfach einmal einen gekauft und pflege ihn seitdem. Ich würde dir also empfehlen, bei deiner Bäckerei vor Ort oder bei Freunden nachzufragen.
  - topic: Starter
    tag: ging schief
    refs: [ST-00]
    question: "Da steht Flüssigkeit auf meinem Starter. Ist der kaputt?"
    answer: "Das ist ganz normal. Der Starter wurde einfach länger nicht gefüttert. Ich schütte die Flüssigkeit weg und füttere ihn wie gewohnt. Es kann ein paar Fütterungen dauern, bis er wieder bei alter Stärke ist."
  - topic: Starter
    tag: abkürzung
    refs: [ST-00]
    question: "Mein Starter ist zu früh fertig."
    answer: "Wenn du nicht die Möglichkeit hast, den Starter später zu füttern, kannst du ihn auch einfach in einem höheren Verhältnis wie 1:5:5 füttern. Dadurch hat er mehr Futter und braucht entsprechend länger, bis er an seinem Peak ankommt. Bei so einem Verhältnis würde ich je nach Temperatur grob von 10–16 h ausgehen. Im Sommer schneller, im Winter langsamer."
  # Valentin's own wording, restored from before FQ1 (Valentin, 2026-12-22). Discard
  # comes off at feeding, so it stands between feeding and putting back.
  # TODO(valentin): tag "faustregel" chosen by the build-in (every Starter question
  # needs one kind; before FQ1 it had none).
  - topic: Starter
    tag: faustregel
    refs: [ST-00]
    question: "Was ist Discard, und muss ich den wegwerfen?"
    answer: |-
      Discard ist der Teil, der jedes Mal beim Füttern des Starters übrig bleibt. Man muss ihn nicht wegschmeißen, man kann ihn auch sammeln und für andere Rezepte verwenden. Damit habe ich allerdings selbst noch keine Erfahrung gemacht.

      Schau einfach mal auf TikTok oder in Instagram-Reels. Das ist immer eine gute Inspirationsquelle für neue und ausgefallene Sauerteig-Rezepte.
  - topic: Starter
    tag: abkürzung
    refs: [ST-00]
    question: "Welcher Teil des Starters kommt zurück in den Kühlschrank?"
    answer: "Ich möchte immer einen möglichst aktiven und gesunden Starter behalten. Deshalb nehme ich direkt beim Teigmischen eine kleine Menge vom aktiven Starter und füttere sie nochmal im Verhältnis 1:1:1. Dann lasse ich sie noch 1 h bei Zimmertemperatur stehen, bevor sie in den Kühlschrank kommt. Dort lasse ich den Starter bis zu einer Woche, aber meistens brauche ich ihn eh schon vorher wieder."
  # Teig & Gare: mixing, bulk, basket; then what changes the bread.
  # From BR-05 (draft question; the answer is Valentin's text).
  - topic: Teig & Gare
    tag: abkürzung
    refs: [BR-05]
    question: "Geht es beim Toast auch ohne Kochstück?"
    answer: "Das Kochstück kannst du auch weglassen. Dann gibst du die 25 g Mehl und die 125 g Haferdrink einfach direkt mit in den Teig."
  - topic: Teig & Gare
    tag: faustregel
    question: "Woran erkenne ich, dass die Stockgare fertig ist?"
    answer: "Vor allem am Volumen. Bei hellem Teig sind es etwa 50 % mehr, bei Vollkorn oder Saaten eher 30 bis 40 %. Am einfachsten markierst du dir den Anfangsstand mit einem Klebeband am Gefäß. Außerdem ist der Teig dann schön gewölbt und hat am Rand und an der Oberfläche Blasen."
  - topic: Teig & Gare
    tag: abkürzung
    question: "Mein Gärkorb ist eigentlich zu klein."
    answer: |-
      Wenn der Gärkorb schon von Beginn an mehr als zu zwei Dritteln gefüllt ist, wäre ich vorsichtig. Der Teig geht im Kühlschrank nochmal ein bisschen auf, und übergelaufener Teig im Kühlschrank macht keinen Spaß.

      Du kannst dir aber auch einen Gärkorb aus einem Nudelsieb und einem gut bemehlten Küchentuch bauen. Das funktioniert genauso.

      Zur Not kannst du den Teig auch einfach über Nacht in eine Schüssel geben, so habe ich auch angefangen. Allerdings kommt dann keine Luft an den Teig, und er bleibt klebrig und lässt sich schlecht stürzen und einschneiden.
  - topic: Teig & Gare
    tag: ging schief
    question: "Der Teig klebt am Gärkorb fest."
    answer: |-
      Ich würde auf jeden Fall empfehlen, das Gärkörbchen richtig großzügig zu bemehlen, genauso wie den Topf. Hau lieber etwas zu viel Mehl drauf, es darf gerne überall eine richtige Schicht sein.

      Durch die Feuchtigkeit im Kühlschrank ist die Gefahr groß, dass der Teig am Gärkorb hängen bleibt. Und nichts ist ärgerlicher, als wenn ein perfektes Brot im letzten Schritt beim Stürzen in den Topf aufreißt.

      Hab keine Angst vor zu viel Mehl. Nach dem Backen kannst du es ganz einfach wieder abklopfen.
  - topic: Teig & Gare
    tag: faustregel
    question: "Mild oder sauer, woran liegt das?"
    answer: "Es kommt immer darauf an. Als grobe Regel kann man sich aber merken, dass ein Teig, der warm und kurz geht, eher mild wird. Geht er lange und kalt, zum Beispiel über Nacht im Kühlschrank, wird das Brot saurer und aromatischer."
  # TODO(valentin): "weiter oben" points to the flour block above the FAQ; the
  # flours themselves are on /mehl/ (MH-00) now.
  - topic: Teig & Gare
    tag: faustregel
    refs: [MH-00]
    question: "Wie wird das Brot fluffiger?"
    answer: "Da gibt es viele Einflussfaktoren. Den größten Effekt hat bei mir ein eiweißreicheres Mehl gebracht. Welche Mehle ich benutze, findest du weiter oben."
  # Backen & Aufbewahren: last proof in the tin, scoring, oven, cooling, keeping.
  # From BR-05 (draft question; the answer is Valentin's text).
  - topic: Backen & Aufbewahren
    tag: ging schief
    refs: [BR-05]
    question: "Der Toast geht in der Form nicht bis zum Deckel auf."
    answer: "Kein Problem, vorausgesetzt du hast der Gare lange genug Zeit gegeben. Falls der Teig immer noch nicht bis etwa 2 cm unter den Rand der Form geht, kannst du ihn trotzdem backen. Im Ofen geht er nochmal auf. Vielleicht bekommst du dann ein oben abgerundetes Brot statt eines perfekt eckigen, aber das macht keinen Unterschied."
  # Rewritten in the review round from Valentin's note on the first Vollkornbrot (draft).
  - topic: Backen & Aufbewahren
    tag: ging schief
    refs: [BR-02]
    question: "Der Schnitt saß zu weit an der Seite."
    answer: "Das ist mir bei meinem ersten Vollkornbrot passiert. Der Laib ist dadurch etwas breit gelaufen. Seitdem schneide ich oben auf dem Laib ein und forme ihn straffer."
  - topic: Backen & Aufbewahren
    tag: faustregel
    question: "Wie viel soll das Brot im Ofen noch aufgehen?"
    answer: "Je nach Brotsorte etwa 20 bis 50 %. Ein helles Weizenbrot geht eher mehr auf, Brote mit Vollkorn oder Saaten eher weniger. Das meiste passiert direkt in den ersten 15 bis 20 Minuten. Sobald du den Deckel abnimmst, siehst du also direkt, ob es geklappt hat."
  # TODO(valentin): FQ1 merged "Welcher Fehler ist mir am häufigsten passiert?" in here:
  # its last sentence ("Deshalb forme ich ihn erst vor …") closes the second paragraph,
  # its first two sentences said the same as that paragraph. Words unchanged.
  - topic: Backen & Aufbewahren
    tag: ging schief
    question: "Mein Brot geht im Ofen kaum auf."
    answer: |-
      Wenn man danach googelt oder TikTok oder eine KI fragt, heißt es immer gleich Übergare oder ein zu inaktiver Starter. Das kann natürlich sein, war bei mir aber in den seltensten Fällen das Problem.

      Bei mir lag es meistens daran, dass mein Teig nicht genug Spannung hatte und im Topf eher in die Breite ging, als schön nach oben aufzugehen. Deshalb forme ich ihn erst vor, lasse ihn kurz ruhen und forme ihn dann richtig straff.

      Außerdem sollte man gerade bei Broten mit viel Vollkorn oder Saaten nicht zu viel erwarten. Die gehen in der Regel nicht so weit auf wie ein reines Weizenbrot.
  # From the recipe margin note (round 5, block 18), written by Claude from Valentin's note: draft.
  # TODO(valentin): baker review, finding 29: core temperature as a number?
  - topic: Backen & Aufbewahren
    tag: faustregel
    question: "Woran erkenne ich, dass das Brot fertig ist?"
    answer: "Ich drehe den Laib um und klopfe auf den Boden. Klingt er hohl, ist das Brot fertig. Die Farbe ist nur ein grober Hinweis, zu dunkel sollte es nicht werden. Sicher geht es mit einem Thermometer, vor allem bei großen Laiben."
  - topic: Backen & Aufbewahren
    tag: ging schief
    question: "Die Krume ist feucht und klebrig, obwohl die Kruste perfekt aussieht."
    answer: "Das passiert mir, wenn ich es nicht mehr abwarten kann und das Brot zu früh anschneide. Das Auskühlen ist wirklich wichtig, dabei entweicht noch einiges an Feuchtigkeit aus dem Brot. Falls das nichts bringt, kannst du auch versuchen, den Deckel im Ofen ein paar Minuten früher abzunehmen. Denn solange der Deckel drauf ist, entweicht kaum Feuchtigkeit."
  - topic: Backen & Aufbewahren
    tag: abkürzung
    question: "Wie halte ich mein Brot länger frisch?"
    answer: "Wenn ich mein Brot nicht innerhalb der nächsten 2 bis 3 Tage aufbrauche, schneide ich es in Scheiben und friere sie ein. Dann einfach wieder auftauen, kurz in der Pfanne, im Toaster oder im Airfryer warm machen, und man hat wieder ein (fast) perfektes, frisches Brot. Ich muss allerdings sagen, dass es natürlich nicht 100 % das Gleiche ist wie ein frisch gebackenes Brot. Aber der Unterschied ist wirklich klein, und für den Alltag ist das einfach viel praktischer."
---
