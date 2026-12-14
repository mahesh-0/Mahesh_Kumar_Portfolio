import * as THREE from "three";

/**
 * Paints the booking-app UI onto a canvas used as the 3D phone's screen texture.
 * Redrawn every few seconds so the slot selection and live token number change.
 */
const W = 580;
const H = 1200;
const slots = ["10:00", "10:30", "11:15", "12:00", "16:30", "17:00"];
const ACCENT = "#D4FF4F";
const SERIF = '"Instrument Serif", Georgia, serif';
const SANS = 'Inter, system-ui, sans-serif';

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function text(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, font: string, color: string, align: CanvasTextAlign = "left") {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(s, x, y);
}

function draw(ctx: CanvasRenderingContext2D, step: number) {
  const active = step % slots.length;
  const token = 12 + (step % 7);

  ctx.clearRect(0, 0, W, H);
  rr(ctx, 0, 0, W, H, 0, "#F6F5F1");

  // Status bar + dynamic island
  text(ctx, "9:41", 56, 62, `600 26px ${SANS}`, "#111");
  rr(ctx, W / 2 - 92, 28, 184, 52, 26, "#0B0B0C");
  rr(ctx, W - 110, 42, 50, 22, 6, "#111");

  // Header
  const x0 = 44;
  text(ctx, "Good morning", x0, 160, `400 24px ${SANS}`, "#6A6862");
  text(ctx, "Book a doctor", x0, 222, `400 60px ${SERIF}`, "#111");
  const g = ctx.createLinearGradient(W - 124, 130, W - 44, 210);
  g.addColorStop(0, ACCENT);
  g.addColorStop(1, "#5E7A12");
  ctx.beginPath();
  ctx.arc(W - 84, 170, 40, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();

  // Category chips
  let cx = x0;
  ["Cardiology", "Scans", "ENT", "Ortho"].forEach((c, i) => {
    ctx.font = `500 22px ${SANS}`;
    const w = ctx.measureText(c).width + 44;
    rr(ctx, cx, 268, w, 54, 27, i === 0 ? "#111" : "#E7E5DF");
    text(ctx, c, cx + w / 2, 303, `500 22px ${SANS}`, i === 0 ? "#fff" : "#111", "center");
    cx += w + 12;
  });

  // Doctor card with slots
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.08)";
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 12;
  rr(ctx, x0, 356, W - 88, 330, 40, "#fff");
  ctx.restore();
  ctx.beginPath();
  ctx.arc(x0 + 64, 430, 36, 0, Math.PI * 2);
  ctx.fillStyle = "#E7E5DF";
  ctx.fill();
  text(ctx, "Cardiology OPD", x0 + 120, 424, `600 27px ${SANS}`, "#111");
  text(ctx, `Today · ${slots.length} slots open`, x0 + 120, 458, `400 22px ${SANS}`, "#6A6862");
  const sw = (W - 88 - 56 - 24) / 3;
  slots.forEach((s, i) => {
    const sx = x0 + 28 + (i % 3) * (sw + 12);
    const sy = 504 + Math.floor(i / 3) * 84;
    const on = i === active;
    rr(ctx, sx, sy, sw, 70, 22, on ? "#111" : "#F0EFEA");
    text(ctx, s, sx + sw / 2, sy + 44, `500 24px ${SANS}`, on ? ACCENT : "#111", "center");
  });

  // Live queue card
  rr(ctx, x0, 716, W - 88, 220, 40, "#111");
  text(ctx, "Live queue", x0 + 32, 770, `400 22px ${SANS}`, "#A9A7A1");
  ctx.beginPath();
  ctx.arc(W - 200, 763, 7, 0, Math.PI * 2);
  ctx.fillStyle = "#3BB54A";
  ctx.fill();
  text(ctx, "Real-time", W - 76, 770, `400 22px ${SANS}`, "#A9A7A1", "right");
  text(ctx, `Token #${token}`, x0 + 32, 852, `400 70px ${SERIF}`, "#fff");
  rr(ctx, x0 + 32, 888, W - 152, 14, 7, "rgba(255,255,255,0.12)");
  rr(ctx, x0 + 32, 888, (W - 152) * ((token - 11) / 8), 14, 7, ACCENT);

  // CTA + home indicator
  rr(ctx, x0, 1040, W - 88, 96, 32, ACCENT);
  text(ctx, "Confirm booking", W / 2, 1099, `600 28px ${SANS}`, "#111", "center");
  rr(ctx, W / 2 - 80, 1166, 160, 8, 4, "#111");
}

export function createScreenTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  let step = 1;
  const paint = () => {
    draw(ctx, step);
    texture.needsUpdate = true;
  };
  paint();
  // Repaint once web fonts are ready so the serif headline renders correctly.
  document.fonts?.ready.then(paint);
  const id = window.setInterval(() => {
    step++;
    paint();
  }, 2200);

  return { texture, dispose: () => { window.clearInterval(id); texture.dispose(); } };
}
