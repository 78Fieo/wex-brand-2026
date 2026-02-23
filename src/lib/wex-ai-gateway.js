import { callGeminiChat, callGeminiWithTools } from "./gemini-client.js";

const DEFAULT_GATEWAY_URL =
  import.meta.env.VITE_WEX_AI_GATEWAY_URL ||
  "https://aips-ai-gateway.dev.ai-platform.int.wexfabric.com/v1/chat/completions";
const DEFAULT_MODEL = import.meta.env.VITE_WEX_AI_MODEL || "minimax/minimax-m2.5";
const DEFAULT_API_KEY = import.meta.env.VITE_WEX_AI_GATEWAY_KEY || "";
const GEMINI_API_KEY = () => import.meta.env.VITE_GEMINI_API_KEY || "";

function useWex() {
  return import.meta.env.VITE_LLM_PROVIDER === "wex";
}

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
  if (!useWex()) {
    return callGeminiChat({ messages, temperature, apiKey: GEMINI_API_KEY(), signal });
  }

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
      const meta = {
        requestedModel: model,
        requestedProvider: null,
        responseModel: json?.model ?? null,
        responseProvider: json?.provider ?? null,
        usage: json?.usage ?? null,
      };
      if (import.meta.env.DEV) {
        console.debug("[WEX AI] request: model=%s → response: model=%s", model, json?.model ?? "(none)");
      }
      return { raw: json, parsed, meta };
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error("Gateway request failed.");
}

/**
 * Tool-calling variant — sends tools to the gateway and returns the full
 * assistant message (which may contain tool_calls or text content).
 */
export async function callGatewayWithTools({
  messages,
  tools,
  tool_choice = "auto",
  apiKey = DEFAULT_API_KEY,
  model = DEFAULT_MODEL,
  temperature = 0.3,
  gatewayUrl = DEFAULT_GATEWAY_URL,
  signal,
} = {}) {
  if (!useWex()) {
    return callGeminiWithTools({ messages, tools, temperature, apiKey: GEMINI_API_KEY(), signal });
  }

  if (!apiKey) {
    throw new Error("Missing VITE_WEX_AI_GATEWAY_KEY");
  }

  const requestBody = {
    model,
    messages,
    temperature,
  };

  if (tools?.length) {
    requestBody.tools = tools;
    requestBody.tool_choice = tool_choice;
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
      } catch {
        throw new Error("Gateway returned non-JSON payload.");
      }

      if (json?.error) {
        throw new Error(json.error.message || "Gateway returned an error payload.");
      }

      const assistantMessage = json?.choices?.[0]?.message;
      if (!assistantMessage) {
        throw new Error("No assistant message in gateway response.");
      }

      const meta = {
        requestedModel: model,
        requestedProvider: null,
        responseModel: json?.model ?? null,
        responseProvider: json?.provider ?? null,
        usage: json?.usage ?? null,
      };
      if (import.meta.env.DEV) {
        console.debug("[WEX AI] request: model=%s → response: model=%s", model, json?.model ?? "(none)");
      }

      return {
        raw: json,
        message: assistantMessage,
        toolCalls: assistantMessage.tool_calls || [],
        content: assistantMessage.content || "",
        finishReason: json?.choices?.[0]?.finish_reason || "stop",
        meta,
      };
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error("Gateway request failed.");
}
