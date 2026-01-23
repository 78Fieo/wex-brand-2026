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

If `VITE_WEX_AI_GATEWAY_KEY` is missing, the chat falls back to local heuristics.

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



