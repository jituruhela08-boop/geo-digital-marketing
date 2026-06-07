/**
 * /blog — Blog Listing Page
 *
 * This route is intentionally left as a thin shell.
 * Populate it by fetching posts from your Payload CMS local API:
 *
 *   import { getPayload } from 'payload'
 *   import config from '@payload-config'
 *
 *   const payload = await getPayload({ config })
 *   const { docs } = await payload.find({ collection: 'posts', limit: 20 })
 *
 * Then render docs as you see fit using GEO Digital's design tokens from globals.css.
 */

import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog — GEO Digital Agency',
  description:
    'GEO marketing insights, AI search trends, and practical Generative Engine Optimization tactics from the GEO Digital team.',
};

export default function BlogPage() {
  return (
    <>
      {/* Import Header/Footer from your existing layout or add them here */}
      <main style={{ minHeight: '60vh', padding: '96px 28px', maxWidth: '1200px', margin: '0 auto' }}>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'var(--acid)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          GEO Digital · Blog
        </span>
        <h1
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            margin: '20px 0 16px',
            color: 'var(--cream)',
          }}
        >
          Insights from the AI Search Front Line
        </h1>
        <p style={{ color: 'var(--muted)', maxWidth: '640px', marginBottom: '48px' }}>
          GEO marketing tactics, AI search trends, and breakdowns of how ChatGPT, Gemini, and Perplexity choose what to cite.
        </p>

        {/* ── Replace this placeholder with your Payload CMS post list ── */}
        <div
          style={{
            border: '1px dashed var(--line)',
            borderRadius: '18px',
            padding: '48px 36px',
            textAlign: 'center',
            color: 'var(--muted)',
          }}
        >
          <p style={{ marginBottom: '16px' }}>
            Connect your Payload CMS <code style={{ color: 'var(--acid)' }}>posts</code> collection here.
          </p>
          <Link href="/" className="btn btn-ghost" style={{ display: 'inline-flex', borderRadius: '100px', padding: '10px 20px', border: '1px solid var(--line)', color: 'var(--cream)', textDecoration: 'none', fontSize: '0.9rem' }}>
            ← Back to Home
          </Link>
        </div>
      </main>
    </>
  );
}
