'use client';

import { useEffect, useRef } from 'react';

function useRevealSection(containerRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.querySelectorAll('.reveal').forEach((r) => r.classList.add('in'));
            observer.disconnect();
          }
        });
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);
}

const services = [
  {
    num: '01',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a4 4 0 0 1 4 4 4 4 0 0 1 0 8 4 4 0 0 1-8 0 4 4 0 0 1 0-8 4 4 0 0 1 4-4z" />
      </svg>
    ),
    title: 'ChatGPT Optimization',
    desc: "ChatGPT is now one of the most widely used research and discovery tools in the world. We structure your content, entity signals, and authority footprint so ChatGPT surfaces your brand as a trusted, reliable answer in conversations that lead directly to purchase decisions.",
    delay: '0s',
  },
  {
    num: '02',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z" />
      </svg>
    ),
    title: 'Google Gemini Optimization',
    desc: "Google Gemini is rapidly reshaping how users interact with Google Search, with AI Overviews appearing above traditional organic results for a growing share of queries. We align your brand with Gemini's knowledge graph requirements to secure prominent placement where competition is most intense.",
    delay: '0.06s',
  },
  {
    num: '03',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18M3 12h18" />
      </svg>
    ),
    title: 'Perplexity Optimization',
    desc: 'Perplexity has emerged as a major AI search destination for users who want direct, well-sourced answers with clear citations. We position your content as a credible, authoritative reference, turning AI-driven discovery into a consistent and qualified traffic stream.',
    delay: '0.12s',
  },
  {
    num: '04',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
        <path d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4" />
        <path d="M12 8v1M12 15v1" />
      </svg>
    ),
    title: 'Claude AI Optimization',
    desc: "Claude has become a leading AI assistant for research, decision-making, and professional workflows. GEO Digital helps strengthen your brand's authority, entity signals, and topical relevance so Claude can recognize and reference your business as a trusted source when users seek reliable answers and recommendations.",
    delay: '0s',
  },
  {
    num: '05',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: 'Answer Engine Optimization',
    desc: 'AEO is the discipline of engineering your content to directly and authoritatively answer the specific questions your target audience is asking — across every AI-powered answer engine simultaneously. We build a content and authority architecture that works across all of them.',
    delay: '0.06s',
  },
  {
    num: '06',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
    title: 'LLM Optimization',
    desc: 'LLM Optimization is the technical and strategic foundation that makes everything else work. Large language models rely on structured data, citation networks, content depth, and entity clarity when forming responses. We build these signals so your brand is remembered, not ignored — and as models evolve, we continuously adapt.',
    delay: '0.12s',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  useRevealSection(sectionRef);

  return (
    <section className="sec" id="services" style={{ paddingTop: 0 }} ref={sectionRef}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">GEO Marketing Services</span>
          <h2>Comprehensive GEO Services Built for Every AI Search Platform</h2>
          <p>
            Being cited by an AI platform is not a matter of luck. AI systems assess content quality, entity authority, structured data, and citation credibility before deciding whose brand to surface in a generated answer. Getting into those answers consistently requires a tailored, platform-specific GEO strategy built by specialists who understand exactly how each system works.
          </p>
          <p>
            Our GEO Agency offers a complete suite of Generative Engine Optimization services designed to deliver one outcome: real, lasting visibility for your brand across every AI-powered search environment.
          </p>
        </div>
        <div className="svc-grid six">
          {services.map((svc) => (
            <div key={svc.num} className="svc reveal" style={{ transitionDelay: svc.delay }}>
              <div className="num">{svc.num}</div>
              <div className="ic">{svc.icon}</div>
              <h3>{svc.title}</h3>
              <p>{svc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
