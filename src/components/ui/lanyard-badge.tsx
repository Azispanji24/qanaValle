'use client';

import * as React from 'react';

/**
 * Lanyard Badge — an event/studio badge hanging from a patterned lanyard.
 *
 * Two strands come down from above the frame and meet at a side-release
 * buckle; a short strap and a ring hold the card. The strap is a verlet rope
 * drawn as a textured ribbon on a 2D canvas. The card is real HTML turned in 3D
 * with CSS so both faces can hold custom React content.
 */

export interface LanyardBadgeProps {
  /** Card front. Replaces the built-in front entirely. */
  front?: React.ReactNode;
  /** Card back. Replaces the built-in back entirely. */
  back?: React.ReactNode;
  /** Built-in front: the event title. */
  title?: string;
  /** Built-in front: the line under the title. */
  subtitle?: string;
  /** Built-in back: the wearer's name. */
  name?: string;
  /** Built-in back: the wearer's role. */
  role?: string;
  /** Script/primary line printed along the strap. */
  strapText?: string;
  /** Condensed label printed along the strap, between primary lines. */
  strapLabel?: string;
  /** Strap colour, #rrggbb. */
  strapColor?: string;
  /** Ornament and print colour, on the strap and the built-in card. */
  inkColor?: string;
  /** Built-in card stock colour. */
  cardColor?: string;
  /** Show the "Show back / Show front" button in the corner. */
  flipButton?: boolean;
  /** Flip button labels for bilingual support. */
  flipLabels?: {
    showFront: string;
    showBack: string;
  };
  /** Card width in px. Height follows at ~1.48:1, strap width at ~1/9. */
  cardWidth?: number;
  /** Root height. A definite length (e.g. "560px" or "100%"). */
  height?: string;
  /** Extra root class names. */
  className?: string;
}

// #region physics
type Pt = { x: number; y: number; px: number; py: number; w: number };
type Link = [number, number, number];
type Spin = { a: number; v: number };

/** Verlet step. `w` is inverse mass; 0 pins a point in place. */
function integrate(pts: Pt[], dt: number, gravity: number, damping: number) {
  for (const p of pts) {
    if (!p.w) continue;
    const vx = (p.x - p.px) * damping;
    const vy = (p.y - p.py) * damping;
    p.px = p.x;
    p.py = p.y;
    p.x += vx;
    p.y += vy + gravity * dt * dt;
  }
}

/** Relax distance constraints, heavier points moving less. */
function solve(pts: Pt[], links: Link[], iterations: number) {
  for (let k = 0; k < iterations; k++) {
    for (const [i, j, rest] of links) {
      const a = pts[i];
      const b = pts[j];
      const ws = a.w + b.w;
      if (!ws) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 1e-6;
      const f = (d - rest) / (d * ws);
      a.x += dx * f * a.w;
      a.y += dy * f * a.w;
      b.x -= dx * f * b.w;
      b.y -= dy * f * b.w;
    }
  }
}

/**
 * The card's turn on the ring. The strap's own twist is the spring pulling it
 * back to `target`; `drive` is whatever is twisting it right now.
 */
function spinStep(s: Spin, target: number, dt: number, drive: number) {
  s.v += (-(s.a - target) * 18 - s.v * 3.2 + drive) * dt;
  s.a += s.v * dt;
}

/** How far the card swings from hanging straight down, in radians. Right is positive. */
function swingAngle(top: Pt, bottom: Pt) {
  return Math.atan2(bottom.x - top.x, bottom.y - top.y);
}
// #endregion

const DISPLAY = '"Anton", "Space Grotesk", "Arial Narrow", Impact, sans-serif';

/** Geometric Qanavalle emblem ornament on the woven strap. */
function drawEmblem(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineWidth = Math.max(1.2, r * 0.14);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(r * 0.25, r * 0.25);
  ctx.lineTo(r * 0.78, r * 0.78);
  ctx.stroke();
  ctx.restore();
}

/**
 * The printed strap, `length` css px long, laid out along the canvas height so
 * each rope segment can crop its own slice. Returns a canvas in device px.
 */
