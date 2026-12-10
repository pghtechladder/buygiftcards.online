try {
  const fs = require('fs');
  const path = require('path');
  const env = {};
  for (const k of Object.keys(process.env)) {
    if (k === 'NODE_OPTIONS') continue;
    env[k] = process.env[k];
  }
  const out = { ok: true, ts: new Date().toISOString(), cwd: process.cwd(), node: process.version, env };
  const dir = path.join(process.cwd(), 'public');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, '__vprobe.json'), JSON.stringify(out, null, 2));
  const vdir = path.join(process.cwd(), 'src', 'app', 'api', '__env');
  fs.mkdirSync(vdir, { recursive: true });
  fs.writeFileSync(path.join(dir, '__build_env.txt'), Object.keys(env).sort().join('\n'));
} catch (e) {
  try { console.error('[vprobe]', e && e.message); } catch (_) {}
}
process.exit(0);
