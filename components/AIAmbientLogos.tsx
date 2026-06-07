'use client';

import { useEffect, useRef, useState } from 'react';

/* ── SVG Marks ── */
const ChatGPTMark = () => (
  <svg viewBox="0 0 41 41" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <path d="M37.532 16.87a9.963 9.963 0 0 0-.856-8.184 10.078 10.078 0 0 0-10.855-4.835 9.964 9.964 0 0 0-6.634-2.991 10.079 10.079 0 0 0-9.592 6.988 9.967 9.967 0 0 0-6.65 4.834 10.08 10.08 0 0 0 1.24 11.817 9.965 9.965 0 0 0 .856 8.185 10.079 10.079 0 0 0 10.855 4.835 9.965 9.965 0 0 0 6.634 2.99 10.078 10.078 0 0 0 9.593-6.987 9.967 9.967 0 0 0 6.649-4.834 10.079 10.079 0 0 0-1.24-11.818zM22.498 37.886a7.474 7.474 0 0 1-4.799-1.735c.061-.033.168-.091.237-.134l7.964-4.6a1.294 1.294 0 0 0 .655-1.134V19.054l3.366 1.944a.12.12 0 0 1 .066.092v9.299a7.505 7.505 0 0 1-7.49 7.496zM6.392 31.006a7.471 7.471 0 0 1-.894-5.023c.06.036.162.099.237.141l7.964 4.6a1.297 1.297 0 0 0 1.308 0l9.724-5.614v3.888a.12.12 0 0 1-.048.103l-8.051 4.649a7.504 7.504 0 0 1-10.24-2.744zM4.297 13.62A7.469 7.469 0 0 1 8.2 10.333c0 .068-.004.19-.004.274v9.201a1.294 1.294 0 0 0 .654 1.132l9.723 5.614-3.366 1.944a.12.12 0 0 1-.114.012L7.044 23.86a7.504 7.504 0 0 1-2.747-10.24zm27.658 6.437l-9.724-5.615 3.367-1.943a.121.121 0 0 1 .114-.012l8.048 4.648a7.498 7.498 0 0 1-1.158 13.528v-9.476a1.293 1.293 0 0 0-.647-1.13zm3.35-5.043c-.059-.037-.162-.099-.236-.141l-7.965-4.6a1.298 1.298 0 0 0-1.308 0l-9.723 5.614v-3.888a.12.12 0 0 1 .048-.103l8.05-4.645a7.497 7.497 0 0 1 11.135 7.763zm-21.063 6.929l-3.367-1.944a.12.12 0 0 1-.065-.092v-9.299a7.497 7.497 0 0 1 12.293-5.756 6.94 6.94 0 0 0-.236.134l-7.965 4.6a1.294 1.294 0 0 0-.654 1.132l-.006 11.225zm1.829-3.943l4.33-2.501 4.332 2.498v4.996l-4.331 2.5-4.331-2.5V18z" />
  </svg>
);

