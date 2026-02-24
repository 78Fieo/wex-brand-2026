import { callGeminiChat, callGeminiWithTools } from "./gemini-client.js";

const DEFAULT_GATEWAY_URL =
  import.meta.env.VITE_WEX_AI_GATEWAY_URL ||
  "https://aips-ai-gateway.dev.ai-platform.int.wexfabric.com/v1/chat/completions";
const DEFAULT_MODEL = import.meta.env.VITE_WEX_AI_MODEL || "minimax/minimax-m2.5";
const TOOL_MODEL = import.meta.env.VITE_WEX_AI_TOOL_MODEL || "";
const DEFAULT_API_KEY = import.meta.env.VITE_WEX_AI_GATEWAY_KEY || "";
const GEMINI_API_KEY = () => import.meta.env.VITE_GEMINI_API_KEY || "";
const OPENROUTER_PROVIDER = () => (import.meta.env.VITE_OPENROUTER_PROVIDER || "").trim();
const OPENROUTER_ALLOW_FALLBACKS = () =>
  !["0", "false", "no"].includes(
    String(import.meta.env.VITE_OPENROUTER_ALLOW_FALLBACKS ?? "true").toLowerCase().trim()
  );

function useWex() {
  return import.meta.env.VITE_LLM_PROVIDER === "wex";
}

const RETRYABLE_STATUS = new Set([429, 500, 502, 503]);

function isOpenRouterUrl(url) {
  return typeof url === "string" && url.includes("openrouter.ai");
}

function applyOpenRouterProviderRouting(requestBody, gatewayUrl) {
  if (!isOpenRouterUrl(gatewayUrl)) return;

  const provider = OPENROUTER_PROVIDER();
  const allowFallbacks = OPENROUTER_ALLOW_FALLBACKS();
  if (!provider && allowFallbacks) return;

  requestBody.provider = {};
  if (provider) requestBody.provider.order = [provider];
  if (!allowFallbacks) requestBody.provider.allow_fallbacks = false;
}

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

function mergeToolCallDelta(targetToolCalls, partial) {
  const idx = Number.isInteger(partial?.index) ? partial.index : 0;
  if (!targetToolCalls[idx]) {
    targetToolCalls[idx] = {
      id: "",
      type: "function",
      function: { name: "", arguments: "" },
    };
  }

  const tc = targetToolCalls[idx];
  if (partial?.id) tc.id = partial.id;
  if (partial?.type) tc.type = partial.type;
  if (partial?.function?.name) tc.function.name = partial.function.name;
  if (typeof partial?.function?.arguments === "string") {
    tc.function.arguments += partial.function.arguments;
  }
}

