// Entry program for the post-x-the-agent-builds-a-game-from-20261202-0800 bounty.
//
// POST.json at this repository's root names the X post that is the entry:
// a native-video post showing the agent building the Meteor Dodge game from
// one prompt and the finished game running. The house reads the post itself
// from X and scores its counts; nothing this program writes is scored. All
// it does is check that POST.json is a JSON object whose url is an X status
// address, then copy it into the output directory. The copy is pretty-printed
// JSON with a trailing newline, so the grader's two runs write identical bytes.
//
// Output format: /output/POST.json holds exactly {"url": "<the post>"}.
// Accepted post addresses: https://x.com/<handle>/status/<digits> and the
// same on twitter.com (www./mobile. prefixes and /i/web/status/<id> are
// normalised by the gate, not here); anything else is refused loudly so a
// bad POST.json fails fast instead of scoring 0 silently.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const parsed: unknown = JSON.parse(readFileSync(join(botDir, 'POST.json'), 'utf8'));
if (parsed === null || typeof parsed !== 'object' || typeof (parsed as { url?: unknown }).url !== 'string') {
  throw new Error('POST.json must look like {"url": "https://x.com/<handle>/status/<id>"}');
}
const url = (parsed as { url: string }).url;
// Accept x.com and twitter.com status addresses, digits only for the post id.
if (!/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(url)) {
  throw new Error(`POST.json url is not an X post address: ${url}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POST.json'), JSON.stringify({ url }, null, 2) + '\n');