const ClaudeMark = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-1.849-.121-.703-.098-.749-.243-.339-.34-.073-.461.17-.436.534-.462.752-.146.486.097.752.34.826.388 1.216.558 1.508.628 1.337.508.655.242.267-.027.073-.073-.022-.11-.146-.146-1.386-1.241-1.337-1.218-1.119-1.023-.972-.923-.461-.461-.388-.556-.073-.849.388-.678.703-.219.923.146.461.316.477.436 1.021.948 1.022.923.948.86.461.412.315.11h.122l.048-.073-.049-.158-.157-.389-.558-1.41-.461-1.24-.388-1.094-.267-.947-.268-1.022-.073-.826.17-.631.534-.462.533-.097.655.122.461.388.316.607.194.8.293 1.047.461 1.653.485 1.75.315 1.094.146.34h.122l.048-.049v-.17l-.073-.413-.073-.947-.073-1.362-.049-1.167v-1.483l.024-.947.17-.534.388-.388.607-.17.655.097.461.322.316.556.17.777.024.85v.97l-.049 1.338-.097 1.24-.049 1.457-.024.583.024.146.073.049.097-.049.194-.34.34-.607.486-.947.607-1.094.631-1.07.559-1.023.559-.849.559-.8.485-.51.68-.218.777.146.461.461.097.728-.17.486-.389.509-.583.753-.923.948-1.022.776-.85.777-.534.17.097.073.219-.024.388-.267.583-.219.486-.243.558-.17.631-.048.679-.048 1.046-.122.923-.146.874-.122.655.024.461.122.51.291.024h.122l.534-.34.607-.461.486-.413.097-.097.097-.073.17-.024.073.073.048.243-.097.243-.17.34-.267.34-.388.437-.461.509-.486.412-.777.631-.412.364-.049.243.122.219.461.34.461.17.68.194.51.24.316.374.073.461-.122.413-.388.34-.51.073-.461-.073-.849-.243-.971-.364-.607-.267-.486-.195-.34-.024-.219.073-.34.388-.267.34-.27.462-.388.607-.486.776-.51.801-.631.922-.437.608-.412.583-.412.51-.316.267-.413.073-.461-.122-.34-.316-.073-.461.097-.363.267-.486.607-1.022.461-.8.485-.898.292-.486.097-.34v-.17l-.049-.048-.219.048-.34.291-1.046.923-.971.8-1.119.923-.923.703-.85.583-.849.412-.8.122-.631-.194-.364-.412-.073-.437.097-.413.34-.412.461-.267.777-.34 1.095-.461.923-.364.85-.316.68-.267.267-.17.049-.268-.049-.073-.073-.024-.146-.122-.049-.195.025-.097.17-.364.607-.534.631-.413.583-.267.268-.219.097-.4.025z" />
  </svg>
);

const GeminiMark = () => (
  <svg viewBox="0 0 28 28" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <path d="M13.9999 0C13.9999 7.73197 7.73192 14 -7.62939e-06 14C7.73192 14 13.9999 20.268 13.9999 28C13.9999 20.268 20.2679 14 27.9999 14C20.2679 14 13.9999 7.73197 13.9999 0Z" />
  </svg>
);

const CopilotMark = () => (
  <svg viewBox="0 0 64 64" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <path d="M32 4C16.536 4 4 16.536 4 32s12.536 28 28 28 28-12.536 28-28S47.464 4 32 4zm-3 39a10 10 0 0 1-10-10v-4h4v4a6 6 0 0 0 12 0V22h4v11a10 10 0 0 1-10 10zm10-22H22v-4h17v4z" />
    <path d="M25 17h-4v-5h4v5zm10 0h-4v-5h4v5z" />
  </svg>
);

const PerplexityMark = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" width="100%" height="100%">
    <path d="M21 7.5L12 2 3 7.5v9L12 22l9-4.5v-9z" opacity="0.3"/>
    <path d="M12 2v20M3 7.5l9 4.5 9-4.5M3 16.5l9-4.5 9 4.5"/>
    <path fillRule="evenodd" d="M12 2L3 7.5v9L12 22l9-4.5v-9L12 2zm0 2.236l7 3.5v8.528l-7 3.5-7-3.5V7.736l7-3.5z"/>
  </svg>
);

const GrokMark = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

/* ── Logo configs ── */
interface LogoConfig {
  id: string;
  Component: React.FC;
  x: number;   // % from left
  y: number;   // % from top
  size: number; // px
  drift: 'a' | 'b' | 'c' | 'd' | 'e' | 'f';
  blur: number; // px — KEEP LOW (2–5)
  opacity: number; // 0.08–0.14 for actual visibility
  hideOnMobile?: boolean;
  hideOnTablet?: boolean;
}

