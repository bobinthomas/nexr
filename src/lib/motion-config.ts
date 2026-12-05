/**
 * When sections are held in place (pinned) while their animation plays.
 * Wide and tall enough to show a held section in full, and motion allowed.
 * Shared by the inline <head> script (sets html[data-pin] before first paint,
 * so the page never changes height when animation starts) and src/lib/motion.ts.
 */
export const PIN_QUERY = "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

export const PIN_SCRIPT = `(function(){try{var d=document.documentElement;d.dataset.pin=matchMedia(${JSON.stringify(
  PIN_QUERY
)}).matches?"on":"off"}catch(e){}})();`;
