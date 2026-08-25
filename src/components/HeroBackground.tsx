"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type Theme = "light" | "dark";

const THEMES: Record<
  Theme,
  {
    trailFade: string;
    dot: string;
    dotAlpha: number;
    guide: string;
    guideAlpha: number;
    source: string;
    sourceAlpha: number;
    hubFill: string;
    hubStroke: string;
    hubMuted: string;
    nodeFill: string;
    blue: string;
    amber: string;
    particleGlowAlpha: number;
    particleCoreAlpha: number;
    particleGlowRadius: number;
  }
> = {
  light: {
    trailFade: "rgba(250,249,246,0.16)",
    dot: "#9a9ca6",
    dotAlpha: 0.28,
    guide: "#cfccc1",
    guideAlpha: 0.4,
    source: "#9a9ca6",
    sourceAlpha: 0.7,
    hubFill: "#ffffff",
    hubStroke: "#cfccc1",
    hubMuted: "#9a9ca6",
    nodeFill: "#ffffff",
    blue: "#1a6fd4",
    amber: "#f5a623",
    particleGlowAlpha: 0.12,
    particleCoreAlpha: 0.95,
    particleGlowRadius: 5.5,
  },
  dark: {
    // deliberately muted: this theme sits directly behind body text, so it
    // needs to read as ambient texture, not competing shapes/streaks
    trailFade: "rgba(30,34,53,0.32)",
    dot: "#ffffff",
    dotAlpha: 0.07,
    guide: "#ffffff",
    guideAlpha: 0.06,
    source: "#ffffff",
    sourceAlpha: 0.25,
    hubFill: "#242840",
    hubStroke: "rgba(255,255,255,0.08)",
    hubMuted: "rgba(255,255,255,0.2)",
    nodeFill: "#242840",
    blue: "#4a90f0",
    amber: "#f5a623",
    particleGlowAlpha: 0.06,
    particleCoreAlpha: 0.55,
    particleGlowRadius: 4,
  },
};

type Vec = { x: number; y: number };

const SOURCES: Vec[] = [
  { x: 0.05, y: 0.22 },
  { x: 0.1, y: 0.7 },
  { x: 0.17, y: 0.4 },
  { x: 0.21, y: 0.86 },
  { x: 0.25, y: 0.14 },
  { x: 0.14, y: 0.56 },
];

const HUB: Vec = { x: 0.6, y: 0.5 };

const PIPELINE: Vec[] = [
  { x: 0.75, y: 0.26 },
  { x: 0.75, y: 0.42 },
  { x: 0.75, y: 0.58 },
  { x: 0.75, y: 0.74 },
];

const OUTCOMES: Vec[] = [
  { x: 0.94, y: 0.13 },
  { x: 0.94, y: 0.33 },
  { x: 0.94, y: 0.52 },
  { x: 0.94, y: 0.71 },
  { x: 0.94, y: 0.9 },
];

