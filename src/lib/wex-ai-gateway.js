const DEFAULT_GATEWAY_URL =
  import.meta.env.VITE_WEX_AI_GATEWAY_URL ||
  "https://aips-ai-gateway.dev.ai-platform.int.wexfabric.com/v1/chat/completions";
const DEFAULT_MODEL = import.meta.env.VITE_WEX_AI_MODEL || "bedrock-claude-sonnet-4-v1";
const DEFAULT_API_KEY = import.meta.env.VITE_WEX_AI_GATEWAY_KEY || "";

const RETRYABLE_STATUS = new Set([429, 500, 502, 503]);

function shouldUseResponseFormat(model) {
  if (!model) return false;
  const lower = String(model).toLowerCase();
  return lower.includes("gpt") || lower.includes("azure-gpt");
}

function extractJsonFromText(text) {
  if (!text) return "{}";
  if (text.includes("```")) {
    const fenceMatch = text.match(/```(?:json)?\s*\n?([\s\S]*?)```/);
    if (fenceMatch && fenceMatch[1]) {
      return fenceMatch[1].trim();
    }
  }
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  return jsonMatch ? jsonMatch[0] : text.trim();
}

async function parseGatewayResponse(rawText) {
  const jsonText = extractJsonFromText(rawText);
  return JSON.parse(jsonText);
}

export async function callWexAIGateway({
  messages,
  apiKey = DEFAULT_API_KEY,
  model = DEFAULT_MODEL,
  temperature = 0.4,
  gatewayUrl = DEFAULT_GATEWAY_URL,
  signal,
} = {}) {
  if (!apiKey) {
    throw new Error("Missing VITE_WEX_AI_GATEWAY_KEY");
  }

  const requestBody = {
    model,
    messages,
    temperature,
  };

  if (shouldUseResponseFormat(model)) {
    requestBody.response_format = { type: "json_object" };
  }

  let lastError = null;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(gatewayUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(requestBody),
        signal,
      });

      const rawBody = await response.text();
      if (!response.ok) {
        if (RETRYABLE_STATUS.has(response.status) && attempt < 3) {
          continue;
        }
        throw new Error(`Gateway error ${response.status}: ${rawBody}`);
      }

      let json;
      try {
        json = rawBody ? JSON.parse(rawBody) : {};
      } catch (parseError) {
        throw new Error("Gateway returned non-JSON payload.");
      }

      if (json && json.error) {
        throw new Error(json.error.message || "Gateway returned an error payload.");
      }

      const content =
        json?.choices?.[0]?.message?.content ||
        json?.choices?.[0]?.message?.content?.[0]?.text ||
        "";

      const parsed = await parseGatewayResponse(content);
      return { raw: json, parsed };
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error("Gateway request failed.");
}
