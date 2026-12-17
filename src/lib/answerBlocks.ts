/**
 * FAQ answers with structure (Valentin round 4, QA Q26): an answer is plain
 * text where a blank line starts a new paragraph and a line starting with
 * "### " is a small subheading. Single line breaks inside a paragraph are
 * spaces. scripts/export-texts.mjs applies the same rule.
 */
export interface AnswerBlock {
  kind: 'paragraph' | 'subheading';
  text: string;
}

export function answerBlocks(answer: string): AnswerBlock[] {
  const blocks: AnswerBlock[] = [];
  let paragraph: string[] = [];
  const flush = () => {
    if (paragraph.length > 0) blocks.push({ kind: 'paragraph', text: paragraph.join(' ') });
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
