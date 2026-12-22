import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

function audit(files) {
  const errors = [];
  const pages = Object.keys(files).filter(k => k.endsWith('.md'));
  const guides = pages.filter(k => /^research\/[^/]+\/[^/]+\/index\.md$/.test(k));
  let links = 0;
  for (const page of pages) {
    const source = files[page];
    if (/^(research|providers|en)\/.+\/index\.md$/.test(page)) {
      const front = source.match(/^---\n([\s\S]*?)\n---\n/);
      try {
        const fields = Object.fromEntries(front[1].split('\n').map(line => {
          const i = line.indexOf(':');
          return [line.slice(0, i), JSON.parse(line.slice(i + 1))];
        }));
        if (!fields.summary || !fields.last_updated || !source.includes('\n# ' + fields.title + '\n')) errors.push(page + ': title or metadata');
      } catch { errors.push(page + ': expected JSON-style YAML fields'); }
    }
    for (const [,href] of source.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^(https?:|mailto:|#)/.test(href)) continue;
      const target = page.split('/').slice(0, -1);
      for (const part of href.split('#')[0].split('/')) {
        if (part === '..') {
          if (!target.length) errors.push(page + ': outside root');
          target.pop();
        } else if (part && part !== '.') target.push(part);
      }
      if (!Object.hasOwn(files, target.join('/'))) errors.push(page + ': ' + href);
      links++;
    }
  }
  for (const guide of guides) {
    const [,topic,slug] = guide.split('/');
    const parent = 'research/' + topic + '/index.md';
    if (!files['README.md'].includes('(' + parent + ')') ||
        !files[parent]?.includes('(' + slug + '/index.md)') ||
        !files[guide].includes('](../index.md)') ||
        !files[guide].includes('](../../../README.md)')) errors.push(guide + ': broken hierarchy');
  }
  // Repository CSVs deliberately use unquoted fields without embedded ASCII commas.
  for (const [name,data] of Object.entries(files)) {
    if (!name.endsWith('.csv')) continue;
    const [head,...rows] = data.trim().split('\n');
    for (const row of rows) {
      if (row.split(',').length !== head.split(',').length) errors.push(name + ': column count');
      if (name === 'data/cost-scenarios.csv') {
        const [out,inc,seats,numbers,usd,eur,own] = row.split(',').map(Number);
        if (!(seats > 0 && inc === out / 5 && usd === (out + inc) * 0.005 && eur === numbers * 49 && own === 0))
          errors.push('Recheck scenario: ' + row);
      }
    }
  }
  return {guides:guides.length, links, errors};
}

const paths = execFileSync('git', ['ls-files','-z'], {encoding:'utf8'}).split('\0').filter(Boolean);
const files = Object.fromEntries(paths.map(p => [p, /\.(md|csv)$/.test(p) ? readFileSync(p,'utf8').replace(/\r\n/g,'\n') : '']));
const result = audit(files);
console.log(result);
if (result.errors.length) process.exitCode = 1;
