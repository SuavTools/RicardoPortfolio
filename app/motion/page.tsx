import type { Metadata } from 'next';
import Link from 'next/link';
import AmbientBackground from '../components/AmbientBackground';
import BespokeNavbar from '../components/BespokeNavbar';
import PassionsScroller from '../components/PassionsScroller';
import AsymmetricPortfolio from '../components/AsymmetricPortfolio';
import AboutSection from '../components/AboutSection';

export const metadata: Metadata = {
  title: 'Ricardo Moreira — Motion design',
  description: 'Motion designer: end boards, promos, title cards, key art and music videos for national TV.',
};

export default function MotionPage() {
  return (
    <main className="overflow-x-clip antialiased selection:bg-brand-yellow selection:text-zinc-950 relative text-zinc-50">
      <AmbientBackground />
      <BespokeNavbar />

      <section className="master min-h-[80vh] flex flex-col justify-end pb-24 pt-40">
        <div className="font-mono text-xs uppercase tracking-wider text-zinc-600 mb-8">Motion design</div>
        <h1 className="font-sans text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-[0.88] max-w-5xl">
          Timing that
          <br />
          feels right.
        </h1>
        <p className="mt-10 max-w-2xl text-lg sm:text-xl text-zinc-300 leading-snug">
          End boards, promos, title cards and key art for national TV, plus music videos from storyboard to grade.
        </p>
        <div className="mt-10 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-wider">
          <a href="#projects" className="link-accent">Work ↓</a>
          <Link href="/digital" className="link-accent">Digital folio →</Link>
          <a href="#contact" className="link-accent">Contact</a>
        </div>
      </section>

      <AsymmetricPortfolio />
      <PassionsScroller linkTo="#projects" />
      <AboutSection />
    </main>
  );
}
