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
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);
}

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  useRevealSection(sectionRef);

  return (
    <section className="sec" id="contact" style={{ paddingTop: 0 }} ref={sectionRef}>
      <div className="wrap">
        <div className="cta-box reveal">
          <span className="eyebrow" style={{ justifyContent: 'center', display: 'flex' }}>
            Book Your GEO Consultation
          </span>
          <h2 style={{ marginTop: '18px' }}>Ready to Become the Brand AI Recommends?</h2>
          <p>
            The shift to AI-powered search is not slowing down. Every day your brand is absent from AI-generated answers is a day your competitors have the chance to own the conversation instead. We offer a free, no-obligation GEO Audit that shows you exactly where your brand currently appears across major AI platforms, what specific gaps are limiting your AI visibility, and how a tailored Generative Engine Optimization strategy would address them.
          </p>
          <p style={{ marginTop: '-16px' }}>
            There is no generic playbook here. Every audit and every strategy we build is specific to your brand, your category, and your competitive landscape. If you are serious about AI search visibility, this is where it starts.
          </p>
          <div className="hero-cta">
            <a
              href="mailto:hello@geodigital.agency?subject=Free%20GEO%20Audit%20Request"
              className="btn btn-primary"
            >
              Get My Free GEO Audit →
            </a>
            <a
              href="mailto:hello@geodigital.agency?subject=Talk%20to%20a%20GEO%20Specialist"
              className="btn btn-ghost"
            >
              Talk to a GEO Specialist
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
