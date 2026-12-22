/**
 * FAQ answers with structure (Valentin round 4, QA Q26): an answer is plain
 * text where a blank line starts a new paragraph and a line starting with
 * "### " is a small subheading. Single line breaks inside a paragraph are
 * spaces. scripts/export-texts.mjs applies the same rule.
 * A paragraph that starts with "Entwurf: " is a draft Valentin has not
 * approved yet: the marker is taken off and the block says so (`draft`).
 */
import { stripDraftMarker } from './draftText';

export interface AnswerBlock {
  kind: 'paragraph' | 'subheading';
  text: string;
  draft?: boolean;
}

/** A subheading with its paragraphs; the first section of an answer may have none. */
export interface AnswerSection {
  heading?: string;
  paragraphs: AnswerBlock[];
}

export function answerBlocks(answer: string): AnswerBlock[] {
  const blocks: AnswerBlock[] = [];
  let paragraph: string[] = [];
  const flush = () => {
    if (paragraph.length > 0) {
      const raw = paragraph.join(' ');
      const text = stripDraftMarker(raw);
      blocks.push(
        text === raw ? { kind: 'paragraph', text } : { kind: 'paragraph', text, draft: true },
      );
    }
    paragraph = [];
  };
  for (const rawLine of answer.split('\n')) {
    const line = rawLine.trim();
    if (line === '') {
      flush();
    } else if (line.startsWith('### ')) {
      flush();
      blocks.push({ kind: 'subheading', text: line.slice(4).trim() });
    } else {
      paragraph.push(line);
    }
  }
  flush();
  return blocks;
}

/** The blocks of an answer grouped by subheading. */
export function answerSections(blocks: AnswerBlock[]): AnswerSection[] {
  const sections: AnswerSection[] = [];
  for (const block of blocks) {
    if (block.kind === 'subheading') sections.push({ heading: block.text, paragraphs: [] });
    else if (sections.length === 0) sections.push({ paragraphs: [block] });
    else sections.at(-1)!.paragraphs.push(block);
  }
  return sections;
}

/** A piece of a paragraph: plain text, or the words of a link to an address of the site. */
export interface AnswerTextPart {
  text: string;
  /** Address without base ("/mehl/"). */
  href?: string;
}

/**
 * A paragraph split at its links. A link is written `[words](/address/)`
 * (Valentin's text pass, 2026-12-22: "Mehl-Seite" links to the flour page);
 * only addresses of the site itself, so the base path can be added.
 */
export function answerTextParts(text: string): AnswerTextPart[] {
  const parts: AnswerTextPart[] = [];
  let rest = 0;
  for (const match of text.matchAll(/\[([^\]]+)\]\((\/[^)\s]*)\)/g)) {
    if (match.index > rest) parts.push({ text: text.slice(rest, match.index) });
    parts.push({ text: match[1], href: match[2] });
    rest = match.index + match[0].length;
  }
  if (rest < text.length) parts.push({ text: text.slice(rest) });
  return parts;
}
