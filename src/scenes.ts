import type { Page } from "./data/pages";

type Point = { x: number; y: number };
const tau = Math.PI * 2;
const random = Math.random;
const spread = () => random() + random() + random() - 1.5;

// Small reusable falloff sprites give the dust depth without a blur pass over the screen.
function glow(color: string) {
  const stamp = document.createElement("canvas");
  stamp.width = stamp.height = 96;
  const c = stamp.getContext("2d")!;
  const g = c.createRadialGradient(48, 48, 0, 48, 48, 48);
  for (const [offset, alpha] of [
    [0, 1],
    [0.12, 0.7],
    [0.32, 0.32],
    [0.65, 0.065],
    [1, 0],
  ]) {
    g.addColorStop(
      offset,
      color +
        Math.round(alpha * 255)
          .toString(16)
          .padStart(2, "0"),
    );
  }
  c.fillStyle = g;
  c.fillRect(0, 0, 96, 96);
  return stamp;
}

const colors = {
  home: ["#584bff", "#628dff", "#ad76ff", "#f6a9e9", "#a5dcff", "#fff0e7"],
  work: ["#335dbe", "#4b9aff", "#67d9ff", "#ccfeff"],
  about: ["#8260fc", "#ad86ff", "#edacff", "#ffe6fa"],
  photography: ["#a6532d", "#ed994a", "#ffcb84", "#ffe2b1"],
  contact: ["#09677c", "#148e99", "#62fbdc", "#97faff"],
};

