'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/* ─── Types ─── */
interface AIOption {
  name: string;
  url: string;
  description: string;
  icon: React.ReactNode;
  accent: string;
}

/* ─── SVG Icons ─── */
const ChatGPTIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
      fill="currentColor"
    />
  </svg>
);

const ClaudeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm.5 14.5h-1v-5h1v5zm0-7h-1V8h1v1.5z"
      fill="currentColor"
    />
    <path
      d="M11.9 5.5C8.36 5.5 5.5 8.36 5.5 11.9c0 3.54 2.86 6.4 6.4 6.4 3.54 0 6.4-2.86 6.4-6.4 0-3.54-2.86-6.4-6.4-6.4zm.95 10.2l-1.9-4.65-1.9 4.65H7.8l2.85-6.8h.7l2.85 6.8h-1.35z"
      fill="currentColor"
    />
  </svg>
);

const PerplexityIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SparkleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const ExternalIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ─── AI Options Data ─── */
const AI_OPTIONS: AIOption[] = [
  {
    name: 'ChatGPT',
    url: 'https://chat.openai.com',
    description: 'OpenAI · GPT-4o',
    accent: '#10a37f',
    icon: <ChatGPTIcon />,
  },
  {
    name: 'Claude',
    url: 'https://claude.ai',
    description: 'Anthropic · Claude 3.5',
    accent: '#d97757',
    icon: <ClaudeIcon />,
  },
  {
    name: 'Perplexity',
    url: 'https://www.perplexity.ai',
    description: 'Perplexity · AI Search',
    accent: '#20b8cd',
    icon: <PerplexityIcon />,
  },
];

