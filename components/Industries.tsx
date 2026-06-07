'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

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
      { threshold: 0.06 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);
}

const industries = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
    ),
    title: 'E-Commerce & Retail',
    desc: 'Ensuring your products and brand are cited in AI-powered shopping queries, comparison prompts, and recommendation conversations.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: 'SaaS & Technology',
    desc: 'Building the entity authority and topical depth that positions your platform as the expert answer in high-intent software discovery queries.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: 'Healthcare & Wellness',
    desc: 'Creating medically credible, AI-readable content that earns citation in health queries where trust and authority are paramount.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
    title: 'Finance & Fintech',
    desc: 'Engineering content and citation signals that position your brand as a trusted authority in AI-generated financial guidance and product comparisons.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
        <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
      </svg>
    ),
    title: 'Education & EdTech',
    desc: 'Optimizing course content, institutional authority, and entity signals so your brand is recommended when users ask AI for learning guidance.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    title: 'Real Estate',
    desc: 'Ensuring your brand is surfaced in AI-generated responses to property search, investment, and market analysis queries.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </svg>
    ),
    title: 'Travel & Hospitality',
    desc: 'Positioning your brand, destinations, and services as the preferred AI recommendation for travel planning queries across all major platforms.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    title: 'Legal & Professional Services',
    desc: 'Building the expertise, authority, and citation footprint that earns inclusion in AI answers to sensitive, high-stakes queries.',
  },
];

export default function Industries() {
  const sectionRef = useRef<HTMLElement>(null);
  useRevealSection(sectionRef);

  return (
    <section className="sec" id="industries" style={{ paddingTop: 0 }} ref={sectionRef}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Who We Work With</span>
          <h2>Built for Brands That Cannot Afford to Be Invisible in AI Search</h2>
          <p>
            Our GEO Agency works with businesses of all sizes across a wide range of industries — from fast-growing startups building their AI search presence from scratch to established enterprise brands protecting and extending their visibility as AI platforms reshape their category.
          </p>
          <p>
            The common thread across all of our clients is ambition. They understand that AI search is not a future trend they can afford to watch from the sidelines. It is a competitive reality happening right now.
          </p>
        </div>

        <div className="industries-grid reveal">
          {industries.map((ind) => (
            <div key={ind.title} className="ind-card">
              <div className="ic2">{ind.icon}</div>
              <h4>{ind.title}</h4>
              <p>{ind.desc}</p>
            </div>
          ))}
        </div>

        <div className="ind-cta reveal">
          <p>
            <strong>Not sure if GEO is right for your business?</strong> If your customers are using ChatGPT, Gemini, or Perplexity to research products, compare services, or make decisions in your category — then GEO and AI SEO are not optional. They are essential. Get in touch for a free consultation and we'll show you exactly where your brand currently stands in AI search and what it would take to get you to the top.
          </p>
          <Link href="#contact" className="btn btn-primary" style={{ flexShrink: 0 }}>
            Free Consultation →
          </Link>
        </div>
      </div>
    </section>
  );
}
