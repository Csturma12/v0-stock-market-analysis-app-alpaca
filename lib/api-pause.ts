// Global API kill switch.
//
// When PAUSED is true, every request to /api/* short-circuits with a 503
// "paused" response BEFORE any external API (Polygon, Unusual Whales, Alpaca,
// Tradier, Finnhub, etc.) is ever contacted.
//
// Calls are LIVE by default. To PAUSE everything again, set env API_PAUSED="true".
export const PAUSED = process.env.API_PAUSED === "true"