/* ─── Component ─── */
export default function AskAIWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Avoid hydration mismatch — render only on client
  useEffect(() => {
    setMounted(true);
  }, []);

  // Close on outside click
  const handleOutsideClick = useCallback(
    (e: MouseEvent) => {
      if (
        isOpen &&
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    },
    [isOpen]
  );

  // Close on Escape key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    },
    [isOpen]
  );

  useEffect(() => {
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleOutsideClick, handleKeyDown]);

  const openAI = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (!mounted) return null;

  return (
    <>
      {/* ── Styles ── */}
      <style>{`
        /* ── Widget root ── */
        .ask-ai-root {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 12px;
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* ── Popup Panel ── */
        .ask-ai-panel {
          width: 292px;
          /* Dark premium panel — matches --panel / --panel-2 from globals.css */
          background: #16180f;
          border-radius: 20px;
          border: 1px solid rgba(231, 255, 160, 0.12);
          box-shadow:
            0 0 0 1px rgba(0,0,0,0.4),
            0 8px 24px rgba(0,0,0,0.5),
            0 24px 56px rgba(0,0,0,0.45),
            0 0 80px rgba(201,242,78,0.04);
          overflow: hidden;
          transform-origin: bottom right;
          transition:
            opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1),
            transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
          /* Ambient glow at top matching hero radial gradient */
          position: relative;
        }
        /* Hero-style ambient light at top of panel */
        .ask-ai-panel::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 120px;
          background: radial-gradient(ellipse 200px 80px at 50% -10%, rgba(201,242,78,0.10), transparent 70%);
          pointer-events: none;
          z-index: 0;
        }
        .ask-ai-panel[data-open="false"] {
          opacity: 0;
          transform: scale(0.88) translateY(8px);
          pointer-events: none;
        }
        .ask-ai-panel[data-open="true"] {
          opacity: 1;
          transform: scale(1) translateY(0);
          pointer-events: auto;
        }

        /* ── Panel Header ── */
        .ask-ai-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 15px 16px 13px;
          /* Slightly deeper than panel — matches --ink-2 */
          background: linear-gradient(135deg, #0b0c0a 0%, #121311 100%);
          border-bottom: 1px solid rgba(231, 255, 160, 0.12);
          position: relative;
          z-index: 1;
        }
        .ask-ai-header-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        /* Acid-green icon badge — same as eyebrow dots in hero */
        .ask-ai-header-icon {
          width: 32px;
          height: 32px;
          border-radius: 9px;
          background: linear-gradient(135deg, #c9f24e 0%, #a8d62f 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0b0c0a;
          flex-shrink: 0;
          box-shadow: 0 0 14px rgba(201,242,78,0.35);
        }
        .ask-ai-header-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        /* --cream text matching hero headings */
        .ask-ai-title {
          font-size: 13px;
          font-weight: 700;
          color: #f3f1e6;
          letter-spacing: -0.01em;
          line-height: 1.2;
        }
        /* --muted text matching hero subtitles */
        .ask-ai-subtitle {
          font-size: 10.5px;
          color: #a3a79a;
          font-weight: 400;
          letter-spacing: 0.02em;
          font-family: 'JetBrains Mono', monospace;
          text-transform: uppercase;
        }
        /* Close button — ghost style matching header nav */
        .ask-ai-close {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          border: 1px solid rgba(231, 255, 160, 0.10);
          background: rgba(231, 255, 160, 0.04);
          color: #71756a;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
          flex-shrink: 0;
        }
        .ask-ai-close:hover {
          background: rgba(231, 255, 160, 0.08);
          border-color: rgba(231, 255, 160, 0.18);
          color: #f3f1e6;
        }
        .ask-ai-close:focus-visible {
          outline: 2px solid #c9f24e;
          outline-offset: 2px;
        }

        /* ── Options List ── */
        .ask-ai-options {
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 3px;
          position: relative;
          z-index: 1;
        }

        /* ── Single Option ── */
        .ask-ai-option {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 12px;
          border-radius: 12px;
          /* Subtle --line border, transparent by default */
          border: 1px solid transparent;
          background: transparent;
          cursor: pointer;
          text-align: left;
          width: 100%;
          transition:
            background 0.16s ease,
            border-color 0.16s ease,
            transform 0.16s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
          overflow: hidden;
        }
        /* Hover: dark card surface matching --panel-2 */
        .ask-ai-option:hover {
          transform: translateY(-1px) scale(1.01);
          background: rgba(27, 29, 20, 0.9);
          border-color: rgba(231, 255, 160, 0.12);
        }
        .ask-ai-option:active {
          transform: translateY(0) scale(0.99);
        }
        .ask-ai-option:focus-visible {
          outline: 2px solid #c9f24e;
          outline-offset: 1px;
        }
        /* Icon bubble — dark with accent tint, matching dashboard tiles */
        .ask-ai-option-icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease;
          /* Dark base + accent tint — matches --panel-2 logic */
          background: var(--option-icon-bg, rgba(27,29,20,0.8));
          border: 1px solid var(--option-border, rgba(231,255,160,0.08));
          color: var(--option-accent, #c9f24e);
        }
        .ask-ai-option:hover .ask-ai-option-icon {
          transform: scale(1.08);
          box-shadow: 0 0 16px var(--option-glow, rgba(201,242,78,0.20));
        }
        .ask-ai-option-text {
          flex: 1;
          min-width: 0;
        }
        /* --cream for primary label */
        .ask-ai-option-name {
          font-size: 13.5px;
          font-weight: 650;
          color: #f3f1e6;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }
        /* --muted for description */
        .ask-ai-option-desc {
          font-size: 10.5px;
          color: #71756a;
          margin-top: 2px;
          font-weight: 400;
          font-family: 'JetBrains Mono', monospace;
          letter-spacing: 0.01em;
        }
        .ask-ai-option-arrow {
          color: #71756a;
          flex-shrink: 0;
          transition: color 0.16s ease, transform 0.16s ease;
        }
        .ask-ai-option:hover .ask-ai-option-arrow {
          color: var(--option-accent, #c9f24e);
          transform: translateX(2px) translateY(-2px);
        }

        /* ── Panel Footer ── */
        .ask-ai-footer {
          padding: 9px 14px 12px;
          border-top: 1px solid rgba(231, 255, 160, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          position: relative;
          z-index: 1;
        }
        /* --muted-2 for footer meta text */
        .ask-ai-footer-text {
          font-size: 10px;
          color: #71756a;
          font-weight: 400;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          font-family: 'JetBrains Mono', monospace;
        }
        /* Acid dot separator — matching eyebrow blip style */
        .ask-ai-footer-dot {
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: rgba(201,242,78,0.35);
        }

        /* ── Trigger Button ── */
        /* Kept identical in look — acid-green gradient is already on-brand */
        .ask-ai-trigger {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0 20px 0 14px;
          height: 46px;
          border-radius: 100px;
          border: none;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition:
            transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
            box-shadow 0.2s ease;
          background: linear-gradient(135deg, #c9f24e 0%, #a8d62f 100%);
          box-shadow:
            0 2px 8px rgba(0,0,0,0.35),
            0 6px 20px rgba(201,242,78,0.30),
            inset 0 1px 0 rgba(255,255,255,0.28);
          white-space: nowrap;
        }
        .ask-ai-trigger::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 60%);
          border-radius: inherit;
        }
        .ask-ai-trigger:hover {
          transform: translateY(-2px) scale(1.03);
          box-shadow:
            0 4px 14px rgba(0,0,0,0.40),
            0 10px 30px rgba(201,242,78,0.40),
            inset 0 1px 0 rgba(255,255,255,0.28);
        }
        .ask-ai-trigger:active {
          transform: translateY(0) scale(0.98);
        }
        .ask-ai-trigger:focus-visible {
          outline: 2px solid #f3f1e6;
          outline-offset: 3px;
        }
        .ask-ai-trigger[aria-expanded="true"] {
          box-shadow:
            0 2px 6px rgba(0,0,0,0.30),
            0 4px 14px rgba(201,242,78,0.22),
            inset 0 1px 0 rgba(255,255,255,0.18);
        }
        .ask-ai-trigger-icon {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          background: rgba(11,12,10,0.18);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0b0c0a;
          flex-shrink: 0;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .ask-ai-trigger:hover .ask-ai-trigger-icon {
          transform: rotate(20deg) scale(1.1);
        }
        .ask-ai-trigger[aria-expanded="true"] .ask-ai-trigger-icon {
          transform: rotate(45deg);
        }
        .ask-ai-trigger-label {
          font-size: 13.5px;
          font-weight: 700;
          color: #0b0c0a;
          letter-spacing: -0.01em;
        }

        /* ── Pulse ring on trigger ── */
        @keyframes ask-ai-pulse {
          0%   { transform: scale(1);   opacity: 0.55; }
          70%  { transform: scale(1.65); opacity: 0;   }
          100% { transform: scale(1.65); opacity: 0;   }
        }
        .ask-ai-pulse {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          border: 2px solid rgba(201,242,78,0.55);
          animation: ask-ai-pulse 2.6s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          pointer-events: none;
        }
        .ask-ai-trigger[aria-expanded="true"] .ask-ai-pulse {
          display: none;
        }

        /* ── Mobile ── */
        @media (max-width: 480px) {
          .ask-ai-root {
            bottom: 16px;
            right: 16px;
          }
          .ask-ai-panel {
            width: calc(100vw - 32px);
            max-width: 320px;
          }
        }
      `}</style>

      {/* ── Widget Root ── */}
      <div className="ask-ai-root" role="region" aria-label="Ask AI Assistant">
        {/* Popup Panel */}
        <div
          ref={panelRef}
          className="ask-ai-panel"
          data-open={String(isOpen)}
          role="dialog"
          aria-modal="false"
          aria-label="Choose an AI assistant"
          aria-hidden={!isOpen}
        >
          {/* Header */}
          <div className="ask-ai-header">
            <div className="ask-ai-header-left">
              <div className="ask-ai-header-icon" aria-hidden="true">
                <SparkleIcon />
              </div>
              <div className="ask-ai-header-text">
                <span className="ask-ai-title">Ask AI</span>
                <span className="ask-ai-subtitle">Choose your AI assistant</span>
              </div>
            </div>
            <button
              className="ask-ai-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close AI assistant panel"
            >
              <CloseIcon />
            </button>
          </div>

          {/* Options */}
          <div className="ask-ai-options" role="list">
            {AI_OPTIONS.map((option, i) => {
              const hexToRgb = (hex: string) => {
                const r = parseInt(hex.slice(1, 3), 16);
                const g = parseInt(hex.slice(3, 5), 16);
                const b = parseInt(hex.slice(5, 7), 16);
                return `${r},${g},${b}`;
              };
              const rgb = hexToRgb(option.accent);
              return (
                <button
                  key={option.name}
                  className="ask-ai-option"
                  role="listitem"
                  style={
                    {
                      '--option-accent': option.accent,
                      '--option-icon-bg': `rgba(${rgb},0.12)`,
                      '--option-border': `rgba(${rgb},0.18)`,
                      '--option-glow': `rgba(${rgb},0.22)`,
                    } as React.CSSProperties
                  }
                  onClick={() => openAI(option.url)}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  aria-label={`Open ${option.name} in new tab`}
                >
                  <span className="ask-ai-option-icon" aria-hidden="true">
                    {option.icon}
                  </span>
                  <span className="ask-ai-option-text">
                    <span className="ask-ai-option-name">{option.name}</span>
                    <span className="ask-ai-option-desc">{option.description}</span>
                  </span>
                  <span className="ask-ai-option-arrow" aria-hidden="true">
                    <ExternalIcon />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Footer */}
          <div className="ask-ai-footer">
            <span className="ask-ai-footer-text">Opens in new tab</span>
            <span className="ask-ai-footer-dot" aria-hidden="true" />
            <span className="ask-ai-footer-text">No data shared</span>
          </div>
        </div>

        {/* Trigger Button */}
        <button
          ref={buttonRef}
          className="ask-ai-trigger"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
        >
          <span className="ask-ai-pulse" aria-hidden="true" />
          <span className="ask-ai-trigger-icon" aria-hidden="true">
            <SparkleIcon />
          </span>
          <span className="ask-ai-trigger-label">Ask AI</span>
        </button>
      </div>
    </>
  );
}
