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

const pills = [
  {
    title: 'Pure-Play GEO Agency',
    desc: 'Every team member, process, and research investment dedicated entirely to AI search optimization.',
  },
  {
    title: 'Strategy Built on Real Data',
    desc: 'Retrieval behaviour analysis, fan-out query testing, and citation pattern audits before any recommendation.',
  },
  {
    title: 'Full Platform Coverage',
    desc: 'ChatGPT, Gemini, Perplexity, and every major AI search engine, consistently and authoritatively.',
  },
  {
    title: 'Transparent, Measurable Results',
    desc: "Citation frequency, share of voice, and sentiment trends tracked so you always know exactly how your investment is performing.",
  },
  {
    title: "India's Leading AI SEO Specialists",
    desc: 'Local market understanding combined with global AI search expertise for a distinct competitive edge.',
  },
];

export default function WhyGeo() {
  const sectionRef = useRef<HTMLElement>(null);
  useRevealSection(sectionRef);

  return (
    <section className="sec" id="why" ref={sectionRef}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Why Choose GEO Agency</span>
          <h2>The Future of Search Is a Direct Answer. We Make Sure That Answer Is Your Brand.</h2>
          <p>
            Traditional SEO earns you a ranking. A specialist GEO Agency earns you a recommendation. These are very different outcomes, and the gap between them is widening every day as more users shift from typing into search bars to asking questions of AI assistants.
          </p>
        </div>
        <div className="why-grid">
          <div className="why-copy reveal">
            <p>
              At GEO Agency, we help forward-thinking businesses become the{' '}
              <strong>source that AI trusts, cites, and recommends.</strong> We optimize your complete digital presence for the platforms where your next customer is already searching: ChatGPT, Gemini, Perplexity, AI Overviews, and every AI-powered discovery channel that follows.
            </p>
            <p>
              Our work spans entity optimization, content structuring, authority building, structured data implementation, and prompt-response alignment. Every strategy we deploy is designed with one goal in mind: to influence how AI systems answer your audience's most important questions, and to ensure the answer always points to your brand.
            </p>
            <p>
              As a{' '}
              <strong>dedicated GEO Agency with deep roots in AI SEO</strong>, we do not treat generative engine optimization as a bolt-on service or a trending add-on. It is the only thing we do — and that focus is your competitive advantage.
            </p>
          </div>

          <div className="why-panel reveal" style={{ transitionDelay: '0.12s' }}>
            <h3>Why Businesses Choose Us</h3>
            <div className="pill-list">
              {pills.map((pill) => (
                <div key={pill.title} className="pill">
                  <span className="chk">✓</span>
                  <span>
                    <b>{pill.title}</b> — {pill.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
