import type { AnimationProvider } from "./types";

function detectProvider(): AnimationProvider {
  if (typeof requestAnimationFrame !== "undefined") {
    return {
      requestFrame: (cb) => requestAnimationFrame(cb),
      cancelFrame: (id) => cancelAnimationFrame(id)
    };
  }
  return {
    // Outside a browser a timer is an object that converts to the number clearTimeout accepts.
    requestFrame: (cb) => Number(setTimeout(cb, 1000 / 60)),
    cancelFrame: (id) => clearTimeout(id)
  };
}

let cachedProvider: AnimationProvider | null = null;

export function getAnimationProvider(custom: AnimationProvider | null): AnimationProvider {
  if (custom) return custom;
  if (!cachedProvider) {
    cachedProvider = detectProvider();
  }
  return cachedProvider;
}
