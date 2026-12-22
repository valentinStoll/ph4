/**
 * Pages a general question may point to (`refs` in src/content/faq/general.md,
 * FAQ design FQ2): code, name and address of the starter page, the flour page
 * and every visible recipe, as the menu lists them.
 */
import { FLOUR_PAGE } from '../content/site';
import {
  getGeneralFaq,
  getLessonTopics,
  getStarter,
  getVisibleRecipes,
  type GeneralFaqEntry,
} from './recipes';
import { withBase } from './url';

export interface FaqRefPage {
  code: string;
  title: string;
  href: string;
}

/** Code → page. A recipe that is not published has no page and is left out. */
export async function getFaqRefPages(): Promise<Map<string, FaqRefPage>> {
  const starter = (await getStarter()).data;
  const recipes = await getVisibleRecipes();
  const pages: FaqRefPage[] = [
    { code: starter.code, title: starter.title, href: withBase('/starter/') },
    { code: FLOUR_PAGE.code, title: FLOUR_PAGE.title, href: withBase('/mehl/') },
    ...recipes.map(({ id, data }) => ({
      code: data.code,
      title: data.title,
      href: withBase(`/rezepte/${id}/`),
    })),
  ];
  return new Map(pages.map((page) => [page.code, page]));
}

/** The pages of one question, in the order of its refs; unknown pages dropped. */
export function refPagesOf(entry: GeneralFaqEntry, pages: Map<string, FaqRefPage>): FaqRefPage[] {
  return (entry.refs ?? []).flatMap((code) => pages.get(code) ?? []);
}

/** The general questions that belong to the page with this code, in list order. */
export async function getPageQuestions(code: string): Promise<GeneralFaqEntry[]> {
  return (await getGeneralFaq()).filter((entry) => entry.refs?.includes(code));
}

/**
 * Running number of every question in the full list on the home page, by
 * question ("01", "02", …; FAQ design "Register", Valentin 2026-12-22). The
 * same number stands at the question wherever it is shown, so the starter
 * page and the home page agree.
 */
export async function getFaqNumbers(): Promise<Map<string, string>> {
  const ordered = getLessonTopics(await getGeneralFaq()).flatMap(({ entries }) => entries);
  return new Map(
    ordered.map((entry, index) => [entry.question, String(index + 1).padStart(2, '0')]),
  );
}
