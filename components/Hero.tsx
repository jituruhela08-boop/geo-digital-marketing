'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import AIAmbientLogos from './AIAmbientLogos';

/* ─── Growth Canvas ─── */
function useGrowthCanvas(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = cv.offsetWidth;
      h = cv.offsetHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const NC = window.innerWidth < 700 ? 16 : 34;
    const nodes = Array.from({ length: NC }, () => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00035,
      r: Math.random() * 1.8 + 0.6,
    }));

    type SeriesItem = {
      amp: number;
      base: number;
      sp: number;
      sh: number;
      col: string;
      main?: boolean;
    };

    const series: readonly SeriesItem[] = [
      { amp: 0.05, base: 0.30, sp: 7, sh: 0, col: 'rgba(201,242,78,', main: true },
      { amp: 0.04, base: 0.50, sp: 9, sh: 1.5, col: 'rgba(168,214,47,' },
      { amp: 0.035, base: 0.66, sp: 11, sh: 3, col: 'rgba(120,150,60,' },
    ];

    const sy = (s: SeriesItem, x: number, t: number) => {
      const tr = s.base - x * 0.16;
      const wob = Math.sin(x * s.sp + t + s.sh) * s.amp + Math.sin(x * s.sp * 2.2 + t * 1.4) * s.amp * 0.45;
      return (tr + wob) * h;
    };

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = 0;

    const draw = () => {
      t += 0.006;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(231,255,160,0.05)';
      ctx.lineWidth = 1;
      const gx = Math.max(60, w / 14);
      for (let x = 0; x <= w; x += gx) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      const gy = Math.max(48, h / 8);
      for (let y = 0; y <= h; y += gy) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > 1) a.vx *= -1;
        if (a.y < 0 || a.y > 1) a.vy *= -1;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = (a.x - b.x) * w, dy = (a.y - b.y) * h;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(201,242,78,${0.10 * (1 - dist / 120)})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x * w, a.y * h); ctx.lineTo(b.x * w, b.y * h); ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        ctx.fillStyle = 'rgba(201,242,78,0.45)';
        ctx.beginPath(); ctx.arc(n.x * w, n.y * h, n.r, 0, 7); ctx.fill();
      });

      series.forEach((s) => {
        const ST = 46;
        ctx.beginPath();
        for (let i = 0; i <= ST; i++) {
          const x = i / ST, px = x * w, py = sy(s, x, t);
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
                if (s.main) {
          ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, s.col + '0.16)');
          g.addColorStop(1, s.col + '0)');
          ctx.fillStyle = g; ctx.fill();
          ctx.beginPath();
          for (let i = 0; i <= ST; i++) {
            const x = i / ST, px = x * w, py = sy(s, x, t);
            i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
          }
          ctx.strokeStyle = s.col + '0.9)';
          ctx.lineWidth = 2.4;
          ctx.shadowColor = s.col + '0.6)';
          ctx.shadowBlur = 14;
          ctx.stroke();
          ctx.shadowBlur = 0;
          const ly = sy(s, 1, t);
          ctx.fillStyle = s.col + '1)';
          ctx.beginPath(); ctx.arc(w - 2, ly, 3.4, 0, 7); ctx.fill();
        } else {
          ctx.strokeStyle = s.col + '0.4)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      });

      if (!reduce) animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [canvasRef]);
}

/* ─── Count-up ─── */
function useCountUp(ref: React.RefObject<HTMLElement | null>, target: number, decimals: number, suffix: string) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const dur = 1700;
    let start: number | null = null;
    const step = (t: number) => {
      if (!start) start = t;
      const p = Math.min((t - start) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * e).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [ref, target, decimals, suffix]);
}

/* ─── Metric tile ─── */
interface MetricProps {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  trendValue: number;
  trendDecimals?: number;
  trendSuffix?: string;
  started: boolean;
}

function Metric({ value, decimals = 0, suffix = '', label, trendValue, trendDecimals = 0, trendSuffix = '', started }: MetricProps) {
  const mainRef = useRef<HTMLSpanElement>(null);
  const trendRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!started) return;
    const animate = (el: HTMLElement | null, target: number, dec: number, sfx: string) => {
      if (!el) return;
      const dur = 1700;
      let s: number | null = null;
      const step = (t: number) => {
        if (!s) s = t;
        const p = Math.min((t - s) / dur, 1);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * e).toFixed(dec) + sfx;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    animate(mainRef.current, value, decimals, suffix);
    animate(trendRef.current, trendValue, trendDecimals, trendSuffix);
  }, [started, value, decimals, suffix, trendValue, trendDecimals, trendSuffix]);

  return (
    <div className="metric">
      <div className="mv">
        <span ref={mainRef}>{value.toFixed(decimals) + suffix}</span>
      </div>
      <div className="ml">{label}</div>
      <div className="mt">
        ▲ <span ref={trendRef}>{trendValue.toFixed(trendDecimals) + trendSuffix}</span>
      </div>
    </div>
  );
}

