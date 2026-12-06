export function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToId(id, options = {}) {
  if (typeof document === "undefined") return false;

  const element = document.getElementById(id);
  if (!element) return false;

  const behavior =
    options.behavior || (prefersReducedMotion() ? "auto" : "smooth");

  element.scrollIntoView({
    behavior,
    block: options.block || "start",
  });

  return true;
}

export function scrollToTop(options = {}) {
  if (typeof window === "undefined") return;

  const behavior =
    options.behavior || (prefersReducedMotion() ? "auto" : "smooth");

  window.scrollTo({ top: 0, left: 0, behavior });
}