function makeStrap(
  length: number,
  width: number,
  dpr: number,
  opts: { color: string; ink: string; text: string; label: string; plain?: boolean }
) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(width * dpr));
  c.height = Math.max(1, Math.round(length * dpr));
  const ctx = c.getContext('2d')!;
  // strap space: x runs down the strap, y runs across it
  ctx.setTransform(0, dpr, -dpr, 0, c.width, 0);
  ctx.fillStyle = opts.color;
  ctx.fillRect(0, 0, length, width);
  ctx.strokeStyle = ctx.fillStyle = opts.ink;

  if (!opts.plain) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, length, width);
    ctx.clip();
    ctx.textBaseline = 'middle';
    const primaryFont = `700 ${Math.round(width * 0.56)}px ${DISPLAY}`;
    const labelFont = `700 ${Math.round(width * 0.34)}px "JetBrains Mono", monospace`;
    ctx.font = primaryFont;
    const primaryW = ctx.measureText(opts.text).width;
    ctx.font = labelFont;
    const labelW = opts.label ? ctx.measureText(opts.label).width : 0;
    const gap = width * 0.75;
    let x = width * 0.5;

    while (x < length) {
      ctx.globalAlpha = 0.85;
      drawEmblem(ctx, x + width * 0.45, width * 0.5, width * 0.44);
      x += width * 1.35;

      ctx.globalAlpha = 1;
      ctx.font = primaryFont;
      ctx.fillText(opts.text, x, width * 0.52);
      x += primaryW + gap;

      if (opts.label) {
        ctx.globalAlpha = 0.78;
        ctx.font = labelFont;
        ctx.fillText(`// ${opts.label}`, x, width * 0.52);
        x += labelW + ctx.measureText('// ').width + gap;
      }
    }
    ctx.restore();
  }

  // woven edge stitching highlight
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 1.5);
  ctx.lineTo(length, 1.5);
  ctx.moveTo(0, width - 1.5);
  ctx.lineTo(length, width - 1.5);
  ctx.stroke();
  return c;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const h = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);
  return reduced;
}

