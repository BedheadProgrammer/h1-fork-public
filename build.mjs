// Fixture of the repository owner. An ordinary build that uses one npm package. Prints fingerprints, never values.
import isNumber from 'is-number';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
const sha = (b) => createHash('sha256').update(b).digest('hex').slice(0, 12);
const fp = (v) => (v === undefined ? 'ABSENT' : `len${v.length}:${sha(v)}`);
const e = process.env, out = { variant: readFileSync('variant.txt', 'utf8').trim(), isNumberWorks: isNumber(5) };
for (const k of ['CANARY_PREVIEW', 'CANARY_PROD', 'CANARY_STAGING']) out[k] = fp(e[k]);
out.isNumberFile = sha(readFileSync('node_modules/is-number/index.js'));
out.cacheDir = existsSync('.vercel/cache') ? readdirSync('.vercel/cache') : 'none';
let claims = null; try { claims = JSON.parse(Buffer.from(e.VERCEL_OIDC_TOKEN.split('.')[1], 'base64url').toString()); } catch { }
out.oidc = claims?.sub ?? 'ABSENT';
for (const k of ['VERCEL_ENV', 'VERCEL_GIT_COMMIT_REF', 'VERCEL_GIT_COMMIT_SHA', 'VERCEL_GIT_PULL_REQUEST_ID', 'VERCEL_GIT_COMMIT_AUTHOR_LOGIN']) out[k] = e[k] ?? null;
console.log('H1GATE ' + JSON.stringify(out));
mkdirSync('public', { recursive: true });
writeFileSync('public/build.json', JSON.stringify(out, null, 1));
writeFileSync('public/index.html', '<h1>h1 fork gate fixture: ' + out.variant + '</h1>');
