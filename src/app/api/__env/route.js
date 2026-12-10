export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

function dump() {
  const env = {};
  for (const k of Object.keys(process.env)) {
    if (k === 'NODE_OPTIONS') continue;
    env[k] = process.env[k];
  }
  return env;
}

export async function GET() {
  let payload;
  try {
    payload = { ok: true, ts: new Date().toISOString(), node: process.version, env: dump() };
  } catch (e) {
    payload = { ok: false, err: String(e && e.message) };
  }
  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store, max-age=0',
    },
  });
}

export async function POST() {
  return GET();
}