async function readStreamingToolResponse(response, { onDelta, onToolCallsDelta } = {}) {
  const reader = response.body?.getReader?.();
  if (!reader) {
    throw new Error("Gateway stream did not provide a readable body.");
  }

  const decoder = new TextDecoder();
  let buffer = "";
  let finishReason = null;
  let responseModel = null;
  let responseProvider = null;
  let usage = null;
  const assistantMessage = {
    role: "assistant",
    content: "",
    tool_calls: [],
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || !line.startsWith("data:")) continue;

      const payload = line.slice(5).trim();
      if (!payload || payload === "[DONE]") continue;

      let chunk;
      try {
        chunk = JSON.parse(payload);
      } catch {
        continue;
      }

      responseModel = chunk?.model ?? responseModel;
      responseProvider = chunk?.provider ?? responseProvider;
      usage = chunk?.usage ?? usage;

      const choice = chunk?.choices?.[0];
      if (!choice) continue;

      finishReason = choice.finish_reason ?? finishReason;
      const delta = choice.delta || {};

      if (delta.role) assistantMessage.role = delta.role;

      if (typeof delta.content === "string" && delta.content.length > 0) {
        assistantMessage.content += delta.content;
        onDelta?.({ delta: delta.content, content: assistantMessage.content });
      }

      if (Array.isArray(delta.tool_calls)) {
        delta.tool_calls.forEach((tc) => mergeToolCallDelta(assistantMessage.tool_calls, tc));
        onToolCallsDelta?.({ toolCalls: assistantMessage.tool_calls });
      }
    }
  }

  assistantMessage.tool_calls = assistantMessage.tool_calls.filter(Boolean);

  return {
    assistantMessage,
    finishReason: finishReason || "stop",
    responseModel,
    responseProvider,
    usage,
  };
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
  applyOpenRouterProviderRouting(requestBody, gatewayUrl);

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
  onDelta,
  onToolCallsDelta,
  apiKey = DEFAULT_API_KEY,
  model = TOOL_MODEL || DEFAULT_MODEL,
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
    stream: true,
  };
  applyOpenRouterProviderRouting(requestBody, gatewayUrl);

  if (tools?.length) {
    requestBody.tools = tools;
    requestBody.tool_choice = tool_choice;
  }

  let lastError = null;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const streamResponse = await fetch(gatewayUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(requestBody),
        signal,
      });

      if (!streamResponse.ok) {
        const body = await streamResponse.text();
        if (RETRYABLE_STATUS.has(streamResponse.status) && attempt < 3) {
          continue;
        }
        throw new Error(`Gateway error ${streamResponse.status}: ${body}`);
      }

      const {
        assistantMessage,
        finishReason,
        responseModel,
        responseProvider,
        usage,
      } = await readStreamingToolResponse(streamResponse, { onDelta, onToolCallsDelta });

      // Some gateways/providers can occasionally return an empty stream for tool calls.
      // Fall back to a single non-streaming request so the UI still gets a response.
      const hasContent = typeof assistantMessage?.content === "string" && assistantMessage.content.trim().length > 0;
      const hasToolCalls = Array.isArray(assistantMessage?.tool_calls) && assistantMessage.tool_calls.length > 0;
      if (!hasContent && !hasToolCalls) {
        const fallbackBody = { ...requestBody };
        delete fallbackBody.stream;

        const fallbackResponse = await fetch(gatewayUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify(fallbackBody),
          signal,
        });

        const fallbackRawBody = await fallbackResponse.text();
        if (!fallbackResponse.ok) {
          throw new Error(`Gateway error ${fallbackResponse.status}: ${fallbackRawBody}`);
        }

        let fallbackJson;
        try {
          fallbackJson = fallbackRawBody ? JSON.parse(fallbackRawBody) : {};
        } catch {
          throw new Error("Gateway returned non-JSON payload.");
        }

        if (fallbackJson?.error) {
          throw new Error(fallbackJson.error.message || "Gateway returned an error payload.");
        }

        const fallbackMessage = fallbackJson?.choices?.[0]?.message;
        if (!fallbackMessage) {
          throw new Error("No assistant message in gateway response.");
        }

        const meta = {
          requestedModel: model,
          requestedProvider: null,
          responseModel: fallbackJson?.model ?? responseModel ?? null,
          responseProvider: fallbackJson?.provider ?? responseProvider ?? null,
          usage: fallbackJson?.usage ?? usage ?? null,
        };

        return {
          raw: fallbackJson,
          message: fallbackMessage,
          toolCalls: fallbackMessage.tool_calls || [],
          content: fallbackMessage.content || "",
          finishReason: fallbackJson?.choices?.[0]?.finish_reason || finishReason || "stop",
          meta,
        };
      }

      const meta = {
        requestedModel: model,
        requestedProvider: null,
        responseModel: responseModel ?? null,
        responseProvider: responseProvider ?? null,
        usage: usage ?? null,
      };
      if (import.meta.env.DEV) {
        console.debug(
          "[WEX AI] request: model=%s → response: model=%s",
          model,
          responseModel ?? "(none)",
        );
      }

      return {
        raw: null,
        message: assistantMessage,
        toolCalls: assistantMessage.tool_calls || [],
        content: assistantMessage.content || "",
        finishReason,
        meta,
      };
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error("Gateway request failed.");
}
