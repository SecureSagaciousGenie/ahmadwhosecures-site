// Author: Ahmad Shaukat
// Writes the downloadable crosswalk from src/lib/crosswalk.ts, so the page and the file never disagree.
import fs from 'node:fs';
import { audits, controls } from '../src/lib/crosswalk.ts';
const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
const head = ['Control', 'What it does', 'Evidence', ...audits.flatMap(([, n]) => [n, `${n}: watch for`])];
const rows = controls.map((c) => [c.name, c.does, c.file, ...audits.flatMap(([k]) => [c.refs[k], c.extra[k] ?? ''])]);
rows.push(['Author: Ahmad Shaukat. References are my reading; check them against the current text and with your assessor.']);
fs.writeFileSync('public/samples/crosswalk/control-crosswalk.csv', '\ufeff' + [head, ...rows].map((r) => r.map(q).join(',')).join('\r\n') + '\r\n');
