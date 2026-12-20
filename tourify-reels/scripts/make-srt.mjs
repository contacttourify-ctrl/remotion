// Writes the SRT subtitles from the on-screen captions in src/timeline.ts (times shifted by VO_OFFSET).
import {readFileSync, writeFileSync} from 'node:fs';
const src = readFileSync(new URL('../src/timeline.ts', import.meta.url), 'utf8');
const offset = Number(src.match(/VO_OFFSET = ([0-9.]+)/)[1]);
const block = src.slice(src.indexOf('export const CAPTIONS'));
const re = /text: '([^']+)', start: ([0-9.]+), end: ([0-9.]+)/g;
const ts = (s) => {
	const ms = Math.round(s * 1000);
	const p = (n, l = 2) => String(n).padStart(l, '0');
	return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};
let i = 0, out = '';
for (const m of block.matchAll(re)) {
	i++;
	out += `${i}\n${ts(+m[2] + offset)} --> ${ts(+m[3] + offset)}\n\u202B${m[1]}\u202C\n\n`;
}
writeFileSync(process.argv[2], out);
console.log(`${i} subtitles -> ${process.argv[2]}`);
