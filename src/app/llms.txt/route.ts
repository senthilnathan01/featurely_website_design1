import { buildAgentText } from "@/lib/agentSpec";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildAgentText(), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
