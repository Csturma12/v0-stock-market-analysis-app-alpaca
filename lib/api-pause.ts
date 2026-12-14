// Global API kill switch.
//
// While PAUSED, every request to /api/* short-circuits with a 503 "paused"
// response BEFORE any route handler runs, except the AI routes listed in
// AI_ROUTE_PREFIXES, which stay live.
//
// Paused by default. To resume everything, set env API_PAUSED="false".
export const PAUSED = process.env.API_PAUSED !== "false"

export const AI_ROUTE_PREFIXES = [
  "/api/trade-idea",
  "/api/trade-idea-openai",
  "/api/options/analyze",
  "/api/options-play",
  "/api/options-play-claude",
]

export function isAiRoute(pathname: string): boolean {
  return AI_ROUTE_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"))
}
