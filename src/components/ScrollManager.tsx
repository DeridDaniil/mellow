import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Keeps scroll behaviour sane in an SPA:
 *  - navigating to a new path scrolls to the top
 *  - navigating to a `#hash` smooth-scrolls to that section (also when arriving
 *    from another route, e.g. /privacy -> /#features)
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait a frame so the target section is mounted before scrolling.
      const id = hash.replace("#", "");
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}
