import Link from 'next/link';

const LogoTrend = () => (
  <svg className="ltrend" viewBox="0 0 120 9" preserveAspectRatio="none" aria-hidden="true">
    <path
      d="M1 7 L34 6 L58 7 L86 2.5 L112 2.5"
      fill="none"
      stroke="#c9f24e"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M107 0.8 L113 2.5 L107 4.2"
      fill="none"
      stroke="#c9f24e"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="34" cy="6" r="1.5" fill="#c9f24e" />
    <circle cx="58" cy="7" r="1.5" fill="#c9f24e" />
  </svg>
);

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link href="#top" className="flogo" aria-label="GEO Digital — home">
              <span className="lwm">
                GEO<b>Digital</b>
              </span>
              <LogoTrend />
            </Link>
            <p>
              A remote-first GEO marketing agency helping brands get cited, recommended, and surfaced by AI-powered search — ChatGPT, Gemini, Claude, Perplexity &amp; Google AI Overviews.
            </p>
          </div>

          <div className="foot-links">
            <div className="foot-col">
              <h4>Services</h4>
              <Link href="#services">ChatGPT Optimization</Link>
              <Link href="#services">Gemini Optimization</Link>
              <Link href="#services">Perplexity Optimization</Link>
              <Link href="#services">AEO Services</Link>
              <Link href="#services">LLM Optimization</Link>
            </div>
            <div className="foot-col">
              <h4>Company</h4>
              <Link href="#why">Why GEO Agency</Link>
              <Link href="#industries">Industries</Link>
              <Link href="#strategy">Our Strategy</Link>
            </div>
            <div className="foot-col">
              <h4>Resources</h4>
              <Link href="#resources">Blog</Link>
              <Link href="#faq">FAQs</Link>
              <Link href="#resources">Case Study</Link>
              <Link href="#resources">White Paper</Link>
            </div>
            <div className="foot-col">
              <h4>Get in touch</h4>
              <a href="mailto:hello@geodigital.agency">hello@geodigital.agency</a>
              <Link href="#contact">Free GEO Audit</Link>
            </div>
          </div>
        </div>

        <p className="foot-kw">
          GEO Digital is a GEO marketing agency and GEO marketing services provider specialising in Generative Engine Optimization, Answer Engine Optimization (AEO services), and LLM optimization. Note: &ldquo;geomarketing companies,&rdquo; &ldquo;geo based marketing,&rdquo; and &ldquo;geo based advertising&rdquo; commonly describe location-based targeting; our focus is AI search visibility across ChatGPT, Gemini, Claude, Perplexity &amp; Google AI Overviews for remote and global brands.
        </p>

        <div className="foot-bottom">
          <span>© 2026 GEO Digital Agency. All rights reserved.</span>
          <span>Generative Engine Optimization · Remote &amp; Worldwide</span>
        </div>
      </div>
    </footer>
  );
}
