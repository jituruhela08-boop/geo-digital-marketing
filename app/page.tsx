import AskAIWidget from '@/components/AskAIWidget';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import StatsStrip from '@/components/StatsStrip';
import WhyGeo from '@/components/WhyGeo';
import Services from '@/components/Services';
import Strategy from '@/components/Strategy';
import Industries from '@/components/Industries';
import Resources from '@/components/Resources';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <StatsStrip />
        <WhyGeo />
        <Services />
        <Strategy />
        <Industries />
        <Resources />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <AskAIWidget />
    </>
  );
}
