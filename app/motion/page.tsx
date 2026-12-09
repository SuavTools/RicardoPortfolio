import type { Metadata } from 'next';
import AmbientBackground from '../components/AmbientBackground';
import BespokeNavbar from '../components/BespokeNavbar';
import PassionsScroller from '../components/PassionsScroller';
import AsymmetricPortfolio from '../components/AsymmetricPortfolio';
import AboutSection from '../components/AboutSection';

export const metadata: Metadata = {
  title: 'Ricardo Moreira — Motion design',
  description: 'Motion designer: end boards, promos and campaign graphics for SBS, plus music videos I direct and cut.',
};

export default function MotionPage() {
  return (
    <main className="overflow-x-clip antialiased selection:bg-brand-yellow selection:text-zinc-950 relative text-zinc-50">
      <AmbientBackground />
      <BespokeNavbar />

      <section className="master pt-48 pb-16">
        <h1 className="font-sans text-5xl sm:text-7xl font-black tracking-tighter uppercase leading-[0.9]">Motion design</h1>
        <p className="mt-8 max-w-2xl text-lg text-zinc-300 leading-snug">
          End boards, promos, title cards and key art for TV, plus music videos I&apos;ve directed and cut.
        </p>
      </section>

      <AsymmetricPortfolio />
      <PassionsScroller linkTo="#projects" />
      <AboutSection role="Motion designer" />
    </main>
  );
}