export function createScene(page: Page, w: number, h: number, lowPower: boolean) {
  const portrait = w <= 680;
  const palette = colors[page];
  const sprites = palette.map(glow);
  const scale = Math.min(w, h);
  const density = Math.min(1, Math.max(0.42, (w * h) / 1050000)) * (lowPower ? 0.6 : 1);
  const count = Math.round((page === "home" ? 18800 : 7550) * density);
  const stars = Array.from({ length: count }, (_, i) => {
    // Two dominant winding arms, scattered satellite clusters and a diffuse stellar halo.
    const r = 0.015 + random() ** 0.84 * 1.1;
    const diffuse = random() < 0.22;
    const arm = (i % 2) * Math.PI + (random() < 0.14 ? 0.78 : 0);
    const scatter = diffuse ? random() * tau : spread() * 0.29 + 0.06 * Math.sin(r * 38 + arm);
    const color =
      r < 0.16
        ? random() < 0.36
          ? 5
          : 3
        : r < 0.49
          ? random() < 0.56
            ? 2
            : random() < 0.55
              ? 3
              : 1
          : random() < 0.34
            ? 4
            : Math.floor(random() * 3);
    return {
      r,
      angle: arm - 3.85 * Math.log(0.24 + r) + scatter,
      phase: random() * tau,
      z: spread() * (diffuse ? 0.12 : 0.029),
      speed: 0.095 + random() * 0.06,
      size: 0.62 + random() ** 5 * 1.33,
      alpha:
        (0.25 + random() * 0.74) *
        Math.max(0.015, Math.min(1, (1.13 - r) * 2.4)) *
        (diffuse ? 0.57 : 1),
      color: page === "home" ? color : i % palette.length,
      dx: 0,
      dy: 0,
    };
  });

  let timeX = 0,
    timeY = 0;
  function paint(
    c: CanvasRenderingContext2D,
    t: number,
    dt: number,
    pointer: Point | null,
    beat: number,
    quality: number,
  ) {
    const follow = 1 - Math.exp(-dt * 4);
    timeX += ((pointer ? pointer.x / w - 0.5 : 0) - timeX) * follow;
    timeY += ((pointer ? pointer.y / h - 0.5 : 0) - timeY) * follow;
    const centerX = w * (portrait ? 0.54 : 0.755) + timeX * scale * 0.072;
    const centerY =
      (portrait ? Math.max(h * 0.7, Math.min(588, h - 0.17 * scale)) : h * 0.51) +
      timeY * scale * 0.064;
    const radius = portrait ? Math.min(w * 0.63, h * 0.36) : Math.min(w * 0.39, h * 0.68);
    const tilt = -0.47 + 0.06 * Math.sin(t * 0.23) + timeX * 0.23;
    const sin = Math.sin(tilt),
      cos = Math.cos(tilt);
    const flatten = 0.59 + 0.07 * Math.sin(t * 0.31) + timeY * 0.24;
    const pullRadius = Math.min(170, scale * 0.27);
    const step = 1 - Math.exp(-dt * 8);
    const total = Math.floor(count * quality);
    const dust = Math.floor(total * 0.075);
    const light = 1 + beat * 0.23;
    c.save();
    c.globalCompositeOperation = "lighter";
    if (page !== "home") {
      const [x, y] =
        page === "about"
          ? [0.78, 0.24]
          : page === "contact"
            ? [0.37, 0.83]
            : page === "work"
              ? [0.77, 0.26]
              : [0.5, 0.29];
      c.globalAlpha = 0.18 * light;
      c.drawImage(
        sprites[0],
        w * x - scale * 0.84,
        h * y - scale * 0.62,
        scale * 1.68,
        scale * 1.24,
      );
    }
    if (page === "home") {
      c.save();
      c.translate(centerX, centerY);
      c.rotate(tilt);
      c.scale(1, flatten);
      c.globalAlpha = 0.3 * light;
      c.drawImage(sprites[0], -radius, -radius, radius * 2, radius * 2);
      c.globalAlpha = 0.37 * light;
      c.drawImage(sprites[2], -radius * 0.58, -radius * 0.58, radius * 1.16, radius * 1.16);
      c.restore();
    }

    for (let i = 0; i < total; i++) {
      const p = stars[i];
      const { r, phase } = p;
      let x = 0,
        y = 0,
        alpha = p.alpha;
      switch (page) {
        case "home": {
          // Differential rotation with a small independent oscillation keeps the arms coherent.
          const a =
            p.angle +
            t * 0.18 +
            0.2 * Math.sin(t * 0.28 + r * 4) +
            0.078 * Math.sin(t * p.speed * 3 + phase);
          const distance = radius * r * (1 + 0.019 * Math.sin(t * 0.49 + phase) + 0.022 * beat);
          const u = Math.cos(a) * distance;
          const v = Math.sin(a) * distance * flatten + radius * p.z;
          x = centerX + u * cos - v * sin;
          y = centerY + u * sin + v * cos;
          break;
        }
        case "work": {
          // A rolling point mesh that passes behind the project index.
          const row = i % 32,
            col = Math.floor(i / 32);
          const u = col / Math.ceil(total / 32),
            v = row / 31;
          x = w * (u * 1.13 - 0.06);
          y =
            h *
            (0.29 +
              0.21 * v +
              0.1 * Math.sin(u * 6.2 + v * 2.6 + t * 0.68) +
              0.061 * Math.cos(u * 11.1 - t * 0.51 + v) +
              0.072 * Math.sin(v * 4 + t * 0.5) -
              0.126 * u);
          alpha = (0.14 + 0.69 * u) * Math.sin(v * Math.PI) ** 0.47;
          break;
        }
        case "about": {
          // A tilted globe with moving meridians.
          const latitude = Math.asin((2 * (i % 52)) / 51 - 1);
          const angle = Math.floor(i / 52) * 2.39996 + t * 0.24;
          const size = scale * (portrait ? 0.38 : 0.25) * (1 + beat * 0.025);
          const u = size * Math.cos(latitude) * Math.cos(angle),
            v = size * Math.sin(latitude);
          x = w * (portrait ? 0.95 : 0.77) + u * 0.94 - v * 0.34;
          y = h * (portrait ? 0.22 : 0.248) + u * 0.34 + v * 0.94;
          alpha =
            (0.59 + 0.39 * Math.sin(angle)) *
            (0.3 + 0.68 * Math.cos(latitude)) *
            Math.max(0.18, Math.min(1, (0.51 - y / h) * 7));
          break;
        }
        case "photography": {
          // Eight swept vanes, like the overlapping leaves of a camera iris.
          const u = (r - 0.015) / 1.1;
          const a = ((i % 8) * tau) / 8 + 0.94 * u + 0.23 * Math.sin(t * 0.29) + p.z * 0.85;
          const d = scale * (0.38 + u * 0.67 + 0.035 * Math.sin(t * 0.4));
          x = w * 0.5 + Math.cos(a) * d;
          y = h * 0.34 + Math.sin(a) * d;
          alpha = 0.15 + 0.47 * Math.sin(Math.PI * u);
          break;
        }
        case "contact": {
          // Expanding, slightly offset ripples of teal light.
          const cycle = (((i % 9) + t * 0.44) / 9) % 1;
          const a = phase + t * p.speed;
          const d = (cycle + 0.024 * Math.sin(a * 4 + t) + p.z * 0.086) * scale * 0.72;
          x = w * (portrait ? 0.78 : 0.37) + Math.cos(a) * d;
          y = h * (portrait ? 0.63 : 0.8) + Math.sin(a) * d * 0.43 - 0.19 * Math.cos(a) * d;
          alpha = (0.21 + 0.72 * (0.5 + 0.5 * Math.sin(phase * 73))) * Math.sin(cycle * Math.PI);
          break;
        }
      }
      // Displace each star locally with a tangential force, then let it ease back into orbit.
      let fx = 0,
        fy = 0,
        impact = 0;
      if (pointer) {
        const dx = x - pointer.x,
          dy = y - pointer.y;
        const falloff = 1 - (dx * dx + dy * dy) / (pullRadius * pullRadius);
        if (falloff > 0) {
          impact = falloff * falloff;
          fx = (0.72 * dx - dy) * impact;
          fy = (0.72 * dy + dx) * impact;
        }
      }
      p.dx += (fx - p.dx) * step;
      p.dy += (fy - p.dy) * step;
      x += p.dx;
      y += p.dy;
      if (x < -80 || x > w + 80 || y < -80 || y > h + 80) continue;
      const sprite = sprites[p.color];
      if (page === "home" && i < dust) {
        const size = radius * (0.045 + p.size * 0.058);
        c.globalAlpha = Math.min(
          0.65,
          (alpha * 0.18 * light * Math.min(1, r * 3) ** 2) / (density * quality),
        );
        c.drawImage(sprite, x - size / 2, y - size / 2, size, size);
      }
      const size =
        p.size * (portrait ? 0.85 : 1) * (1 + 0.4 * impact) * (page === "home" ? 1.06 : 1.54);
      c.globalAlpha = Math.min(
        1,
        alpha *
          (0.89 + 0.11 * Math.sin(t * 1.23 + phase)) *
          light *
          (page === "home" ? Math.min(1.38, 0.24 + r * 5) : 1.6) +
          0.47 * impact,
      );
      c.fillStyle = palette[p.color];
      c.fillRect(x - size * 0.5, y - size * 0.5, size, size);
      if (i % 51 === 0 || (impact > 0.12 && i % 6 === 0)) {
        const diameter = 4 + size * 4;
        c.drawImage(sprite, x - diameter / 2, y - diameter / 2, diameter, diameter);
        if (i % 255 === 0) {
          c.fillStyle = "#fff";
          c.fillRect(x - 0.5, y - 3.5, 1, 7);
          c.fillRect(x - 3.5, y - 0.5, 7, 1);
        }
      }
    }
    if (page === "home") {
      c.translate(centerX, centerY);
      c.rotate(tilt);
      c.scale(1, 0.67);
      for (const [color, ratio, strength] of [
        [3, 0.65, 0.46],
        [3, 0.32, 0.55],
        [5, 0.18, 0.88],
        [5, 0.07, 0.97],
      ]) {
        const s = radius * ratio * light;
        c.globalAlpha = strength;
        c.drawImage(sprites[color], -s / 2, -s / 2, s, s);
      }
    }
    c.restore();
  }
  return paint;
}
