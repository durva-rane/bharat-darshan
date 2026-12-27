import { useSyncExternalStore } from "react";

/**
 * Register public/sw.js, which keeps the journal usable without a connection. Production builds
 * only: in development Vite serves unbundled modules that shouldn't be stored.
 */
export function registerServiceWorker() {
  if (!import.meta.env.PROD || typeof navigator === "undefined") return;
  if (!("serviceWorker" in navigator)) return;
  const register = () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Offline support is a bonus; the site works without it.
    });
  };
  if (document.readyState === "complete") register();
  else window.addEventListener("load", register, { once: true });
}

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

/** Whether the browser reports a network connection. Always true while server rendering. */
export function useOnline() {
  return useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );
}
