import { useEffect } from "react";

// The browser may try to follow a bookmark while the lazy route is still loading.
export function useSectionAnchor() {
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, []);
}