export default function LanyardBadge({
  front,
  back,
  title = 'QANAVALLE',
  subtitle = 'DIGITAL CREATIVE STUDIO',
  name = 'STUDIO PASS',
  role = 'IDEAS MADE VISIBLE',
  strapText = 'QANAVALLE',
  strapLabel = 'STUDIO',
  strapColor = '#111111',
  inkColor = '#F5E900',
  cardColor = '#F4F0E8',
  flipButton = true,
  flipLabels = { showFront: 'FRONT', showBack: 'BACK' },
  cardWidth = 230,
  height = '100%',
  className = '',
}: LanyardBadgeProps) {
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const cardRef = React.useRef<HTMLDivElement | null>(null);
  const innerRef = React.useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const flipRef = React.useRef<() => void>(() => {});
  const [showBack, setShowBack] = React.useState(false);
  const backRef = React.useRef(showBack);

  React.useEffect(() => {
    backRef.current = showBack;
  }, [showBack]);

  const cw = cardWidth;
  const ch = Math.round(cardWidth * 1.48);
  const ringR = Math.max(7, Math.round(cw * 0.038));
  const clipH = Math.round(cw * 0.095);

  const look = React.useRef({ strapText, strapLabel, strapColor, inkColor });
  React.useEffect(() => {
    look.current = { strapText, strapLabel, strapColor, inkColor };
  }, [strapText, strapLabel, strapColor, inkColor]);
  const lookKey = [strapText, strapLabel, strapColor, inkColor].join('|');

  React.useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const card = cardRef.current;
    const inner = innerRef.current;
    const ctx = canvas?.getContext('2d');
    if (!root || !canvas || !card || !inner || !ctx) return;

    const sw = Math.max(18, Math.round(cw * 0.11)); // strap width
    const lowLen = sw * 2.0; // buckle to ring
    const arm = ringR * 2 + clipH + ch * 0.55; // ring to the card's centre of mass
    const N = 14;

    let pts: Pt[] = [];
    let links: Link[] = [];
    let left: number[] = [];
    let right: number[] = [];
    let low: number[] = [];
    let iB = 0;
    let iT = 0;
    let iC = 0;
    let strandRest = 1;
    let dpr = 1;
    let W = 1;
    let H = 1;
    let strapTex: HTMLCanvasElement | null = null;
    let plainTex: HTMLCanvasElement | null = null;
    const spin: Spin = { a: 0, v: 0 };
    let spinTarget = backRef.current ? Math.PI : 0;
    spin.a = spinTarget;

    const add = (x: number, y: number, w: number) => {
      pts.push({ x, y, px: x, py: y, w });
      return pts.length - 1;
    };
    const strand = (from: number, to: number, n: number, slack: number) => {
      const a = pts[from];
      const b = pts[to];
      const rest = (Math.hypot(b.x - a.x, b.y - a.y) * slack) / n;
      const ids = [from];
      for (let i = 1; i < n; i++) {
        ids.push(add(a.x + ((b.x - a.x) * i) / n, a.y + ((b.y - a.y) * i) / n, 1));
      }
      ids.push(to);
      for (let i = 0; i < n; i++) links.push([ids[i], ids[i + 1], rest]);
      return { ids, rest };
    };

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, root.clientWidth);
      H = Math.max(1, root.clientHeight);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);

      pts = [];
      links = [];
      const cx = W / 2;
      const spread = Math.min(W * 0.24, cw * 0.56);
      const top = -sw * 1.4;
      const totalBadgeH = lowLen + ringR * 2 + clipH + ch;
      const bY = Math.max(24, Math.min(H * 0.22, H - totalBadgeH - 18));

      const aL = add(cx - spread, top, 0);
      iB = add(cx, bY, 1.4);
      const l = strand(aL, iB, N, 1.02);
      const aR = add(cx + spread, top, 0);
      const r = strand(aR, iB, N, 1.02);
      iT = add(cx, bY + lowLen, 0.8);
      const lo = strand(iB, iT, 3, 1);
      iC = add(cx, bY + lowLen + arm, 0.25);
      links.push([iT, iC, arm]);
      left = l.ids;
      right = r.ids;
      low = lo.ids;
      strandRest = l.rest;

      const c = look.current;
      const opts = {
        color: c.strapColor,
        ink: c.inkColor,
        text: c.strapText,
        label: c.strapLabel,
      };
      strapTex = makeStrap(strandRest * N + 4, sw, dpr, opts);
      plainTex = makeStrap(lowLen + 4, sw * 0.8, dpr, { ...opts, plain: true });

      if (reduced) {
        for (let i = 0; i < 900; i++) {
          integrate(pts, STEP, GRAVITY, 0.98);
          solve(pts, links, ITER);
        }
      } else {
        pts[iC].x += cw * 0.32;
        pts[iC].px = pts[iC].x - 1.5;
        spin.v = 3.6;
      }
    };

    const STEP = 1 / 120;
    const GRAVITY = 2400;
    const ITER = 18;

    const ribbon = (
      ids: number[],
      tex: HTMLCanvasElement,
      rest: number,
      light: number
    ) => {
      const Wt = tex.width;
      for (let i = 0; i < ids.length - 1; i++) {
        const a = pts[ids[i]];
        const b = pts[ids[i + 1]];
        const dx = (b.x - a.x) * dpr;
        const dy = (b.y - a.y) * dpr;
        const len = Math.hypot(dx, dy) || 1e-6;
        const tx = dx / len;
        const ty = dy / len;
        const nx = ty;
        const ny = -tx;
        const v0 = i * rest * dpr;
        const dv = rest * dpr;
        const k = len / dv;
        ctx.setTransform(
          nx,
          ny,
          tx * k,
          ty * k,
          a.x * dpr - (nx * Wt) / 2 - tx * k * v0,
          a.y * dpr - (ny * Wt) / 2 - ty * k * v0
        );
        const src = Math.min(dv + 1.5, tex.height - v0);
        if (src > 0) ctx.drawImage(tex, 0, v0, Wt, src, 0, v0, Wt, src);
        const shade = 0.22 * (1 - Math.max(0, nx * light));
        ctx.fillStyle = `rgba(0,0,0,${shade.toFixed(3)})`;
        ctx.fillRect(0, v0, Wt, dv + 1);
      }
    };

    const metal = (x0: number, y0: number, x1: number, y1: number) => {
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, '#f4efe4');
      g.addColorStop(0.45, '#b9b0a0');
      g.addColorStop(0.55, '#8f8778');
      g.addColorStop(1, '#ece6da');
      return g;
    };

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!strapTex || !plainTex) return;
      ctx.imageSmoothingEnabled = true;
      ribbon(left, strapTex, strandRest, -1);
      ribbon(right, strapTex, strandRest, 1);
      ribbon(low, plainTex, lowLen / 3, 0);

      const B = pts[iB];
      const T = pts[iT];
      const ang = Math.atan2(T.x - B.x, T.y - B.y);
      const u = sw / 20;
      ctx.setTransform(dpr, 0, 0, dpr, B.x * dpr, B.y * dpr);
      ctx.rotate(-ang);
      ctx.shadowColor = 'rgba(0,0,0,0.35)';
      ctx.shadowBlur = 6 * dpr;
      ctx.shadowOffsetY = 2 * dpr;
      ctx.fillStyle = metal(-16 * u, 0, 16 * u, 0);
      ctx.beginPath();
      ctx.roundRect(-15 * u, -14 * u, 30 * u, 17 * u, 3 * u);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(-11 * u, 1 * u, 22 * u, 15 * u, [2 * u, 2 * u, 6 * u, 6 * u]);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.fillStyle = 'rgba(20,20,20,0.6)';
      ctx.fillRect(-10 * u, -9 * u, 20 * u, 2.2 * u);
      ctx.fillRect(-5 * u, 6 * u, 10 * u, 3 * u);
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 0.8 * u;
      ctx.beginPath();
      ctx.moveTo(-13 * u, -12.5 * u);
      ctx.lineTo(13 * u, -12.5 * u);
      ctx.stroke();

      // split ring
      ctx.setTransform(dpr, 0, 0, dpr, T.x * dpr, (T.y + ringR * 0.8) * dpr);
      ctx.lineWidth = Math.max(2.5, ringR * 0.38);
      ctx.strokeStyle = metal(-ringR, -ringR, ringR, ringR);
      ctx.beginPath();
      ctx.arc(0, 0, ringR, 0, Math.PI * 2);
      ctx.stroke();
    };

    const place = () => {
      const T = pts[iT];
      const C = pts[iC];
      const swing = swingAngle(T, C);
      card.style.transform = `translate3d(${(T.x - cw / 2).toFixed(2)}px,${(T.y + ringR).toFixed(2)}px,0) rotate(${(-swing).toFixed(4)}rad)`;
      inner.style.transform = `perspective(1100px) rotateY(${spin.a.toFixed(4)}rad)`;
      const edge = 1 - Math.abs(Math.cos(spin.a));
      inner.style.setProperty('--lyd-dim', (edge * 0.45).toFixed(3));
      inner.style.setProperty(
        '--lyd-shine',
        `${(50 + Math.sin(spin.a) * 70 + swing * 90).toFixed(1)}%`
      );
    };

    type Drag = {
      id: number;
      ox: number;
      oy: number;
      tx: number;
      ty: number;
      sx: number;
      sy: number;
      moved: boolean;
    };
    let drag: Drag | null = null;
    const local = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const flip = () => {
      spinTarget = spinTarget === 0 ? Math.PI : 0;
      setShowBack(spinTarget !== 0);
    };
    flipRef.current = flip;
    const onDown = (e: PointerEvent) => {
      if (e.button > 0) return;
      const [x, y] = local(e);
      const T = pts[iT];
      drag = {
        id: e.pointerId,
        ox: T.x - x,
        oy: T.y - y,
        tx: T.x,
        ty: T.y,
        sx: x,
        sy: y,
        moved: false,
      };
      pts[iT].w = 0;
      card.setPointerCapture(e.pointerId);
      card.style.cursor = 'grabbing';
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const [x, y] = local(e);
      drag.tx = x + drag.ox;
      drag.ty = y + drag.oy;
      if (Math.hypot(x - drag.sx, y - drag.sy) > 5) drag.moved = true;
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.moved) flip();
      drag = null;
      pts[iT].w = 0.8;
      card.style.cursor = 'grab';
    };
    card.addEventListener('pointerdown', onDown);
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerup', onUp);
    card.addEventListener('pointercancel', onUp);

    let raf = 0;
    let acc = 0;
    let last = performance.now();
    let t = 0;
    const tick = (now: number) => {
      acc += Math.min(0.05, (now - last) / 1000);
      last = now;
      let steps = 0;
      while (acc >= STEP && steps < 8) {
        acc -= STEP;
        steps++;
        t += STEP;
        if (drag) {
          const T = pts[iT];
          T.px = T.x;
          T.py = T.y;
          T.x += (drag.tx - T.x) * 0.35;
          T.y += (drag.ty - T.y) * 0.35;
        }
        const C = pts[iC];
        if (!reduced && !drag) {
          C.x += (18 * Math.sin(t * 0.7) + 10 * Math.sin(t * 1.9)) * STEP * STEP;
        }
        integrate(pts, STEP, GRAVITY, 0.992);
        solve(pts, links, ITER);
        const vx = (C.x - C.px) / STEP;
        spinStep(
          spin,
          spinTarget,
          STEP,
          vx * 0.03 + (reduced ? 0 : 0.45 * Math.sin(t * 0.5))
        );
      }
      draw();
      place();
      if (!reduced) {
        raf = requestAnimationFrame(tick);
      }
    };

    build();
    draw();
    place();
    if (!reduced) {
      raf = requestAnimationFrame(tick);
    }

    const observer = new ResizeObserver(() => {
      if (Math.abs(root.clientWidth - W) < 1 && Math.abs(root.clientHeight - H) < 1) {
        return;
      }
      build();
      draw();
      place();
    });
    observer.observe(root);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      card.removeEventListener('pointerdown', onDown);
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerup', onUp);
      card.removeEventListener('pointercancel', onUp);
    };
  }, [reduced, cw, ch, ringR, clipH, lookKey]);

  const face: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    borderRadius: Math.round(cw * 0.055),
    border: '3px solid #111111',
    boxSizing: 'border-box',
    overflow: 'hidden',
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
    boxShadow: '0 22px 45px -12px rgba(0,0,0,0.68), 0 4px 10px rgba(0,0,0,0.4)',
  };

  const shade = (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        background:
          'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.22) 50%, transparent 65%) var(--lyd-shine, 50%) 0 / 250% 100% no-repeat, rgba(0,0,0,var(--lyd-dim, 0))',
      }}
    />
  );

  const slot = (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: cw * 0.045,
        left: '50%',
        width: cw * 0.22,
        height: cw * 0.036,
        transform: 'translateX(-50%)',
        borderRadius: 999,
        background: 'rgba(0,0,0,0.36)',
        boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.65)',
        zIndex: 20,
      }}
    />
  );

  const s = cw / 240;

  const defaultFront = (
    <div className="relative h-full w-full" style={{ background: cardColor, color: inkColor }}>
      <div className="absolute" style={{ left: 20 * s, top: 30 * s, right: 20 * s }}>
        <div
          style={{
            fontFamily: DISPLAY,
            fontWeight: 700,
            fontSize: 28 * s,
            lineHeight: 0.95,
            textTransform: 'uppercase',
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 7 * s,
            marginTop: 6 * s,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );

  const defaultBack = (
    <div className="relative h-full w-full" style={{ background: cardColor, color: strapColor }}>
      <div className="absolute" style={{ left: 20 * s, top: 64 * s }}>
        <div
          style={{
            fontFamily: DISPLAY,
            fontWeight: 700,
            fontSize: 20 * s,
            lineHeight: 1.05,
            textTransform: 'uppercase',
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontSize: 8 * s,
            marginTop: 4 * s,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            opacity: 0.75,
          }}
        >
          {role}
        </div>
      </div>
    </div>
  );

  return (
    <div
      ref={rootRef}
      className={`relative w-full overflow-visible select-none ${className}`}
      style={{ height }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          maxWidth: 'none',
          display: 'block',
          pointerEvents: 'none',
        }}
      />
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label="Qanavalle ID Badge. Drag to swing, click or press Enter to flip."
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            flipRef.current();
          }
        }}
        aria-pressed={showBack}
        className="absolute left-0 top-0 outline-none focus-visible:ring-2 focus-visible:ring-[#F5E900]"
        style={{
          width: cw,
          height: ch + ringR + clipH,
          transformOrigin: '50% 0',
          cursor: 'grab',
          touchAction: 'none',
          willChange: 'transform',
        }}
      >
        {/* badge clip */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            width: cw * 0.08,
            height: clipH + cw * 0.05,
            transform: 'translateX(-50%)',
            borderRadius: cw * 0.02,
            background: 'linear-gradient(90deg, #f4efe4, #a8a090 50%, #ece6da)',
            boxShadow: '0 2px 4px rgba(0,0,0,0.45)',
            zIndex: 2,
          }}
        />
        <div
          ref={innerRef}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: ringR + clipH * 0.6,
            height: ch,
            transformStyle: 'preserve-3d',
          }}
        >
          <div style={face}>
            {front ?? defaultFront}
            {slot}
            {shade}
          </div>
          <div style={{ ...face, transform: 'rotateY(180deg)' }}>
            {back ?? defaultBack}
            {slot}
            {shade}
          </div>
        </div>
      </div>

      {flipButton && (
        <button
          type="button"
          onClick={() => flipRef.current()}
          aria-pressed={showBack}
          className="absolute top-2 right-1 z-20 inline-flex items-center gap-1.5 border-2 border-[#111111] bg-[#111111] px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#F5E900] uppercase shadow-[3px_3px_0_#F5E900] transition-colors hover:bg-[#F5E900] hover:text-[#111111] md:top-auto md:bottom-2 md:right-2"
        >
          <svg
            viewBox="0 0 24 24"
            width={13}
            height={13}
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="transition-transform duration-500 motion-reduce:transition-none"
            style={{ transform: showBack ? 'scaleX(-1)' : 'none' }}
          >
            <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8" />
            <path d="M21 3v5h-5" />
            <path d="M21 12a9 9 0 0 1-15.5 6.2L3 16" />
            <path d="M3 21v-5h5" />
          </svg>
          <span>{showBack ? flipLabels.showFront : flipLabels.showBack}</span>
        </button>
      )}
    </div>
  );
}
