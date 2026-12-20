// Lists public/footage/* and writes src/footage.generated.json so each shot slot
// (e.g. s01_kaaba_hook.mp4) is used automatically when its file exists.
import {readdirSync, writeFileSync, existsSync} from 'node:fs';
import {join, parse} from 'node:path';

const dir = join(import.meta.dirname, '..', 'public', 'footage');
const VIDEO = ['.mp4', '.mov', '.m4v', '.webm'];
const IMAGE = ['.jpg', '.jpeg', '.png', '.webp'];
const out = {};
if (existsSync(dir)) {
	for (const f of readdirSync(dir)) {
		const {name, ext} = parse(f);
		const e = ext.toLowerCase();
		if (VIDEO.includes(e)) out[name] = {src: `footage/${f}`, type: 'video'};
		else if (IMAGE.includes(e) && !out[name]) out[name] = {src: `footage/${f}`, type: 'image'};
	}
}
writeFileSync(join(import.meta.dirname, '..', 'src', 'footage.generated.json'), JSON.stringify(out, null, 2) + '\n');
console.log(`Footage slots filled: ${Object.keys(out).length}`, Object.keys(out));
