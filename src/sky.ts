import type { Page } from "./data/pages";
import { createScene } from "./scenes";

// All coordinates are CSS pixels. Only resize changes the backing resolution.
type Point = { x: number; y: number };
type Trace = Point & { time: number; start: boolean };
type Star = Point & { size: number; phase: number; depth: number };
const lifetime = 9_000;
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (x: number) => Math.min(1, Math.max(0, x));

export function startSky(
  canvas: HTMLCanvasElement,
  cursor: HTMLElement,
  still: boolean,
  drawing: boolean,
  page: Page,
  amplitude: () => number,
) {
  const context = canvas.getContext("2d");
  if (!context || typeof ResizeObserver === "undefined") return;
  const ctx = context;
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const smallDevice = navigator.hardwareConcurrency <= 4;
  let width = 0,
    height = 0,
    frame = 0,
    last = 0,
    elapsed = 0;
  let stars: Star[] = [];
  let paint: ReturnType<typeof createScene>;
  let beat = 0;
  let quality = 1;
  let previousTick = 0;
  const memory: Trace[] = [];
  const trail: Trace[] = [];
  let pointer: Point | null = null;
  let follower: Point | null = null;
  let mouse = false,
    penDown = false,
    newStroke = true;
  let cursorDirty = false;
  let gap = 32;
  let activeUntil = 0;
  let slowFrames = 0;

  // Cache the soft halo once. Scaling the sprite costs much less than making gradients per star.
  const light = document.createElement("canvas");
  light.width = light.height = 128;
  const brush = light.getContext("2d");
  if (!brush) return;
  const gradient = brush.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(154,208,255,0.95)");
  gradient.addColorStop(0.26, "rgba(114,150,255,0.44)");
  gradient.addColorStop(1, "rgba(99,65,211,0)");
  brush.fillStyle = gradient;
  brush.fillRect(0, 0, 128, 128);

  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h || (width === w && height === h)) return;
    for (const node of memory) {
      node.x *= w / width;
      node.y *= h / height;
    }
    width = w;
    height = h;
    const dpr = Math.min(
      window.devicePixelRatio,
      smallDevice ? 1 : 1.6,
      Math.sqrt(3_000_000 / (w * h)),
    );
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paint = createScene(page, w, h, smallDevice);
    const count = Math.min(smallDevice ? 240 : 620, Math.max(90, Math.floor((w * h) / 2150)));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 0.35 + Math.random() ** 3 * 1.15,
      phase: Math.random() * Math.PI * 2,
      depth: 0.2 + Math.random() * 0.8,
    }));
    render(performance.now());
  }

  function line(a: Point, b: Point, opacity: number) {
    ctx.globalAlpha = clamp(opacity);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  function render(now: number, dt = 0) {
    if (!width || !height) return;
    const c = ctx;
    const t = elapsed / 1000;
    c.globalAlpha = 1;
    c.fillStyle = page === "photography" ? "#0d0b0c" : "#030511";
    c.fillRect(0, 0, width, height);
    const visibility = drawing ? 1 : Math.max(0.1, 1 - (scrollY / height) * 1.22);
    beat += (amplitude() - beat) * Math.min(1, dt * 7);
    if (visibility > 0.12) {
      paint(c, t, dt, still ? null : pointer, beat, quality);
    }
    if (!drawing) {
      c.globalAlpha = 1 - visibility * (page === "home" ? 1 : page === "about" ? 0.92 : 0.89);
      c.fillRect(0, 0, width, height);
      c.globalAlpha = 1;
    }
    c.fillStyle = "#e2ebff";
    for (const star of stars) {
      const phase = t * star.depth + star.phase;
      let x = star.x + 9 * Math.sin(0.31 * phase) + 3 * Math.cos(0.51 * phase);
      let y = star.y + 8 * Math.cos(0.28 * phase);
      if (pointer && !still) {
        const dx = pointer.x - x,
          dy = pointer.y - y;
        const pull = clamp(1 - Math.hypot(dx, dy) / 155) ** 2;
        x += star.depth * (pull * dx + (pointer.x / width - 0.5) * 12);
        y += star.depth * (pull * dy + (pointer.y / height - 0.5) * 8);
      }
      c.globalAlpha = (0.6 + 0.32 * Math.sin(phase)) * star.depth;
      if (star.size > 1.24) c.drawImage(light, x - 5, y - 5, 10, 10);
      c.beginPath();
      c.arc(x, y, star.size, 0, 2 * Math.PI);
      c.fill();
    }

    c.strokeStyle = "#beccff";
    c.lineWidth = 0.9;
    while (trail.length && now - trail[0].time > 340) trail.shift();
    for (let i = 1; i < trail.length; i++) {
      const point = trail[i];
      if (!point.start) line(trail[i - 1], point, 0.52 * (1 - (now - point.time) / 340));
    }
    if (!still) while (memory.length && now - memory[0].time > lifetime) memory.shift();
    for (let i = 0; i < memory.length; i++) {
      const point = memory[i];
      const alpha = still ? 1 : clamp(1 - (now - point.time) / lifetime);
      if (i && !point.start) line(memory[i - 1], point, alpha * (drawing ? 0.86 : 0.49));
      // A short secondary edge occasionally joins the path into a triangle.
      if (i > 1 && !point.start && !memory[i - 1].start && distance(point, memory[i - 2]) < 112) {
        line(memory[i - 2], point, alpha * 0.26);
      }
      c.globalAlpha = alpha;
      c.drawImage(light, point.x - 11, point.y - 11, 22, 22);
      c.beginPath();
      c.arc(point.x, point.y, 1.65, 0, 2 * Math.PI);
      c.fill();
    }
    c.globalAlpha = 1;
  }

  function tick(now: number) {
    const dt = now - last;
    const duration = now - previousTick;
    previousTick = now;
    if (mouse && pointer && follower && cursorDirty) {
      follower.x += (pointer.x - follower.x) * 0.21;
      follower.y += (pointer.y - follower.y) * 0.21;
      if (distance(follower, pointer) < 0.1) {
        follower = { ...pointer };
        cursorDirty = false;
      }
      cursor.style.transform = `translate3d(${follower.x}px,${follower.y}px,0)`;
      cursor.style.setProperty("--dx", pointer.x - follower.x + "px");
      cursor.style.setProperty("--dy", pointer.y - follower.y + "px");
    }
    const interval = now < activeUntil && !smallDevice && gap <= 32 ? 16 : gap;
    if (dt >= interval - 1) {
      elapsed += Math.min(dt, 60);
      if (duration > 38 && duration < 250 && ++slowFrames > 14) {
        quality = Math.max(0.42, quality * 0.76);
        gap = quality < 0.5 ? 55 : 34;
        slowFrames = 0;
      }
      last = now;
      render(now, Math.min(dt, 80) / 1000);
    }
    frame = requestAnimationFrame(tick);
  }
  function visibility() {
    cancelAnimationFrame(frame);
    if (!document.hidden && !still) frame = requestAnimationFrame(tick);
  }
  function remember(pos: Point, force = false) {
    const time = performance.now();
    const prev = memory[memory.length - 1];
    const separation = prev ? distance(pos, prev) : Infinity;
    if (!force && !newStroke && separation < (drawing ? 39 : 66)) return;
    const start = newStroke || (!drawing && (!prev || time - prev.time > 950 || separation > 220));
    // Snap to a nearby field particle when available, keeping hand-drawn lines precise.
    let node = pos;
    if (!drawing) node = stars.find((star) => distance(star, pos) < 32) ?? pos;
    memory.push({ x: node.x, y: node.y, time, start });
    if (memory.length > 72) memory.shift();
    newStroke = false;
    if (still) render(time);
  }
  function leave() {
    mouse = penDown = false;
    newStroke = true;
    pointer = follower = null;
    document.documentElement.classList.remove("has-cursor");
    cursor.hidden = true;
  }
  function move(e: PointerEvent) {
    const target = e.target instanceof Element ? e.target : null;
    if (!drawing && target?.closest("dialog, input, textarea, [contenteditable]")) return leave();
    mouse = e.pointerType === "mouse" && fine.matches && !drawing && !still;
    if (!mouse && !drawing && e.pointerType === "mouse") return;
    const pos = { x: e.clientX, y: e.clientY };
    if (mouse) {
      follower ??= { ...pos };
      cursorDirty = true;
      cursor.hidden = false;
      document.documentElement.classList.add("has-cursor");
      cursor.dataset.kind = target?.closest(".preview")
        ? "image"
        : target?.closest("button,.action,summary")
          ? "button"
          : target?.closest("a")
            ? "link"
            : "sky";
    }
    pointer = pos;
    activeUntil = performance.now() + 350;
    if (drawing && !penDown) return;
    if (!drawing && target?.closest("button,a,form,summary")) {
      newStroke = true;
      return;
    }
    if (!still) {
      trail.push({ ...pos, time: performance.now(), start: newStroke });
      if (trail.length > 34) trail.shift();
    }
    remember(pos);
  }
  function down(e: PointerEvent) {
    if (drawing) {
      canvas.setPointerCapture(e.pointerId);
      penDown = true;
      newStroke = false;
    }
    if (drawing || e.pointerType !== "mouse") move(e);
  }
  function up(e: PointerEvent) {
    if (drawing || e.pointerType !== "mouse") leave();
  }
  const area = drawing ? canvas : document.documentElement;
  const events = new AbortController();
  const opts = { signal: events.signal, passive: true };
  if (drawing || !still) {
    area.addEventListener("pointermove", move, opts);
    area.addEventListener("pointerdown", down, opts);
    area.addEventListener("pointerup", up, opts);
    area.addEventListener("pointercancel", leave, opts);
    area.addEventListener("pointerleave", leave, opts);
    window.addEventListener("blur", leave, opts);
    document.addEventListener("visibilitychange", visibility, opts);
  }
  if (still && !drawing) {
    let lastY = -1;
    window.addEventListener(
      "scroll",
      () => {
        const y = Math.min(3, Math.floor(scrollY / (height * 0.25)));
        if (y !== lastY) {
          lastY = y;
          render(performance.now());
        }
      },
      opts,
    );
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  visibility();
  return {
    add() {
      newStroke = false;
      remember(
        { x: width * (0.15 + Math.random() * 0.7), y: height * (0.25 + Math.random() * 0.46) },
        true,
      );
    },
    clear() {
      memory.length = trail.length = 0;
      render(performance.now());
    },
    snapshot() {
      return memory.map((p) => ({ ...p }));
    },
    restore(points: Trace[]) {
      memory.push(...points);
      render(performance.now());
    },
    stop() {
      leave();
      events.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
    },
  };
}
