#!/usr/bin/env node
/**
 * Test raw gateway/model latency (no React, no app).
 * Run from project root. Reads .env for VITE_WEX_AI_* and VITE_OPENROUTER_*.
 *
 *   node scripts/test-gateway-latency.js
 *
 * Or with env vars:
 *   VITE_WEX_AI_GATEWAY_KEY=sk-... VITE_WEX_AI_GATEWAY_URL=https://openrouter.ai/api/v1/chat/completions \
 *   VITE_WEX_AI_MODEL=openai/gpt-oss-120b VITE_OPENROUTER_PROVIDER=groq node scripts/test-gateway-latency.js
 */

import { readFileSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const envPath = join(root, ".env");

if (existsSync(envPath)) {
  const content = readFileSync(envPath, "utf8");
  for (const line of content.split("\n")) {
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (m) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "").trim();
  }
}

const url = process.env.VITE_WEX_AI_GATEWAY_URL || "https://openrouter.ai/api/v1/chat/completions";
const key = process.env.VITE_WEX_AI_GATEWAY_KEY || "";
const model = process.env.VITE_WEX_AI_MODEL || "minimax/minimax-m2.5";
const openRouterProvider = (process.env.VITE_OPENROUTER_PROVIDER || "").trim();
const allowFallbacks =
  !["0", "false", "no"].includes(String(process.env.VITE_OPENROUTER_ALLOW_FALLBACKS ?? "true").toLowerCase().trim());

if (!key) {
  console.error("Missing VITE_WEX_AI_GATEWAY_KEY. Set it in .env or the shell.");
  process.exit(1);
}

const body = {
  model,
  messages: [{ role: "user", content: "Reply with exactly: OK" }],
  temperature: 0,
};

if (url.includes("openrouter.ai") && (openRouterProvider || !allowFallbacks)) {
  body.provider = {};
  if (openRouterProvider) body.provider.order = [openRouterProvider];
  if (!allowFallbacks) body.provider.allow_fallbacks = false;
}

console.log("Request: POST", url);
console.log("Model:", model);
if (body.provider) console.log("Provider routing:", JSON.stringify(body.provider));
console.log("");

const start = performance.now();
let res;
try {
  res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify(body),
  });
} catch (e) {
  console.error("Network error:", e.message);
  process.exit(1);
}
const totalMs = Math.round(performance.now() - start);

const text = await res.text();
let json;
try {
  json = text ? JSON.parse(text) : {};
} catch {
  json = {};
}

if (!res.ok) {
  console.error("HTTP", res.status, text.slice(0, 500));
  process.exit(1);
}

const responseModel = json.model ?? "(unknown)";
const usage = json.usage;
const content = json?.choices?.[0]?.message?.content ?? "";

console.log("Total time:  ", totalMs, "ms");
console.log("Response model:", responseModel);
if (usage) console.log("Tokens:     ", usage.prompt_tokens, "in /", usage.completion_tokens, "out");
console.log("Reply:      ", content.slice(0, 80) + (content.length > 80 ? "…" : ""));
