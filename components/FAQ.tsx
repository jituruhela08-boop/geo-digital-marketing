'use client';

import { useState, useRef, useEffect } from 'react';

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

const faqs = [
  {
    q: 'What is a GEO marketing agency?',
    a: 'A GEO marketing agency optimises your brand for Generative Engine Optimization — so AI systems like ChatGPT, Gemini, Claude, and Perplexity understand, trust, and cite you. GEO Digital combines semantic SEO, answer-first content, schema, entity optimisation, and AI visibility tracking into one growth system.',
  },
  {
    q: 'What do your GEO marketing services include?',
    a: 'Our GEO marketing services cover ChatGPT, Gemini, and Perplexity optimization, Answer Engine Optimization (AEO services), LLM optimization, entity and schema engineering, retrieval behaviour analysis, visibility mapping, and performance reporting.',
  },
  {
    q: 'What is the difference between GEO, AEO and SEO?',
    a: 'SEO ranks pages in search results. AEO (Answer Engine Optimization) structures content to win direct answers and citations. GEO (Generative Engine Optimization) engineers how AI models retrieve and reference your brand. The strongest strategy uses all three together.',
  },
  {
    q: 'Is GEO the same as geomarketing or geo-based marketing?',
    a: 'Not quite. Terms like geomarketing, geo based marketing, and geo based advertising usually refer to location-based targeting. At GEO Digital, GEO stands for Generative Engine Optimization — optimising your brand for AI answer engines. If you searched for geomarketing companies but want visibility inside AI answers, GEO is what you need.',
  },
  {
    q: 'Do you work with remote and global businesses?',
    a: 'Yes. GEO Digital is a remote-first agency. We deliver GEO advertising and marketing for clients across India and worldwide, with strategy, collaboration, and reporting handled entirely online.',
  },
  {
    q: 'Which AI platforms do you optimize for?',
    a: 'We optimise for ChatGPT, Gemini, Claude, Perplexity, Google AI Overviews, and other answer engines and large language models.',
  },
  {
    q: 'How soon will we see results from GEO?',
    a: 'GEO compounds over time. Early citation and visibility gains often appear within weeks, with momentum building as authority, entity clarity, and content depth strengthen across AI systems.',
  },
];

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  const answerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = answerRef.current;
    if (!el) return;
    el.style.maxHeight = isOpen ? `${el.scrollHeight}px` : '0';
  }, [isOpen]);

  return (
    <div className={`faq-item${isOpen ? ' open' : ''}`}>
      <button className="faq-q" onClick={onToggle}>
        {question}
        <span className="qi">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      <div className="faq-a" ref={answerRef}>
        <p>{answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  useRevealSection(sectionRef);

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <section className="sec" id="faq" style={{ paddingTop: 0 }} ref={sectionRef}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">GEO &amp; AEO FAQ</span>
          <h2>Questions teams ask before choosing a GEO agency.</h2>
          <p>
            Short, structured answers help readers — and AI systems — understand exactly what GEO Digital does and how GEO marketing differs from related terms.
          </p>
        </div>
        <div className="faq-list reveal">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
