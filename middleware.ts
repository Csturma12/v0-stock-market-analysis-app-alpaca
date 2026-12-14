import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { PAUSED, isAiRoute } from "@/lib/api-pause"

// Intercepts every /api/* request. While PAUSED, only the AI routes run;
// everything else is blocked before any data provider is contacted.
export function middleware(request: NextRequest) {
  if (PAUSED && !isAiRoute(request.nextUrl.pathname)) {
    return NextResponse.json(
      {
        paused: true,
        error: "API calls are paused",
        message:
          "Data API calls are paused. Only AI routes are active. Set API_PAUSED=\"false\" to resume everything.",
      },
      { status: 503 },
    )
  }
  return NextResponse.next()
}

export const config = {
  matcher: "/api/:path*",
}
