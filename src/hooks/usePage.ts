import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { pages, pageAt, site } from "../data/pages";

const legacy: Record<string, string> = {
  "#home": "/",
  "#about": "/about/",
  "#projects": "/work/",
  "#journey": "/about/#journey",
  "#skills": "/about/#skills",
  "#contact": "/contact/",
};

export function usePage() {
  const [url, setUrl] = useState(() => new URL(location.href));
  const page = pageAt(url.pathname) ?? "home";
  const previous = useRef(page);
  useEffect(() => {
    function sync() {
      if (location.pathname === "/" && legacy[location.hash]) {
        history.replaceState(null, "", legacy[location.hash]);
      }
      setUrl(new URL(location.href));
    }
    function follow(e: MouseEvent) {
      if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)
        return;
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (!link || link.target || link.hasAttribute("download") || link.origin !== location.origin)
        return;
      if (!pageAt(link.pathname) || (link.pathname === location.pathname && link.hash)) return;
      e.preventDefault();
      if (link.href !== location.href) history.pushState(null, "", link.href);
      sync();
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    if (location.pathname === "/" && legacy[location.hash]) sync();
    document.addEventListener("click", follow);
    window.addEventListener("popstate", sync);
    return () => {
      document.removeEventListener("click", follow);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  useLayoutEffect(() => {
    const { title, description, path } = pages[page];
    document.title = title;
    if (page !== previous.current) {
      document.querySelector("main")?.focus({ preventScroll: true });
      previous.current = page;
    }
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", site + path);
    for (const [key, value] of Object.entries({ title, description, url: site + path })) {
      document.querySelector(`meta[property="og:${key}"]`)?.setAttribute("content", value);
    }
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [page]);
  return page;
}
