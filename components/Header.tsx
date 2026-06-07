'use client';

import { useState, useRef, useEffect } from 'react';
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

const IconList = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 5h16M4 12h16M4 19h10" />
  </svg>
);

const IconCircleQ = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 .9-1 1.7M12 17h.01" />
  </svg>
);

const IconChart = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 3v18h18" />
    <path d="M7 14l3-3 3 3 5-6" />
  </svg>
);

const IconDoc = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
    <path d="M14 3v5h5M9 13h6M9 17h6" />
  </svg>
);

const IconChevron = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const closeAll = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isMobile = () => typeof window !== 'undefined' && window.innerWidth <= 860;

  const handleDropdownClick = (e: React.MouseEvent) => {
    if (isMobile()) {
      e.preventDefault();
      setDropdownOpen((v) => !v);
    }
  };

  return (
    <header>
      <nav ref={navRef}>
        <Link href="#top" className="logo" aria-label="GEO Digital — home">
          <span className="lwm">
            GEO<b>Digital</b>
          </span>
          <LogoTrend />
        </Link>

        <div className={`nav-links${mobileOpen ? ' open' : ''}`} id="navLinks">
          <Link href="#why" onClick={closeAll}>
            Why GEO
          </Link>
          <Link href="#services" onClick={closeAll}>
            Services
          </Link>
          <Link href="#strategy" onClick={closeAll}>
            Strategy
          </Link>
          <Link href="#industries" onClick={closeAll}>
            Industries
          </Link>

          <div className={`nav-item${dropdownOpen ? ' open' : ''}`}>
            <button className="dd-trigger" onClick={handleDropdownClick}>
              Resources
              <IconChevron />
            </button>
            <div className="dropdown">
              <Link className="dd-item" href="#resources" onClick={closeAll}>
                <span className="di">
                  <IconList />
                </span>
                <span>
                  <span className="dt">Blog</span>
                  <span className="ds">GEO marketing insights &amp; AI search trends</span>
                </span>
              </Link>
              <Link className="dd-item" href="#faq" onClick={closeAll}>
                <span className="di">
                  <IconCircleQ />
                </span>
                <span>
                  <span className="dt">FAQs</span>
                  <span className="ds">Answers to common GEO questions</span>
                </span>
              </Link>
              <Link className="dd-item" href="#resources" onClick={closeAll}>
                <span className="di">
                  <IconChart />
                </span>
                <span>
                  <span className="dt">Case Study</span>
                  <span className="ds">Real brands winning AI citations</span>
                </span>
              </Link>
              <Link className="dd-item" href="#resources" onClick={closeAll}>
                <span className="di">
                  <IconDoc />
                </span>
                <span>
                  <span className="dt">White Paper</span>
                  <span className="ds">Deep research on generative search</span>
                </span>
              </Link>
            </div>
          </div>

          <Link href="#contact" className="btn btn-primary" onClick={closeAll}>
            Get Free GEO Audit
          </Link>
        </div>

        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
}
