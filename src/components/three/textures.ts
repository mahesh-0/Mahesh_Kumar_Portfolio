import * as THREE from "three";
import { projects, profile } from "../../data";

/**
 * Canvas-painted textures for the desk objects. Everything is drawn in code,
 * so the scene needs no image downloads and the text always matches data.ts.
 */
const SERIF = '"Instrument Serif", Georgia, serif';
const SANS = "Inter, system-ui, sans-serif";
const MONO = '"JetBrains Mono", ui-monospace, monospace';

type Painter = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function txt(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, font: string, color: string, align: CanvasTextAlign = "left") {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(s, x, y);
}

/** Makes a texture, then repaints once the web fonts have loaded. */
function makeTexture(w: number, h: number, paint: Painter) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    paint(ctx, w, h);
    tex.needsUpdate = true;
  };
  draw();
  Promise.all([
    document.fonts?.load(`400 64px ${SERIF}`),
    document.fonts?.load(`italic 400 64px ${SERIF}`),
    document.fonts?.load(`500 24px ${SANS}`),
    document.fonts?.load(`400 24px ${MONO}`),
  ]).then(draw, draw);
  return tex;
}

/** Desktop monitor: the "Selected work" screen. */
export function monitorTexture() {
  return makeTexture(1600, 960, (ctx, w, h) => {
    rr(ctx, 0, 0, w, h, 0, "#0e0e10");
    const g = ctx.createRadialGradient(w * 0.8, 0, 0, w * 0.8, 0, w * 0.7);
    g.addColorStop(0, "rgba(212,255,79,0.16)");
    g.addColorStop(1, "rgba(212,255,79,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // window chrome
    ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => {
      ctx.beginPath();
      ctx.arc(48 + i * 30, 46, 9, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });
    txt(ctx, "mahesh.dev / work", w / 2, 54, `400 24px ${MONO}`, "#8e8c87", "center");

    txt(ctx, "Selected", 80, 200, `400 110px ${SERIF}`, "#f2f0eb");
    ctx.font = `400 110px ${SERIF}`;
    txt(ctx, "work", 80 + ctx.measureText("Selected ").width, 200, `italic 400 110px ${SERIF}`, "#d4ff4f");
    txt(ctx, `${projects.length} products · web, iOS & Android`, 80, 255, `400 28px ${SANS}`, "#8e8c87");

    const cols = 2, gap = 32, tw = (w - 160 - gap) / cols, th = 260;
    projects.forEach((p, i) => {
      const x = 80 + (i % cols) * (tw + gap);
      const y = 310 + Math.floor(i / cols) * (th + gap);
      rr(ctx, x, y, tw, th, 28, "#18181b");
      const pg = ctx.createLinearGradient(x, y, x + tw, y + th);
      pg.addColorStop(0, p.accent + "33");
      pg.addColorStop(1, "#18181b00");
      rr(ctx, x, y, tw, th, 28, "transparent");
      ctx.fillStyle = pg;
      ctx.fill();
      txt(ctx, `${p.index} · ${p.kicker.toUpperCase()}`, x + 36, y + 58, `400 20px ${MONO}`, "#8e8c87");
      txt(ctx, `${p.title} ${p.titleItalic}`, x + 36, y + 140, `400 64px ${SERIF}`, "#f2f0eb");
      txt(ctx, p.platforms, x + 36, y + 200, `400 24px ${SANS}`, p.accent);
    });
  });
}

/** Laptop: an editor with a small "about me" object. */
export function laptopTexture() {
  const lines: [string, string][][] = [
    [["// ", "#5c6370"], ["about.ts", "#5c6370"]],
    [],
    [["export const ", "#c678dd"], ["engineer", "#e5c07b"], [" = {", "#abb2bf"]],
    [["  name", "#e06c75"], [": ", "#abb2bf"], [`"${profile.name}"`, "#98c379"], [",", "#abb2bf"]],
    [["  role", "#e06c75"], [": ", "#abb2bf"], [`"${profile.role}"`, "#98c379"], [",", "#abb2bf"]],
    [["  now", "#e06c75"], [": ", "#abb2bf"], ['"The Right Hand"', "#98c379"], [",", "#abb2bf"]],
    [["  before", "#e06c75"], [": ", "#abb2bf"], ['"Orotron"', "#98c379"], [",", "#abb2bf"]],
    [["  ships", "#e06c75"], [": [", "#abb2bf"], ['"web"', "#98c379"], [", ", "#abb2bf"], ['"iOS"', "#98c379"], [", ", "#abb2bf"], ['"Android"', "#98c379"], ["],", "#abb2bf"]],
    [["  stack", "#e06c75"], [": [", "#abb2bf"], ['"React"', "#98c379"], [", ", "#abb2bf"], ['"NestJS"', "#98c379"], [", ", "#abb2bf"], ['"Postgres"', "#98c379"], ["],", "#abb2bf"]],
    [["  available", "#e06c75"], [": ", "#abb2bf"], ["true", "#d19a66"], [",", "#abb2bf"]],
    [["};", "#abb2bf"]],
    [],
    [["engineer", "#e5c07b"], [".", "#abb2bf"], ["build", "#61afef"], ["(", "#abb2bf"], ["yourIdea", "#e06c75"], [");", "#abb2bf"]],
  ];
  return makeTexture(1280, 800, (ctx, w, h) => {
    rr(ctx, 0, 0, w, h, 0, "#1e2127");
    rr(ctx, 0, 0, w, 56, 0, "#16181d");
    rr(ctx, 0, 56, 220, h - 56, 0, "#1a1c21");
    ["experience.ts", "about.ts", "skills.ts", "contact.ts"].forEach((f, i) => {
      if (i === 1) rr(ctx, 0, 80 + i * 44, 220, 44, 0, "#2c313a");
      txt(ctx, f, 28, 110 + i * 44, `400 20px ${MONO}`, i === 1 ? "#f2f0eb" : "#7f848e");
    });
    rr(ctx, 220, 0, 200, 56, 0, "#1e2127");
    txt(ctx, "about.ts", 250, 36, `400 20px ${MONO}`, "#f2f0eb");
    lines.forEach((parts, i) => {
      const y = 120 + i * 46;
      txt(ctx, String(i + 1).padStart(2, " "), 250, y, `400 22px ${MONO}`, "#4b5263");
      let x = 310;
      ctx.font = `400 24px ${MONO}`;
      parts.forEach(([s, c]) => {
        txt(ctx, s, x, y, `400 24px ${MONO}`, c);
        x += ctx.measureText(s).width;
      });
    });
    // cursor
    rr(ctx, 312 + 470, 120 + 12 * 46 - 22, 3, 28, 0, "#d4ff4f");
  });
}

/** Hardcover cover for the skills book. */
export function bookCoverTexture() {
  return makeTexture(700, 960, (ctx, w, h) => {
    rr(ctx, 0, 0, w, h, 0, "#1d3326");
    // cloth texture
    for (let i = 0; i < 3000; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.03})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    ctx.strokeStyle = "#c9a96e";
    ctx.lineWidth = 3;
    ctx.strokeRect(50, 50, w - 100, h - 100);
    ctx.lineWidth = 1;
    ctx.strokeRect(64, 64, w - 128, h - 128);
    txt(ctx, "THE", w / 2, 300, `500 28px ${SANS}`, "#c9a96e", "center");
    txt(ctx, "Skills", w / 2, 430, `italic 400 150px ${SERIF}`, "#e8d5a8", "center");
    txt(ctx, "Book", w / 2, 560, `400 120px ${SERIF}`, "#e8d5a8", "center");
    txt(ctx, "VOL. I · M. K. NALLURI", w / 2, 760, `500 24px ${SANS}`, "#c9a96e", "center");
  });
}

