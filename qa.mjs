import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const homepage = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const contact = fs.readFileSync(new URL('./contact.html', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('./style.css', import.meta.url), 'utf8');
const inline = homepage.match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? '';
if (!inline.includes('/api/alex-brief')) throw new Error('brief endpoint missing');
const syntax = spawnSync(process.execPath, ['--check'], { input: inline, encoding: 'utf8' });
if (syntax.status !== 0) throw new Error(`inline script syntax failed: ${syntax.stderr}`);
const checks = [
  ['homepage brief section', homepage.includes('id="brief-assist"')],
  ['assistant status live region', homepage.includes('aria-live="polite"')],
  ['contact handoff', contact.includes('index.html#brief-assist')],
  ['assistant endpoint', inline.includes('/api/alex-brief')],
  ['responsive styles', css.includes('.brief-assist')],
  ['reduced motion', css.includes('prefers-reduced-motion')],
];
for (const [name, passed] of checks) if (!passed) throw new Error(name);
console.log(`Alex Rowan QA: ${checks.length}/${checks.length} checks passed; inline script syntax passed`);