/* ─── Sparkline ─── */
function Sparkline() {
  const lineRef = useRef<SVGPathElement>(null);
  const areaRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const [sparkVal, setSparkVal] = useState('+78%');

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const W = 320, H = 70, N = 34;
    let phase = 0, animId: number;

    const pts = (t: number) => {
      const a: [number, number][] = [];
      for (let i = 0; i < N; i++) {
        const x = i / (N - 1);
        const tr = 8 + x * 48;
        const w = Math.sin(x * 7 + t) * 4 + Math.sin(x * 15 + t * 1.6) * 2.2;
        a.push([x * W, H - (tr + w) - 6]);
      }
      return a;
    };

    const mkPath = (a: [number, number][]) => {
      let d = `M${a[0][0].toFixed(1)},${a[0][1].toFixed(1)}`;
      for (let i = 1; i < a.length; i++) {
        const p0 = a[i - 1], p1 = a[i], cx = (p0[0] + p1[0]) / 2;
        d += ` Q${p0[0].toFixed(1)},${p0[1].toFixed(1)} ${cx.toFixed(1)},${((p0[1] + p1[1]) / 2).toFixed(1)}`;
      }
      d += ` T${a[a.length - 1][0].toFixed(1)},${a[a.length - 1][1].toFixed(1)}`;
      return d;
    };

    const frame = () => {
      phase += 0.018;
      const a = pts(phase);
      const d = mkPath(a);
      if (lineRef.current) lineRef.current.setAttribute('d', d);
      if (areaRef.current) areaRef.current.setAttribute('d', `${d} L${W},${H} L0,${H} Z`);
      const last = a[a.length - 1];
      if (dotRef.current) {
        dotRef.current.setAttribute('cx', String(last[0]));
        dotRef.current.setAttribute('cy', String(last[1]));
      }
      setSparkVal(`+${Math.round(H - last[1] + 18)}%`);
      if (!reduce) animId = requestAnimationFrame(frame);
    };
    frame();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="spark-wrap">
      <div className="spark-top">
        <span className="st">Citation share · last 90 days</span>
        <span className="sv">{sparkVal}</span>
      </div>
      <svg viewBox="0 0 320 70" preserveAspectRatio="none" style={{ width: '100%', height: '64px', display: 'block' }}>
        <defs>
          <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(201,242,78,0.35)" />
            <stop offset="100%" stopColor="rgba(201,242,78,0)" />
          </linearGradient>
        </defs>
        <path ref={areaRef} fill="url(#sg)" />
        <path ref={lineRef} fill="none" stroke="#c9f24e" strokeWidth="2" strokeLinecap="round" />
        <circle ref={dotRef} r="3.5" fill="#c9f24e" />
      </svg>
      <div className="spark-platforms">
        {['ChatGPT', 'Gemini', 'Perplexity', 'Claude'].map((p) => (
          <span key={p} className="pchip">
            <span className="pd" />
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── Hero ─── */
export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const dashRef = useRef<HTMLDivElement>(null);
  const [countStarted, setCountStarted] = useState(false);

  useGrowthCanvas(canvasRef);

  useEffect(() => {
    const hero = heroRef.current;
    const spot = spotRef.current;
    if (!hero || !spot) return;
    const onMove = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect();
      spot.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      spot.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    hero.addEventListener('mousemove', onMove);
    return () => hero.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    const dash = dashRef.current;
    if (!dash) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { setCountStarted(true); observer.disconnect(); } });
      },
      { threshold: 0.4 }
    );
    observer.observe(dash);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <canvas ref={canvasRef} id="growthCanvas" />
      <div className="hero-fade" />
      <div className="spotlight" ref={spotRef} />
      <AIAmbientLogos />
      <div className="wrap hero-grid">
        <div className="hero-copy reveal in">
          <span className="eyebrow">GEO Marketing Agency · Generative Engine Optimization</span>
          <h1>
            The Way People Search Has <span className="hl">Changed.</span>
          </h1>
          <p className="lead">
            Now AI is answering your customers' questions. Search has moved from links to answers. ChatGPT, Gemini, Claude, and Perplexity now decide which brands get mentioned — and which get skipped.
          </p>
          <p>
            GEO Digital is a specialist Generative Engine Optimization (GEO) agency in India that helps businesses, brands, and enterprises increase their visibility across both traditional search engines and AI-powered platforms. We combine proven SEO expertise with advanced AI search strategies to strengthen your brand's authority, content, and digital footprint — making it easier for Google, ChatGPT, Gemini, Claude, Perplexity, and other leading AI platforms to understand, trust, cite, and recommend your business.
          </p>
          <p className="small">
            Our goal is simple: help your brand rank higher, earn more citations, and appear in the answers your customers see — whether through search engines or AI-generated responses.
          </p>
          <div className="hero-cta">
            <a href="#contact" className="btn btn-primary">
              Get Your Free GEO Audit →
            </a>
            <a href="#contact" className="btn btn-ghost">
              Talk to GEO Expert
            </a>
          </div>
        </div>

        <div className="hero-visual reveal in" style={{ transitionDelay: '0.15s' }}>
          <div className="dash" ref={dashRef}>
            <div className="dash-head">
              <span className="dash-title">GEO Growth Insights</span>
              <span className="live">
                <span className="blip" />
                LIVE
              </span>
            </div>
            <div className="metrics">
              <Metric
                value={68} suffix="%" label="AI Citation Share"
                trendValue={24} trendSuffix="%" trendDecimals={0}
                started={countStarted}
              />
              <Metric
                value={1.2} decimals={1} suffix="k" label="Brand Mentions in AI"
                trendValue={3.1} trendDecimals={1} trendSuffix="x"
                started={countStarted}
              />
              <Metric
                value={94} suffix="" label="Visibility Score"
                trendValue={41} trendSuffix="pts"
                started={countStarted}
              />
            </div>
            <Sparkline />
          </div>
        </div>
      </div>
    </section>
  );
}
