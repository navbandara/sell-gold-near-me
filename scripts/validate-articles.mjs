import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/data/articles.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { blogItems } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
const words = value => (value.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || []).length;
let failed = false;
for (const article of blogItems) {
  const body = [article.excerpt, ...article.sections.flatMap(section => [...section.paragraphs, ...(section.bullets || [])]), ...article.faqs.flatMap(faq => [faq.question, faq.answer])].join(' ');
  const count = words(body);
  const ok = count >= 2000 && count <= 3000;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${count} words — ${article.slug}`);
  if (!ok) failed = true;
}
if (blogItems.length !== 8) {
  console.error(`FAIL expected 8 articles, found ${blogItems.length}`);
  failed = true;
}
if (failed) process.exitCode = 1;
