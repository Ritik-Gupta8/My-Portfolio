import { useRef, useState } from "react";
import { Aperture, ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { photos, type Photo } from "../data/photography";

const categories = ["All", ...new Set(photos.map((photo) => photo.category))];
const number = (value: number) => String(value).padStart(2, "0");

function Picture({
  photo,
  wide,
  first,
  full,
}: {
  photo: Photo;
  wide?: boolean;
  first?: boolean;
  full?: boolean;
}) {
  const path = "/photos/" + photo.file;
  const widths = [640, 1280].filter((size) => size < photo.width).concat(photo.width);
  const sizes = full
    ? "100vw"
    : wide
      ? "(max-width: 1376px) 88vw, 1200px"
      : "(max-width: 740px) 88vw, (max-width: 1376px) 44vw, 575px";
  return (
    <img
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      decoding="async"
      loading={full || first ? "eager" : "lazy"}
      src={path + "-" + widths[0] + ".webp"}
      sizes={sizes}
      srcSet={widths.map((size) => `${path}-${size}.webp ${size}w`).join(", ")}
    />
  );
}

export default function Photography() {
  const [category, setCategory] = useState("All");
  const [index, setIndex] = useState<number | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const visible = photos.filter((p) => category === "All" || p.category === category);
  const current = index === null ? null : visible[index];
  const change = (step: number) =>
    setIndex((i) => ((i ?? 0) + step + visible.length) % visible.length);

  return (
    <div className="wrap page journal">
      <header>
        <div>
          <p className="kicker">
            <Aperture size={17} /> Ritik Gupta · Photo journal
          </p>
          <h1>
            Photography<span>.</span>
          </h1>
        </div>
        <p>
          Snow above the Kedarnath trail, a beetle on a hibiscus and a boat at dusk in Guwahati.
          Open a photograph for the story behind it.
        </p>
      </header>
      <div className="journal-index">
        <div className="filters" role="group" aria-label="Filter photographs">
          {categories.map((c) => (
            <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        <span role="status">
          {number(visible.length)} {visible.length === 1 ? "frame" : "frames"}
        </span>
      </div>
      <section className="collection" aria-label="Photo collection">
        {visible.map((photo, i) => {
          const portrait = photo.height > photo.width;
          const wide = photo.panorama;
          return (
            <figure key={photo.file} className={wide ? "panorama" : portrait ? "upright" : ""}>
              <button
                className="preview"
                data-photo={photo.file}
                onClick={() => {
                  setIndex(i);
                  viewer.current?.showModal();
                }}
                aria-haspopup="dialog"
                aria-label={"View " + photo.caption + ", " + photo.location}
              >
                <Picture photo={photo} first={i === 0} wide={wide} />
                <span className="enlarge" aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </button>
              <figcaption>
                <span className="frame-number">{number(i + 1)}</span>
                <div>
                  <h2>{photo.caption}</h2>
                  <p>
                    {photo.location} · {photo.date.slice(-4)}
                  </p>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </section>
      <dialog
        className="viewer"
        ref={viewer}
        aria-label="Photograph viewer"
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") change(-1);
          if (e.key === "ArrowRight") change(1);
          if (e.key === "Home" || e.key === "End") {
            e.preventDefault();
            setIndex(e.key === "Home" ? 0 : visible.length - 1);
          }
        }}
      >
        <div className="viewer-bar">
          <p>
            {category === "All" ? "Photo journal" : category}{" "}
            <span>
              {number((index ?? 0) + 1)} / {number(visible.length)}
            </span>
          </p>
          <button
            className="icon-button"
            onClick={() => viewer.current?.close()}
            aria-label="Close photograph"
          >
            <X />
          </button>
        </div>
        <div
          className="viewer-stage"
          aria-live="polite"
          aria-atomic="true"
          ref={(el) => el?.scrollTo(0, 0)}
        >
          {current && (
            <figure
              key={current.file}
              className={current.height > current.width ? "portrait" : ""}
              onTouchStart={(e) => {
                const t = e.touches[0];
                touch.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
              }}
              onTouchCancel={() => {
                touch.current = null;
              }}
              onTouchEnd={(e) => {
                if (!touch.current) return;
                const t = e.changedTouches[0];
                const dx = t.clientX - touch.current.x;
                const dy = t.clientY - touch.current.y;
                if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.6)) change(dx < 0 ? 1 : -1);
                touch.current = null;
              }}
            >
              <Picture photo={current} full />
              <figcaption>
                <div>
                  <h2>{current.caption}</h2>
                  <p>{current.location}</p>
                  <p>{[current.date, current.time].filter(Boolean).join(" · ")}</p>
                </div>
                <p>{current.story}</p>
              </figcaption>
            </figure>
          )}
        </div>
        {visible.length > 1 && (
          <div className="viewer-controls">
            <button
              className="icon-button"
              aria-label="Previous photograph"
              onClick={() => change(-1)}
            >
              <ChevronLeft />
            </button>
            <button className="icon-button" aria-label="Next photograph" onClick={() => change(1)}>
              <ChevronRight />
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
