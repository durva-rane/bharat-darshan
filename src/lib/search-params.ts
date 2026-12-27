/**
 * An id from the URL, such as ?dish=pakhala. Only its shape is checked here: routes read search
 * params on every page load, and looking the id up would load that content everywhere. Pages
 * look it up themselves and ignore ids they don't know.
 */
export function idParam(value: unknown): string | undefined {
  return typeof value === "string" && /^[a-z0-9-]{1,64}$/.test(value) ? value : undefined;
}
