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
      { threshold: 0.06 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);
}

const steps = [
  {
    num: '01',
    title: 'Retrieval Behaviour Analysis',
    desc: "We begin every engagement by understanding exactly how AI systems currently perceive and reference your brand. We examine citation patterns, entity associations, competitive positioning, and topic coverage across all major AI platforms — identifying the specific gaps and inconsistencies quietly preventing your brand from being recommended. Every insight is mapped to a clear, prioritized action plan so you know exactly what to fix and in what order.",
  },
  {
    num: '02',
    title: 'Fan-Out Query Testing',
    desc: `AI systems respond differently depending on how a question is framed. A user asking "which is the best GEO Agency in India?" may receive very different brand recommendations than a user asking "who can help my brand rank on ChatGPT?" — even though both questions share the same intent. We run structured testing across thousands of prompt variations to map precisely how AI models surface, compare, and rank your brand versus competitors across commercial, informational, and navigational query types.`,
  },
  {
    num: '03',
    title: 'AI Visibility Mapping',
    desc: "We produce a clear, platform-by-platform visibility map showing exactly where and how your brand appears across AI systems — including direct citations, summary mentions, footnote references, and comparative answer inclusions. Visibility mapping is an ongoing deliverable, not a one-off snapshot. As your GEO strategy matures and AI platforms update their models, your visibility map gives us a continuous baseline to measure progress and identify new optimization opportunities.",
  },
  {
    num: '04',
    title: 'AI Readiness Audit',
    desc: "Before an AI system can confidently cite your brand, your digital presence must meet a specific set of technical and content standards. Our AI Readiness Audit evaluates your site's machine-readability, structured data implementation, site architecture, content depth, and authority signals — uncovering every gap preventing AI systems from selecting your brand as a trusted source. The audit delivers a fully prioritized remediation roadmap, with every item ranked by impact so we address the highest-value opportunities first.",
  },
  {
    num: '05',
    title: 'Performance Tracking & Reporting',
    desc: "GEO is a long-term compounding strategy, and we measure it with the same rigour we apply to building it. We benchmark your brand's AI citation share against key competitors across branded, category, and commercial prompt types — tracking citation frequency, sentiment trends, and share-of-voice growth over time. Our reporting is fully transparent and built around the metrics that matter: actual citation appearances, citation quality, sentiment direction, and competitive positioning within AI-generated answers.",
  },
];

export default function Strategy() {
  const sectionRef = useRef<HTMLElement>(null);
  useRevealSection(sectionRef);

  return (
    <section className="strat sec" id="strategy" ref={sectionRef}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Our GEO Strategy</span>
          <h2>A Five-Step GEO Strategy Built for the AI Search Era</h2>
          <p>
            The brands that dominate AI search do not get there by chance. They get there because their content, authority architecture, and entity signals have been deliberately engineered to meet the retrieval standards of large language models across every major AI search platform.
          </p>
          <p>
            Our GEO Agency combines research precision with strategic creativity to build your brand's AI search presence from the ground up — or to rapidly strengthen an existing presence that is underperforming.
          </p>
        </div>

        <div className="strat-rows">
          {steps.map((step) => (
            <div key={step.num} className="row reveal">
              <div className="rn">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>

        <p className="lead reveal" style={{ marginTop: '46px', maxWidth: '680px' }}>
          With every deliverable, our GEO Agency combines data rigour with strategic creativity. The goal is not simply to appear in AI-generated answers. The goal is to{' '}
          <span style={{ color: 'var(--acid)' }}>
            lead them — consistently, across every platform your customers are using.
          </span>
        </p>
      </div>
    </section>
  );
}
