/**
 * Entrance animations for above-the-fold content only run if the page
 * hydrated quickly. On a slow phone the server-rendered content has already
 * been visible for a while, so hiding it again to fade it in would flash and
 * delay LCP. Content is always visible by default; GSAP only hides it here.
 */
const INTRO_WINDOW_MS = 1500;
export function introAllowed() {
  return typeof performance !== "undefined" && performance.now() < INTRO_WINDOW_MS;
}
