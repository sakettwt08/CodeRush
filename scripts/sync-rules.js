// A Cursor .mdc file needs its own frontmatter, so it is generated from AGENTS.md.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const target = '.cursor/rules/general.mdc';
const header = `---
description: Shared project rules (generated from AGENTS.md)
alwaysApply: true
---
<!-- GENERATED. Edit AGENTS.md, then run: npm run sync:rules -->

`;
const expected = header + readFileSync('AGENTS.md', 'utf8');

if (process.argv.includes('--check')) {
  if (!existsSync(target) || readFileSync(target, 'utf8') !== expected) {
    console.error(`${target} is out of date. Run: npm run sync:rules`);
    process.exit(1);
  }
  console.log('Cursor rule matches AGENTS.md');
} else {
  writeFileSync(target, expected);
  console.log(`Wrote ${target}`);
}
