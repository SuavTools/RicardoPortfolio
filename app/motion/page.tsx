import type { Metadata } from 'next';
import AmbientBackground from '../components/AmbientBackground';
import BespokeNavbar from '../components/BespokeNavbar';
import PassionsScroller from '../components/PassionsScroller';
import AsymmetricPortfolio from '../components/AsymmetricPortfolio';
import AboutSection from '../components/AboutSection';
import HeroContact from '../components/HeroContact';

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
        <h1 className="font-sans text-5xl sm:text-7xl font-black tracking-tight uppercase leading-[0.9]">Motion design</h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-zinc-500">Ricardo Moreira · 3 years in-house at SBS · After Effects, Premiere, Figma</p>
        <p className="mt-8 max-w-2xl text-lg text-zinc-300 leading-snug">
          End boards, promo graphics and campaign rollouts for TV, plus music videos I&apos;ve directed and cut.
        </p>
        <HeroContact />
      </section>

      <section className="master pb-8">
        <video
          src="/work/reel/reel.mp4"
          poster="/work/reel/poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          className="w-full h-auto block bg-zinc-900"
          aria-label="Showreel"
        />
        <p className="mt-3 text-sm text-zinc-500">Reel, 2024–26. End boards and promo graphics for SBS, and a music video I directed.</p>
      </section>

      <AsymmetricPortfolio />
      <PassionsScroller linkTo="#projects" />
      <AboutSection role="Motion designer" />
    </main>
  );
}
