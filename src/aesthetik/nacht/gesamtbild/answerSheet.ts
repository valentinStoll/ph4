/**
 * The question sheet of test page /aesthetik/nacht/gesamtbild/: Valentin
 * ticks his answers, one button copies them all as plain text. The answers
 * stay in this browser (localStorage), so a reload does not lose them;
 * nothing is sent anywhere.
 */

const STORE_KEY = 'ph4-nacht-fragen-bogen';

type Answers = Record<string, string>;

function readStore(): Answers {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) ?? '{}') as Answers;
  } catch {
    return {};
  }
}

function writeStore(answers: Answers) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(answers));
  } catch {
    /* private mode: the sheet works without the store */
  }
}

export function startAnswerSheet(sheet: HTMLFormElement): () => void {
  const output = sheet.querySelector<HTMLTextAreaElement>('[data-gb-output]');
  const count = sheet.querySelector<HTMLElement>('[data-gb-count]');
  const status = sheet.querySelector<HTMLElement>('[data-gb-status]');
  if (!output || !count || !status) return () => {};
  const controller = new AbortController();
  const { signal } = controller;
  const questions = [...sheet.querySelectorAll<HTMLElement>('[data-gb-question]')];

  const choiceOf = (question: HTMLElement) =>
    question.querySelector<HTMLInputElement>('input[type="radio"]:checked')?.value ?? '';
  const fieldOf = (question: HTMLElement) =>
    question.querySelector<HTMLInputElement>('[data-gb-field]')?.value.trim() ?? '';

  /** "2025-03-01" → "01.03.2025"; other words stay as typed. */
  const readable = (value: string) => {
    const date = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    return date ? `${date[3]}.${date[2]}.${date[1]}` : value;
  };

  /** The whole sheet as plain text, one line per answered question. */
  const asText = (): { text: string; answered: number } => {
    const lines: string[] = [`pH4 Nachtrunde, Antworten von Valentin (${sheet.dataset.date})`];
    const open: string[] = [];
    let answered = 0;
    let group = '';
    for (const question of questions) {
      const {
        gbQuestion: key = '',
        gbGroup = '',
        gbRef = '',
        gbText = '',
        gbPick = '',
      } = question.dataset;
      const choice = choiceOf(question);
      const field = fieldOf(question);
      if (!choice && !field) {
        open.push(key);
        continue;
      }
      answered += 1;
      if (gbGroup !== group) {
        group = gbGroup;
        lines.push('', group);
      }
      const answer = [choice, readable(field)].filter(Boolean).join(', ');
      const differs = choice && gbPick && choice !== gbPick ? ` (Empfehlung war: ${gbPick})` : '';
      lines.push(`${key} | ${gbRef} | ${gbText} | ${answer}${differs}`);
    }
    if (open.length > 0) lines.push('', `Offen gelassen: ${open.join(', ')}`);
    return { text: lines.join('\n'), answered };
  };

  const render = () => {
    const { text, answered } = asText();
    output.value = text;
    count.textContent = `${answered} von ${questions.length} beantwortet`;
    for (const question of questions) {
      question.toggleAttribute(
        'data-gb-answered',
        Boolean(choiceOf(question) || fieldOf(question)),
      );
    }
  };

  const save = () => {
    const answers: Answers = {};
    for (const question of questions) {
      const key = question.dataset.gbQuestion ?? '';
      const choice = choiceOf(question);
      const field = fieldOf(question);
      if (choice) answers[key] = choice;
      if (field) answers[`${key}:field`] = field;
    }
    writeStore(answers);
  };

  const restore = () => {
    const answers = readStore();
    for (const question of questions) {
      const key = question.dataset.gbQuestion ?? '';
      for (const radio of question.querySelectorAll<HTMLInputElement>('input[type="radio"]')) {
        radio.checked = radio.value === answers[key];
      }
      const field = question.querySelector<HTMLInputElement>('[data-gb-field]');
      if (field) field.value = answers[`${key}:field`] ?? '';
    }
  };

  const say = (message: string) => {
    status.textContent = message;
  };

  sheet.addEventListener(
    'input',
    () => {
      save();
      render();
      say('');
    },
    { signal },
  );
  sheet.addEventListener('submit', (event) => event.preventDefault(), { signal });

  sheet.addEventListener(
    'click',
    (event) => {
      const button = (event.target as HTMLElement).closest<HTMLElement>('[data-gb-do]');
      if (!button) return;
      const action = button.dataset.gbDo;
      if (action === 'picks' || action === 'clear') {
        for (const question of questions) {
          // "Empfehlungen ankreuzen" keeps what is already answered.
          if (action === 'picks' && choiceOf(question)) continue;
          for (const radio of question.querySelectorAll<HTMLInputElement>('input[type="radio"]')) {
            radio.checked = action === 'picks' && radio.value === question.dataset.gbPick;
          }
          const field = question.querySelector<HTMLInputElement>('[data-gb-field]');
          if (field && action === 'clear') field.value = '';
        }
        save();
        render();
        say(
          action === 'picks' ? 'Empfehlungen angekreuzt, wo noch nichts stand.' : 'Bogen geleert.',
        );
      }
      if (action === 'copy') {
        const { text, answered } = asText();
        const copied = () =>
          say(`Kopiert: ${answered} Antworten. Jetzt beim Orchestrator einfügen.`);
        const byHand = () => {
          output.focus();
          output.select();
          say('Kopieren ging nicht von allein. Der Text ist markiert: jetzt Cmd + C drücken.');
        };
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(copied, byHand);
        else byHand();
      }
    },
    { signal },
  );

  restore();
  render();
  return () => controller.abort();
}
