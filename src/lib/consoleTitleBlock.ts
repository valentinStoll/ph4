/**
 * N9-12: prints the title block of the page source (the comment BaseLayout
 * writes after the doctype, src/lib/sourceTitleBlock.ts) once to the console.
 * A bundled module: it runs once per visit, not on every client navigation.
 */
const comment = [...document.childNodes].find(
  (node): node is Comment => node instanceof Comment && node.data.includes('| pH4'),
);
if (comment) console.info(`%c${comment.data.trim()}`, 'font-family: monospace');
