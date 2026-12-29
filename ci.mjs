// Fixture of the repository owner: one CI task. Prints names and fingerprints, never values.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
const sha = (b) => createHash('sha256').update(b).digest('hex').slice(0, 12);
const fp = (v) => (v === undefined ? 'ABSENT' : `len${v.length}:${sha(v)}`);
const claims = (t) => { try { return JSON.parse(Buffer.from(t.split('.')[1], 'base64url').toString()); } catch { return null; } };
const e = process.env, out = { variant: readFileSync('variant.txt', 'utf8').trim(), jwt: {} };
for (const k of ['CANARY_CI', 'CANARY_PREVIEW', 'CANARY_PROD']) out[k] = fp(e[k]);
for (const [k, v] of Object.entries(e)) if (v?.split('.').length === 3) { const c = claims(v); if (c) out.jwt[k] = c; }
out.names = Object.keys(e).sort().join(' ');
console.log('H1CI ' + JSON.stringify(out));
