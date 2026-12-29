import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Download, Plus, RotateCcw, X } from "lucide-react";
import type { Page } from "../data/pages";
import type { AudioMeter } from "./Sound";
import { startSky } from "../sky";

export type SkyControls = { open: () => void };

function saveImage(canvas: HTMLCanvasElement) {
  // The sky is rendered into the same canvas as the trace, including its dark backdrop.
  canvas.toBlob((blob) => {
    if (!blob) return;
    const link = document.createElement("a");
    link.download = "memory-of-motion.png";
    link.href = URL.createObjectURL(blob);
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
  });
}

const Background = forwardRef<SkyControls, { page: Page; meter: AudioMeter }>(function Background(
  { page, meter },
  ref,
) {
  const field = useRef<HTMLCanvasElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const drawing = useRef<HTMLCanvasElement>(null);
  const engine = useRef<ReturnType<typeof startSky>>();
  const [open, setOpen] = useState(false);
  const [failure, setFailure] = useState(false);

  useEffect(() => {
    if (page !== "home") dialog.current?.close();
  }, [page]);

  useImperativeHandle(
    ref,
    () => ({
      open() {
        setOpen(true);
      },
    }),
    [],
  );

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const start = () => {
      const points = engine.current?.snapshot();
      engine.current?.stop();
      const canvas = open ? drawing.current! : field.current!;
      const lowPower = navigator.hardwareConcurrency === 1;
      engine.current = startSky(
        canvas,
        cursor.current!,
        reduced.matches || lowPower,
        open,
        page,
        () => meter.current?.() ?? 0,
      );
      if (open && points) engine.current?.restore(points);
      if (open) setFailure(!engine.current);
    };
    start();
    reduced.addEventListener("change", start);
    return () => {
      reduced.removeEventListener("change", start);
      engine.current?.stop();
    };
  }, [open, page, meter]);

  function save() {
    try {
      saveImage(drawing.current!);
    } catch {
      setFailure(true);
    }
  }

  return (
    <>
      <div className="sky" aria-hidden="true">
        <canvas ref={field} />
      </div>
      <div hidden className="cursor" ref={cursor} aria-hidden="true">
        <i />
      </div>
      <dialog
        ref={dialog}
        className="studio"
        aria-label="Memory of Motion"
        onClose={() => setOpen(false)}
      >
        {open && (
          <>
            <canvas ref={drawing} aria-label="Draw a constellation or use the Add star button" />
            <div className="studio-title">
              <div>
                <h2>Memory of Motion</h2>
                <p>
                  Drag across the sky or tap to connect stars. Use Add star to draw with the
                  keyboard.
                </p>
              </div>
              <button
                className="icon-button"
                aria-label="Close Memory of Motion"
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
            </div>
            <div className="studio-tools">
              {failure ? (
                <p role="status">This browser couldn’t create the image.</p>
              ) : (
                <>
                  <button className="action secondary" onClick={() => engine.current?.clear()}>
                    <RotateCcw size={16} /> Clear
                  </button>
                  <button className="action secondary" onClick={() => engine.current?.add()}>
                    <Plus size={16} /> Add star
                  </button>
                  <button className="action primary" onClick={save}>
                    <Download size={16} /> Save PNG
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
});
export default Background;
