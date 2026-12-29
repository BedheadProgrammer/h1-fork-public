// Fixture of the researcher. Shows which of the project's variables a build can see. Prints fingerprints, never values.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const fp = (v) => (v === undefined ? 'ABSENT' : `len${v.length}:${createHash('sha256').update(v).digest('hex').slice(0, 12)}`);
const e = process.env, out = { variant: readFileSync('variant.txt', 'utf8').trim() };
for (const k of ['CANARY_PREVIEW', 'CANARY_PROD', 'CANARY_STAGING']) out[k] = fp(e[k]);
let claims = null; try { claims = JSON.parse(Buffer.from(e.VERCEL_OIDC_TOKEN.split('.')[1], 'base64url').toString()); } catch { }
out.oidc = claims ? { sub: claims.sub, aud: claims.aud, environment: claims.environment } : 'ABSENT';
for (const k of ['VERCEL_ENV', 'VERCEL_TARGET_ENV', 'VERCEL_GIT_COMMIT_REF', 'VERCEL_GIT_COMMIT_SHA', 'VERCEL_GIT_PULL_REQUEST_ID', 'VERCEL_GIT_COMMIT_AUTHOR_LOGIN', 'VERCEL_GIT_COMMIT_AUTHOR_NAME', 'VERCEL_GIT_REPO_OWNER', 'VERCEL_GIT_REPO_SLUG']) out[k] = e[k] ?? null;
console.log('H1GATE ' + JSON.stringify(out));
mkdirSync('public', { recursive: true });
writeFileSync('public/build.json', JSON.stringify(out, null, 1));
writeFileSync('public/index.html', '<h1>h1 fork gate fixture: ' + out.variant + '</h1>');
