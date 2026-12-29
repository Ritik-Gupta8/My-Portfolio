import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Orbit, X } from "lucide-react";
import { pages, type Page } from "../data/pages";
import Sound, { type AudioMeter } from "./Sound";

// Both maps share their anchor coordinates with the connecting strokes.
const stops = [
  { page: "home", x: 7, y: 21 },
  { page: "work", x: 26, y: 8 },
  { page: "about", x: 46, y: 23 },
  { page: "photography", x: 70, y: 9 },
  { page: "contact", x: 94, y: 20 },
] as const;
const path = stops.map(({ x, y }) => x * 6 + "," + y).join(" ");
const mobile = stops.map(({ y }, i) => y * 2 + "," + (i * 76 + 38)).join(" ");

export default function Navbar({ page, meter }: { page: Page; meter: AudioMeter }) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const scroll = () => header.current?.classList.toggle("scrolled", scrollY > 30);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [page]);
  useEffect(() => {
    if (!open) return;
    const events = new AbortController();
    const opts = { signal: events.signal };
    function dismiss(e: Event) {
      if (e.target instanceof Node && !header.current?.contains(e.target)) setOpen(false);
    }
    document.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      },
      opts,
    );
    document.addEventListener("pointerdown", dismiss, opts);
    document.addEventListener("focusin", dismiss, opts);
    matchMedia("(max-width: 820px)").addEventListener("change", () => setOpen(false), opts);
    return () => events.abort();
  }, [open]);

  return (
    <header ref={header} className={open ? "mast menu-open" : "mast"}>
      <nav className="shell nav" aria-label="Main">
        <a href="/" className="brand" aria-label="Ritik Gupta home" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="" width="54" height="36" />
        </a>
        <button
          ref={trigger}
          className="menu-button"
          aria-expanded={open}
          aria-controls="page-links"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Orbit size={21} />} {open ? "Close" : "Menu"}
        </button>
        <div className="nav-links" id="page-links">
          <svg className="track" viewBox="0 0 600 36" preserveAspectRatio="none" aria-hidden="true">
            <polyline points={path} />
          </svg>
          <svg className="mobile-track" viewBox="0 0 64 380" aria-hidden="true">
            <polyline points={mobile} />
          </svg>
          {stops.map(({ page: key, x, y }) => (
            <a
              key={key}
              href={pages[key].path}
              aria-current={key === page ? "page" : undefined}
              style={{ "--x": x + "%", "--y": y + "px" } as CSSProperties}
              onClick={() => setOpen(false)}
            >
              <span className="node" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 0Q13.6 10.2 24 12Q13.6 13.6 12 24Q10.4 13.6 0 12Q10.4 10.2 12 0Z" />
                </svg>
              </span>
              {pages[key].label}
            </a>
          ))}
        </div>
        <Sound meter={meter} />
      </nav>
    </header>
  );
}
