/**
 * The questions of the four FAQ drafts (/aesthetik/nacht/faq/): the general
 * questions of the home page, grouped by topic, each with its running number,
 * its pages and a short key for ids.
 */
import { getFaqRefPages, refPagesOf, type FaqRefPage } from '../../../lib/faqRefs';
import {
  getGeneralFaq,
  getLessonTopics,
  type GeneralFaqEntry,
  type GeneralFaqTopic,
} from '../../../lib/recipes';

/**
 * Valentin, 2026-12-23: "Frage 18 … raus", "Frage 05 … raus". Another agent
 * takes them out of the content in the same round; the drafts leave them out
 * themselves, so they do not depend on the order of the commits.
 */
const REMOVED_QUESTIONS = [
  'Welches Equipment benutze ich?',
  'Der Schnitt saß zu weit an der Seite.',
];

/**
 * The square of a kind, as in the register of the home page (N4-06). By
 * name, old and new (Valentin, 2026-12-23: "ging schief" becomes "fail",
 * "abkürzung" becomes "tipp", "grundlagen" is new), so the drafts build
 * before and after the rename. A kind without a square of its own gets none.
 */
const KIND_MARKS: Record<string, string> = {
  'ging schief': 'failed',
  fail: 'failed',
  abkürzung: 'shortcut',
  tipp: 'shortcut',
  faustregel: 'rule',
};

/** Class of the square of a kind. */
export const kindMark = (tag: string | undefined) =>
  `fq-mark--${(tag && KIND_MARKS[tag]) || 'plain'}`;

export interface DraftQuestion {
  /** Running number in the full list, "01" … */
  number: string;
  entry: GeneralFaqEntry;
  topic: GeneralFaqTopic;
  refPages: FaqRefPage[];
}

export interface DraftTopic {
  /** "01" … "04" */
  number: string;
  topic: GeneralFaqTopic;
  questions: DraftQuestion[];
}

export async function getDraftTopics(): Promise<DraftTopic[]> {
  const pages = await getFaqRefPages();
  const kept = (await getGeneralFaq()).filter(
    (entry) => !REMOVED_QUESTIONS.includes(entry.question),
  );
  let running = 0;
  return getLessonTopics(kept).map(({ topic, entries }, index) => ({
    number: String(index + 1).padStart(2, '0'),
    topic,
    questions: entries.map((entry) => ({
      number: String(++running).padStart(2, '0'),
      entry,
      topic,
      refPages: refPagesOf(entry, pages),
    })),
  }));
}

export const questionCount = (topics: DraftTopic[]) =>
  topics.reduce((sum, { questions }) => sum + questions.length, 0);
