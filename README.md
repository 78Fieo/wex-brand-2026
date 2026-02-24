# WEX Design System 2026

A modern React + Vite design system and dashboard application.

## Quick Start

```bash
npm install
npm run dev
```

## WEX AI Gateway (Local Prototype)

The chat can call the WEX AI Gateway directly from the browser. Add these env vars in a local `.env` file:

```
VITE_WEX_AI_GATEWAY_KEY=your_gateway_key_here
VITE_WEX_AI_GATEWAY_URL=https://aips-ai-gateway.dev.ai-platform.int.wexfabric.com/v1/chat/completions
VITE_WEX_AI_MODEL=bedrock-claude-sonnet-4-v1
```

Set `VITE_LLM_PROVIDER=wex` to use the gateway; if `VITE_WEX_AI_GATEWAY_KEY` is missing, the chat falls back to local heuristics.

### Using OpenRouter

Default model is `minimax/minimax-m2.5`. To use [OpenRouter](https://openrouter.ai):

```
VITE_LLM_PROVIDER=wex
VITE_WEX_AI_GATEWAY_KEY=your_openrouter_api_key
VITE_WEX_AI_GATEWAY_URL=https://openrouter.ai/api/v1/chat/completions
VITE_WEX_AI_MODEL=minimax/minimax-m2.5
# Optional: separate model for tool-calling loop (recommended faster model)
VITE_WEX_AI_TOOL_MODEL=minimax/minimax-m1
# Optional: use deterministic local fast-path for common read-only intents
VITE_AGENT_FAST_LOCAL_READS=true
# Optional OpenRouter provider routing (example: force Groq)
VITE_OPENROUTER_PROVIDER=groq
# Optional: disable provider fallback
VITE_OPENROUTER_ALLOW_FALLBACKS=false
```

Omit `VITE_WEX_AI_MODEL` to use the default, or set it to any OpenRouter model slug (e.g. `openai/gpt-4o`).

To confirm which model was used: in development, open the browser console for `[WEX AI] request: model=… → response: model=…`. The composer footer shows "Using: &lt;model&gt;" after the first successful gateway response.

To test **raw model latency** (no app, no React), run from the project root:

```bash
npm run test:gateway-latency
```

This script reads your `.env`, sends a single minimal request to the gateway, and prints total time (ms), response model, and token counts. Use it to see if slowness is from the API vs. the app.

## Troubleshooting in Bolt.new

If the preview isn't loading:

1. **Check Terminal** (left sidebar):
   - Look for `npm install` errors
   - Look for `npm run dev` errors
   - Should see: `VITE v6.x.x ready` and `Local: http://localhost:xxxx/`

2. **Filter Console Errors**:
   - In browser console, filter by: `main.jsx` or `src/`
   - Ignore Bolt.new infrastructure errors (messo.min.js, chmln.js, Mixpanel)

3. **Common Issues**:
   - **Port conflict**: Bolt auto-increments ports, check terminal for actual port
   - **Missing dependencies**: Check terminal for `npm ERR!` messages
   - **Build errors**: Look for `Failed to resolve import` in console

## Project Structure

```
/
├── src/              # Source files
├── index.html        # Entry HTML
├── vite.config.js    # Vite configuration
├── package.json      # Dependencies
└── tailwind.config.js # Tailwind config
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run tokens:extract` - Extract design tokens