/** Envelope / letter: the contact object. */
export function letterTexture() {
  return makeTexture(900, 600, (ctx, w, h) => {
    rr(ctx, 0, 0, w, h, 0, "#efe9dc");
    ctx.strokeStyle = "rgba(0,0,0,0.08)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w / 2, h * 0.55);
    ctx.lineTo(w, 0);
    ctx.stroke();
    // wax seal
    ctx.beginPath();
    ctx.arc(w / 2, h * 0.55, 54, 0, Math.PI * 2);
    ctx.fillStyle = "#a5352b";
    ctx.fill();
    txt(ctx, "M", w / 2, h * 0.55 + 22, `italic 400 64px ${SERIF}`, "#f3c6b8", "center");
    txt(ctx, "Let's build it together", w / 2, h - 110, `italic 400 64px ${SERIF}`, "#1a1a1a", "center");
    txt(ctx, "HIRE ME · REPLY IN 24H", w / 2, h - 55, `500 22px ${SANS}`, "#6a6862", "center");
  });
}

/** Framed poster on the wall: résumé. */
export function posterTexture() {
  return makeTexture(600, 800, (ctx, w, h) => {
    rr(ctx, 0, 0, w, h, 0, "#f2f0eb");
    txt(ctx, "RÉSUMÉ", 60, 110, `500 26px ${SANS}`, "#6a6862");
    txt(ctx, "Mahesh", 60, 250, `400 120px ${SERIF}`, "#111");
    txt(ctx, "Kumar", 60, 360, `italic 400 120px ${SERIF}`, "#111");
    txt(ctx, "Nalluri.", 60, 470, `400 120px ${SERIF}`, "#111");
    ctx.fillStyle = "#d4ff4f";
    ctx.fillRect(60, 530, 120, 10);
    ["Software Engineer", "Bengaluru, India", "2024 — now"].forEach((s, i) =>
      txt(ctx, s, 60, 610 + i * 44, `400 28px ${SANS}`, "#444"),
    );
  });
}

/** Sticky note. */
export function stickyTexture(text: string, color: string) {
  return makeTexture(300, 300, (ctx, w, h) => {
    rr(ctx, 0, 0, w, h, 0, color);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(-0.04);
    text.split("\n").forEach((l, i, a) => txt(ctx, l, 0, (i - (a.length - 1) / 2) * 52 + 18, `italic 400 52px ${SERIF}`, "#222", "center"));
    ctx.restore();
  });
}
