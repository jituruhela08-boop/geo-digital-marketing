/**
 * /blog/[slug] — Individual Blog Post Page
 *
 * Fetch the post from Payload CMS local API:
 *
 *   import { getPayload } from 'payload'
 *   import config from '@payload-config'
 *   import { notFound } from 'next/navigation'
 *
 *   const payload = await getPayload({ config })
 *   const { docs } = await payload.find({
 *     collection: 'posts',
 *     where: { slug: { equals: params.slug } },
 *     limit: 1,
 *   })
 *   if (!docs[0]) notFound()
 *   const post = docs[0]
 */

import Link from 'next/link';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `${slug} — GEO Digital Blog`,
    description: 'GEO marketing insight from GEO Digital Agency.',
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;

  return (
    <main
      style={{
        minHeight: '60vh',
        padding: '96px 28px',
        maxWidth: '860px',
        margin: '0 auto',
      }}
    >
      <Link
        href="/blog"
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '12px',
          color: 'var(--acid)',
          textDecoration: 'none',
          letterSpacing: '0.12em',
        }}
      >
        ← All Posts
      </Link>

      <h1
        style={{
          fontFamily: "'Bricolage Grotesque', sans-serif",
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 700,
          letterSpacing: '-0.02em',
          margin: '24px 0 12px',
          color: 'var(--cream)',
        }}
      >
        Post: <span style={{ color: 'var(--acid)' }}>{slug}</span>
      </h1>

      {/* ── Replace this placeholder with your Payload CMS rich-text renderer ── */}
      <div
        style={{
          border: '1px dashed var(--line)',
          borderRadius: '18px',
          padding: '48px 36px',
          textAlign: 'center',
          color: 'var(--muted)',
          marginTop: '40px',
        }}
      >
        <p>
          Connect your Payload CMS{' '}
          <code style={{ color: 'var(--acid)' }}>posts</code> collection and render post content here.
        </p>
      </div>
    </main>
  );
}
