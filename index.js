// Owlets server dashboard test app (2026-12-14): proves deploy from GitHub, env variables and logs.
const greeting = process.env.GREETING || '(GREETING not set)';
const version = 'v2';
console.log(`owlets-deploy-test ${version} started; GREETING=${greeting}`);
let n = 0;
setInterval(() => {
  n += 1;
  console.log(`tick ${n} (${version}) at ${new Date().toISOString()}`);
}, 10_000);
process.on('SIGTERM', () => { console.log('stopping'); process.exit(0); });
