/**
 * Lightweight event emitter for agent-to-UI communication.
 *
 * Event types:
 *   thinking        — agent is processing
 *   tool_call       — { name, args }
 *   tool_result     — { name, result }
 *   text            — { content, streamId?, done? }
 *   ui_card         — { card }   (json-render flat array)
 *   complete        — { message, actions?, ui_card?, streamId? }
 *   error           — { message }
 */

export function createAgentEventBus() {
  const listeners = new Map();

  function on(event, fn) {
    if (!listeners.has(event)) listeners.set(event, new Set());
    listeners.get(event).add(fn);
    return () => listeners.get(event)?.delete(fn);
  }

  function off(event, fn) {
    listeners.get(event)?.delete(fn);
  }

  function emit(event, data) {
    const fns = listeners.get(event);
    if (!fns) return;
    for (const fn of fns) {
      try {
        fn(data);
      } catch (err) {
        console.error(`[AgentEventBus] listener error on "${event}":`, err);
      }
    }
  }

  function clear() {
    listeners.clear();
  }

  return { on, off, emit, clear };
}
