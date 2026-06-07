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

const resources = [
  {
    num: 'BLOG',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 5h16M4 12h16M4 19h10" />
      </svg>
    ),
    title: 'Blog',
    desc: 'Practical GEO marketing tactics, AI search trends, and breakdowns of how ChatGPT, Gemini, and Perplexity choose what to cite.',
    delay: '0s',
  },
  {
    num: 'FAQ',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 .9-1 1.7M12 17h.01" />
      </svg>
    ),
    title: 'FAQs',
    desc: 'Clear answers to the questions teams ask before starting GEO — from how it differs to SEO and AEO, to what results to expect.',
    delay: '0.06s',
  },
  {
    num: 'PROOF',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 3v18h18" />
        <path d="M7 14l3-3 3 3 5-6" />
      </svg>
    ),
    title: 'Case Study',
    desc: 'See how real brands moved from invisible to cited — with measurable gains in AI citation share and visibility.',
    delay: '0.12s',
  },
  {
    num: 'RESEARCH',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
        <path d="M14 3v5h5M9 13h6M9 17h6" />
      </svg>
    ),
    title: 'White Paper',
    desc: 'In-depth research on generative search behaviour, retrieval, and the strategy that earns durable AI visibility.',
    delay: '0.18s',
  },
];

export default function Resources() {
  const sectionRef = useRef<HTMLElement>(null);
  useRevealSection(sectionRef);

  return (
    <section className="sec" id="resources" style={{ paddingTop: 0 }} ref={sectionRef}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Resources</span>
          <h2>Learn the playbook for the AI search era.</h2>
          <p>
            Insights, research, and proof from the front lines of Generative Engine Optimization — built to help your team stay ahead of every model and algorithm shift.
          </p>
        </div>
        <div className="svc-grid four-col">
          {resources.map((r) => (
            <div key={r.num} className="svc reveal" style={{ transitionDelay: r.delay }}>
              <div className="num">{r.num}</div>
              <div className="ic">{r.icon}</div>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
        
        
      </div>
    </section>
  );
}