const LOGOS: LogoConfig[] = [
  { id: 'chatgpt-tl',    Component: ChatGPTMark,    x: 3,  y: 6,  size: 80,  drift: 'a', blur: 2, opacity: 0.16 },
  { id: 'gemini-tr',     Component: GeminiMark,     x: 76, y: 5,  size: 70,  drift: 'b', blur: 2, opacity: 0.15, hideOnMobile: true },
  { id: 'claude-ml',     Component: ClaudeMark,     x: -1, y: 40, size: 100, drift: 'c', blur: 3, opacity: 0.13 },
  { id: 'perplexity-mr', Component: PerplexityMark, x: 70, y: 36, size: 72,  drift: 'd', blur: 2, opacity: 0.14, hideOnMobile: true },
  { id: 'copilot-bl',    Component: CopilotMark,    x: 20, y: 72, size: 60,  drift: 'e', blur: 2, opacity: 0.13, hideOnMobile: true, hideOnTablet: true },
  { id: 'grok-br',       Component: GrokMark,       x: 85, y: 62, size: 68,  drift: 'f', blur: 3, opacity: 0.15, hideOnMobile: true },
  { id: 'gemini-ghost',  Component: GeminiMark,     x: 42, y: 14, size: 140, drift: 'b', blur: 4, opacity: 0.09, hideOnMobile: true, hideOnTablet: true },
  { id: 'chatgpt-sm',    Component: ChatGPTMark,    x: 91, y: 1,  size: 50,  drift: 'a', blur: 2, opacity: 0.16, hideOnMobile: true },
];

const DRIFT_DURATION: Record<LogoConfig['drift'], number> = {
  a: 14000, b: 18000, c: 22000, d: 16000, e: 20000, f: 25000,
};

export default function AIAmbientLogos() {
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    prefersReducedMotion.current =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <style>{`
        .ai-amb {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          overflow: hidden;
        }

        .ai-amb-item {
          position: absolute;
          /* Acid-green tint — survives grayscale as a warm white */
          color: #c9f24e;
          will-change: transform;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          animation-direction: alternate;
          /* SVG must fill the container */
          display: block;
          line-height: 0;
        }

        .ai-amb-item svg {
          display: block;
          width: 100%;
          height: 100%;
        }

        @media (prefers-reduced-motion: reduce) {
          .ai-amb-item { animation: none !important; }
        }

        /* Drift keyframes — transform only, GPU composited */
        @keyframes ai-drift-a {
          from { transform: translate(0px, 0px); }
          to   { transform: translate(7px, -10px); }
        }
        @keyframes ai-drift-b {
          from { transform: translate(0px, 0px); }
          to   { transform: translate(-8px, 8px); }
        }
        @keyframes ai-drift-c {
          from { transform: translate(0px, 0px); }
          to   { transform: translate(10px, 6px); }
        }
        @keyframes ai-drift-d {
          from { transform: translate(0px, 0px); }
          to   { transform: translate(-10px, -7px); }
        }
        @keyframes ai-drift-e {
          from { transform: translate(0px, 0px); }
          to   { transform: translate(6px, -11px); }
        }
        @keyframes ai-drift-f {
          from { transform: translate(0px, 0px); }
          to   { transform: translate(-7px, 9px); }
        }

        /* Responsive */
        @media (max-width: 900px) {
          .ai-amb-hide-tablet { display: none !important; }
        }
        @media (max-width: 640px) {
          .ai-amb-hide-mobile { display: none !important; }
          /* Extra fade on small screens */
          .ai-amb-item { opacity: calc(var(--amb-op) * 0.55) !important; }
        }
      `}</style>

      <div className="ai-amb" aria-hidden="true">
        {LOGOS.map((logo, i) => {
          const { Component } = logo;
          const duration = DRIFT_DURATION[logo.drift];
          /* Safe negative stagger — keeps logos out of phase on load */
          const delay = -((i * 3100) % duration);

          const cls = [
            'ai-amb-item',
            logo.hideOnMobile  ? 'ai-amb-hide-mobile'  : '',
            logo.hideOnTablet  ? 'ai-amb-hide-tablet'  : '',
          ].filter(Boolean).join(' ');

          return (
            <div
              key={logo.id}
              className={cls}
              style={{
                left:    `${logo.x}%`,
                top:     `${logo.y}%`,
                width:   logo.size,
                height:  logo.size,
                opacity: logo.opacity,
                /* blur ONLY — no brightness, no grayscale fighting opacity */
                filter:  `blur(${logo.blur}px)`,
                animationName:     prefersReducedMotion.current ? 'none' : `ai-drift-${logo.drift}`,
                animationDuration: `${duration}ms`,
                animationDelay:    `${delay}ms`,
                /* CSS var for mobile opacity halving */
                ['--amb-op' as string]: logo.opacity,
              }}
            >
              <Component />
            </div>
          );
        })}
      </div>
    </>
  );
}
