const STORAGE_KEY = "wex_open_loops_v1";
const ACTIVE_LOOP_KEY = "wex_open_loop_active_v1";

function safeParse(json, fallback) {
  try {
    return JSON.parse(json);
  } catch {
    return fallback;
  }
}

export function loadOpenLoops() {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  const parsed = safeParse(raw, []);
  return Array.isArray(parsed) ? parsed : [];
}

export function saveOpenLoops(loops) {
  if (typeof window === "undefined") return;
  const payload = Array.isArray(loops) ? loops : [];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function upsertOpenLoop(loop) {
  const loops = loadOpenLoops();
  const existingIndex = loops.findIndex((item) => item.loopId === loop.loopId);
  const updated = { ...loop, lastUpdatedAt: loop.lastUpdatedAt || Date.now() };
  if (existingIndex >= 0) {
    loops[existingIndex] = { ...loops[existingIndex], ...updated };
  } else {
    loops.unshift(updated);
  }
  saveOpenLoops(loops);
  return loops;
}

export function completeOpenLoop(loopId) {
  const loops = loadOpenLoops().map((loop) =>
    loop.loopId === loopId ? { ...loop, status: "done", lastUpdatedAt: Date.now() } : loop
  );
  saveOpenLoops(loops);
  return loops;
}

export function dismissOpenLoop(loopId) {
  const loops = loadOpenLoops().filter((loop) => loop.loopId !== loopId);
  saveOpenLoops(loops);
  return loops;
}

export function setActiveLoopId(loopId) {
  if (typeof window === "undefined") return;
  if (!loopId) {
    window.localStorage.removeItem(ACTIVE_LOOP_KEY);
    return;
  }
  window.localStorage.setItem(ACTIVE_LOOP_KEY, loopId);
}

export function getActiveLoopId() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(ACTIVE_LOOP_KEY);
}

export function clearActiveLoopId() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(ACTIVE_LOOP_KEY);
}
