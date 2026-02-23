const GEMINI_BASE =
  "https://generativelanguage.googleapis.com/v1beta/models";
const DEFAULT_MODEL = "gemini-2.5-flash";
const RETRYABLE_STATUS = new Set([429, 500, 502, 503]);

// ---------------------------------------------------------------------------
// JSON extraction (self-contained — no circular imports)
// ---------------------------------------------------------------------------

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

function parseJsonResponse(rawText) {
  return JSON.parse(extractJsonFromText(rawText));
}

// ---------------------------------------------------------------------------
// Message conversion (OpenAI → Gemini)
// ---------------------------------------------------------------------------

function convertMessagesToGemini(messages) {
  let systemInstruction = null;
  const contents = [];
  const toolCallIdToName = new Map();

  for (const msg of messages) {
    if (msg.role === "system") {
      systemInstruction = { parts: [{ text: msg.content }] };
      continue;
    }

    if (msg.role === "user") {
      contents.push({ role: "user", parts: [{ text: msg.content }] });
      continue;
    }

    if (msg.role === "assistant") {
      const parts = [];
      if (msg.content) parts.push({ text: msg.content });

      if (msg.tool_calls?.length) {
        for (const tc of msg.tool_calls) {
          toolCallIdToName.set(tc.id, tc.function.name);
          let args = {};
          try {
            args =
              typeof tc.function.arguments === "string"
                ? JSON.parse(tc.function.arguments)
                : tc.function.arguments || {};
          } catch {
            args = {};
          }
          parts.push({ functionCall: { name: tc.function.name, args } });
        }
      }

      if (parts.length) contents.push({ role: "model", parts });
      continue;
    }

    if (msg.role === "tool") {
      let response;
      try {
        response =
          typeof msg.content === "string"
            ? JSON.parse(msg.content)
            : msg.content;
      } catch {
        response = { result: msg.content };
      }

      // Gemini functionResponse.response must be an object, not an array
      if (Array.isArray(response)) {
        response = { items: response };
      } else if (typeof response !== "object" || response === null) {
        response = { result: response };
      }

      const fnName =
        msg.name || toolCallIdToName.get(msg.tool_call_id) || "unknown";
      const fnResponsePart = { functionResponse: { name: fnName, response } };

      const last = contents[contents.length - 1];
      if (last?.role === "user" && last.parts?.[0]?.functionResponse) {
        last.parts.push(fnResponsePart);
      } else {
        contents.push({ role: "user", parts: [fnResponsePart] });
      }
      continue;
    }
  }

  return { systemInstruction, contents };
}

function convertToolsToGemini(openaiTools) {
  if (!openaiTools?.length) return undefined;
  const functionDeclarations = openaiTools.map((t) => {
    const fn = t.function || t;
    return {
      name: fn.name,
      description: fn.description || "",
      parameters: fn.parameters || { type: "object", properties: {} },
    };
  });
  return [{ functionDeclarations }];
}

function mapFinishReason(r) {
  if (r === "STOP") return "stop";
  if (r === "MAX_TOKENS") return "length";
  if (r === "SAFETY") return "content_filter";
  return "stop";
}

// ---------------------------------------------------------------------------
// Core fetch with retries
// ---------------------------------------------------------------------------

async function geminiPost({ model, apiKey, body, signal }) {
  const url = `${GEMINI_BASE}/${model}:generateContent?key=${apiKey}`;
  let lastError = null;

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal,
      });
      const raw = await res.text();

      if (!res.ok) {
        if (RETRYABLE_STATUS.has(res.status) && attempt < 3) continue;
        throw new Error(`Gemini API error ${res.status}: ${raw}`);
      }

      let json;
      try { json = raw ? JSON.parse(raw) : {}; } catch { throw new Error("Gemini returned non-JSON payload."); }
      if (json?.error) throw new Error(json.error.message || "Gemini returned an error.");
      return json;
    } catch (err) {
      lastError = err;
      if (err.name === "AbortError") throw err;
    }
  }
  throw lastError || new Error("Gemini request failed.");
}

// ---------------------------------------------------------------------------
// callGeminiChat — returns { raw, parsed }
// ---------------------------------------------------------------------------

export async function callGeminiChat({
  messages,
  temperature = 0.4,
  apiKey,
  model = DEFAULT_MODEL,
  signal,
} = {}) {
  if (!apiKey) throw new Error("Missing VITE_GEMINI_API_KEY");

  const { systemInstruction, contents } = convertMessagesToGemini(messages);
  const body = {
    contents,
    generationConfig: { temperature, responseMimeType: "application/json" },
  };
  if (systemInstruction) body.systemInstruction = systemInstruction;

  const raw = await geminiPost({ model, apiKey, body, signal });
  const candidate = raw?.candidates?.[0];
  if (!candidate?.content?.parts?.length) throw new Error("Gemini returned no content.");

  const text = candidate.content.parts.filter((p) => p.text).map((p) => p.text).join("");
  const parsed = parseJsonResponse(text);
  return { raw, parsed };
}

// ---------------------------------------------------------------------------
// callGeminiWithTools — returns { raw, message, toolCalls, content, finishReason }
// ---------------------------------------------------------------------------

export async function callGeminiWithTools({
  messages,
  tools,
  temperature = 0.3,
  apiKey,
  model = DEFAULT_MODEL,
  signal,
} = {}) {
  if (!apiKey) throw new Error("Missing VITE_GEMINI_API_KEY");

  const { systemInstruction, contents } = convertMessagesToGemini(messages);
  const geminiTools = convertToolsToGemini(tools);

  const body = { contents, generationConfig: { temperature } };
  if (systemInstruction) body.systemInstruction = systemInstruction;
  if (geminiTools) body.tools = geminiTools;

  const raw = await geminiPost({ model, apiKey, body, signal });
  const candidate = raw?.candidates?.[0];
  if (!candidate?.content?.parts?.length) throw new Error("Gemini returned no content.");

  const parts = candidate.content.parts;
  let content = "";
  const toolCalls = [];
  let idx = 0;

  for (const part of parts) {
    if (part.text) content += part.text;
    if (part.functionCall) {
      toolCalls.push({
        id: `gemini_${idx++}`,
        function: {
          name: part.functionCall.name,
          arguments: JSON.stringify(part.functionCall.args || {}),
        },
      });
    }
  }

  const finishReason = mapFinishReason(candidate.finishReason);
  const message = { role: "assistant", content: content || null };
  if (toolCalls.length) message.tool_calls = toolCalls;

  return { raw, message, toolCalls, content, finishReason };
}
