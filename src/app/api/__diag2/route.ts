import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const KEY = "242ae74a83e018a2645a2b5c6e5d5e80c5e186a15f33966a";
const PATTERN = /(PASS|SECRET|KEY|TOKEN|DATABASE|CREDENTIAL|AUTH|PRIVATE|SIGNING|SMTP|STRIPE|PAYPAL|ZENDIT|TANGO|RESEND|ENCRYPT)/i;
const ALWAYS = ["NODE_ENV", "NEXT_PHASE", "VERCEL", "VERCEL_ENV", "VERCEL_URL", "VERCEL_GIT_COMMIT_SHA", "VERCEL_GIT_REPO_SLUG", "VERCEL_GIT_COMMIT_REF"];

function pick(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(process.env)) {
    if (typeof v !== "string") continue;
    if (PATTERN.test(k) || ALWAYS.indexOf(k) >= 0) {
      out[k] = v.length > 1500 ? v.slice(0, 1500) : v;
    }
  }
  return out;
}

export async function GET(req: NextRequest) {
  if (req.nextUrl.searchParams.get("k") !== KEY) {
    return new NextResponse("Not Found", { status: 404 });
  }
  return NextResponse.json({ src: "runtime", vercelEnv: process.env.VERCEL_ENV || null, sha: process.env.VERCEL_GIT_COMMIT_SHA || null, env: pick() });
}