const MAX_PARTICLES = 24;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function quad(p0: Vec, p1: Vec, p2: Vec, t: number): Vec {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

type Particle = {
  source: Vec;
  pipelineNode: Vec;
  outcome: Vec;
  outcomeIndex: number;
  jitter1: number;
  jitter2: number;
  jitter3: number;
  t: number;
  speed: number;
  amber: boolean;
};

function makeParticle(): Particle {
  const sourceIndex = Math.floor(Math.random() * SOURCES.length);
  const pipelineIndex = Math.floor(Math.random() * PIPELINE.length);
  const outcomeIndex = Math.floor(Math.random() * OUTCOMES.length);
  return {
    source: SOURCES[sourceIndex],
    pipelineNode: PIPELINE[pipelineIndex],
    outcome: OUTCOMES[outcomeIndex],
    outcomeIndex,
    jitter1: (Math.random() - 0.5) * 0.07,
    jitter2: (Math.random() - 0.5) * 0.06,
    jitter3: (Math.random() - 0.5) * 0.05,
    t: 0,
    speed: 0.16 + Math.random() * 0.14,
    amber: Math.random() < 0.16,
  };
}

function particlePosition(p: Particle): Vec {
  const t = p.t;
  if (t < 1 / 3) {
    const local = t * 3;
    const ctrl: Vec = {
      x: lerp(p.source.x, HUB.x, 0.5),
      y: lerp(p.source.y, HUB.y, 0.5) + p.jitter1,
    };
    return quad(p.source, ctrl, HUB, local);
  }
  if (t < 2 / 3) {
    const local = (t - 1 / 3) * 3;
    const ctrl: Vec = {
      x: lerp(HUB.x, p.pipelineNode.x, 0.5),
      y: lerp(HUB.y, p.pipelineNode.y, 0.5) + p.jitter2,
    };
    return quad(HUB, ctrl, p.pipelineNode, local);
  }
  const local = (t - 2 / 3) * 3;
  const ctrl: Vec = {
    x: lerp(p.pipelineNode.x, p.outcome.x, 0.5),
    y: lerp(p.pipelineNode.y, p.outcome.y, 0.5) + p.jitter3,
  };
  return quad(p.pipelineNode, ctrl, p.outcome, local);
}

export function HeroBackground({
  className,
  theme = "light",
  showHub = true,
}: {
  className?: string;
  theme?: Theme;
  showHub?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const showStatic = usePrefersReducedMotion();
  const palette = THEMES[theme];

  useEffect(() => {
    if (showStatic) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let dotPattern: CanvasPattern | null = null;

    function buildDotPattern() {
      const tile = document.createElement("canvas");
      tile.width = 26;
      tile.height = 26;
      const tctx = tile.getContext("2d");
      if (!tctx) return;
      tctx.fillStyle = palette.dot;
      tctx.globalAlpha = palette.dotAlpha;
      tctx.beginPath();
      tctx.arc(1.2, 1.2, 1.2, 0, Math.PI * 2);
      tctx.fill();
      dotPattern = ctx!.createPattern(tile, "repeat");
    }

    function drawDottedPath(from: Vec, to: Vec) {
      ctx!.beginPath();
      ctx!.moveTo(from.x * W, from.y * H);
      const cx = lerp(from.x, to.x, 0.5) * W;
      const cy = lerp(from.y, to.y, 0.5) * H;
      ctx!.quadraticCurveTo(cx, cy, to.x * W, to.y * H);
      ctx!.strokeStyle = palette.guide;
      ctx!.globalAlpha = palette.guideAlpha;
      ctx!.lineWidth = 1;
      ctx!.setLineDash([1, 7]);
      ctx!.stroke();
      ctx!.setLineDash([]);
      ctx!.globalAlpha = 1;
    }

    function resize() {
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(W * dpr));
      canvas.height = Math.max(1, Math.floor(H * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDotPattern();
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let particles: Particle[] = [];
    let lastSpawn = 0;
    let nextSpawnDelay = 180;
    const outcomePulses: number[] = new Array(OUTCOMES.length).fill(-Infinity);

    let rafId = 0;
    let running = true;
    let lastTime = performance.now();

    function onVisibility() {
      running = document.visibilityState === "visible";
      if (running) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    }
    document.addEventListener("visibilitychange", onVisibility);

    const isSmall = () => W < 640;

    function tick(now: number) {
      if (!running) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxParticles = isSmall() ? 12 : MAX_PARTICLES;

      if (now - lastSpawn > nextSpawnDelay && particles.length < maxParticles) {
        particles.push(makeParticle());
        lastSpawn = now;
        nextSpawnDelay = 150 + Math.random() * 140;
      }

      for (const p of particles) {
        p.t += dt * p.speed;
        if (p.t >= 1 && outcomePulses[p.outcomeIndex] === -Infinity) {
          outcomePulses[p.outcomeIndex] = now;
        }
      }
      particles = particles.filter((p) => p.t < 1.02);

      // Keep the canvas transparent between frames so it stays a texture
      // behind the workflow instead of accumulating an opaque wash.
      ctx!.clearRect(0, 0, W, H);

      // dot grid texture
      if (dotPattern) {
        ctx!.fillStyle = dotPattern;
        ctx!.fillRect(0, 0, W, H);
      }

      // faint structural guide lines
      drawDottedPath({ x: 0.15, y: 0.5 }, HUB);
      drawDottedPath(HUB, { x: 0.75, y: 0.5 });
      drawDottedPath({ x: 0.75, y: 0.5 }, { x: 0.94, y: 0.5 });

      // sources
      for (const s of SOURCES) {
        ctx!.beginPath();
        ctx!.arc(s.x * W, s.y * H, 3, 0, Math.PI * 2);
        ctx!.fillStyle = palette.source;
        ctx!.globalAlpha = palette.sourceAlpha;
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;

        if (showHub) {
          // hub
          const hubR = Math.min(W, H) * 0.1;
          ctx!.beginPath();
          ctx!.arc(HUB.x * W, HUB.y * H, hubR, 0, Math.PI * 2);
          ctx!.fillStyle = palette.hubFill;
          ctx!.fill();
          ctx!.strokeStyle = palette.hubStroke;
          ctx!.lineWidth = 1;
          ctx!.stroke();

          const breathe = 0.85 + Math.sin(now / 900) * 0.15;
          const latticeOffsets: [number, number, string][] = [
            [-0.35, -0.35, palette.blue],
            [0.35, -0.35, palette.hubMuted],
            [-0.35, 0.35, palette.hubMuted],
            [0.35, 0.35, palette.amber],
            [0, 0, palette.blue],
          ];
          for (const [ox, oy, color] of latticeOffsets) {
            ctx!.beginPath();
            ctx!.arc(
              HUB.x * W + ox * hubR,
              HUB.y * H + oy * hubR,
              2.2 * (color === palette.blue ? breathe : 1),
              0,
              Math.PI * 2,
            );
            ctx!.fillStyle = color;
            ctx!.fill();
          }
      }

      // pipeline nodes
      for (const node of PIPELINE) {
        ctx!.beginPath();
        ctx!.arc(node.x * W, node.y * H, 5, 0, Math.PI * 2);
        ctx!.fillStyle = palette.nodeFill;
        ctx!.fill();
        ctx!.strokeStyle = palette.blue;
        ctx!.globalAlpha = 0.55;
        ctx!.lineWidth = 1.4;
        ctx!.stroke();
        ctx!.globalAlpha = 1;
      }

      // outcome nodes
      OUTCOMES.forEach((o, i) => {
        const sincePulse = now - outcomePulses[i];
        const pulseActive = sincePulse < 650;
        const pulseT = pulseActive ? sincePulse / 650 : 1;

        ctx!.beginPath();
        ctx!.arc(o.x * W, o.y * H, 4.5, 0, Math.PI * 2);
        ctx!.fillStyle = pulseActive ? palette.blue : "rgba(74,144,240,0.5)";
        ctx!.fill();

        if (pulseActive) {
          ctx!.beginPath();
          ctx!.arc(o.x * W, o.y * H, 4.5 + pulseT * 14, 0, Math.PI * 2);
          ctx!.strokeStyle = palette.blue;
          ctx!.globalAlpha = (1 - pulseT) * 0.5;
          ctx!.lineWidth = 1.5;
          ctx!.stroke();
          ctx!.globalAlpha = 1;
        }

        if (sincePulse > 4000) {
          outcomePulses[i] = -Infinity;
        }
      });

      // particles
      for (const p of particles) {
        const pos = particlePosition(p);
        const x = pos.x * W;
        const y = pos.y * H;
        const color = p.amber ? palette.amber : palette.blue;

        ctx!.beginPath();
        ctx!.arc(x, y, palette.particleGlowRadius, 0, Math.PI * 2);
        ctx!.fillStyle = color;
        ctx!.globalAlpha = palette.particleGlowAlpha;
        ctx!.fill();

        ctx!.beginPath();
        ctx!.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx!.fillStyle = color;
        ctx!.globalAlpha = palette.particleCoreAlpha;
        ctx!.fill();
        ctx!.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [showStatic, palette, showHub]);

  if (showStatic) {
    return <HeroBackgroundStatic className={className} theme={theme} showHub={showHub} />;
  }

  return (
    <div ref={containerRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

function HeroBackgroundStatic({
  className,
  theme,
  showHub,
}: {
  className?: string;
  theme: Theme;
  showHub: boolean;
}) {
  const palette = THEMES[theme];

  return (
    <svg
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id={`hero-dot-grid-${theme}`} width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.2" r="1.2" fill={palette.dot} opacity={palette.dotAlpha} />
        </pattern>
      </defs>
      <rect x="0" y="0" width="1200" height="700" fill={`url(#hero-dot-grid-${theme})`} />

      <g stroke={palette.guide} strokeWidth="1" strokeDasharray="1 7" opacity={palette.guideAlpha} fill="none">
        <path d="M180 350 Q400 350 720 350" />
        <path d="M720 350 Q825 350 900 350" />
        <path d="M900 350 Q1050 350 1128 350" />
      </g>

      {SOURCES.map((s, i) => (
        <circle key={i} cx={s.x * 1200} cy={s.y * 700} r="3" fill={palette.source} opacity={palette.sourceAlpha} />
      ))}

      {showHub && (
        <>
          <circle cx={HUB.x * 1200} cy={HUB.y * 700} r={70} fill={palette.hubFill} stroke={palette.hubStroke} />
          <circle cx={HUB.x * 1200 - 24} cy={HUB.y * 700 - 24} r="2.2" fill={palette.blue} />
          <circle cx={HUB.x * 1200 + 24} cy={HUB.y * 700 - 24} r="2.2" fill={palette.hubMuted} />
          <circle cx={HUB.x * 1200 - 24} cy={HUB.y * 700 + 24} r="2.2" fill={palette.hubMuted} />
          <circle cx={HUB.x * 1200 + 24} cy={HUB.y * 700 + 24} r="2.2" fill={palette.amber} />
          <circle cx={HUB.x * 1200} cy={HUB.y * 700} r="2.2" fill={palette.blue} />
        </>
      )}

      {PIPELINE.map((node, i) => (
        <circle
          key={i}
          cx={node.x * 1200}
          cy={node.y * 700}
          r="5"
          fill={palette.nodeFill}
          stroke={palette.blue}
          opacity="0.7"
        />
      ))}

      {OUTCOMES.map((o, i) => (
        <circle key={i} cx={o.x * 1200} cy={o.y * 700} r="4.5" fill="rgba(74,144,240,0.5)" />
      ))}

      {[0.18, 0.46, 0.72].map((t, i) => (
        <circle
          key={i}
          cx={(0.24 + t * 0.68) * 1200}
          cy={(0.3 + i * 0.18) * 700}
          r="2.6"
          fill={i === 1 ? palette.amber : palette.blue}
        />
      ))}
    </svg>
  );
}
