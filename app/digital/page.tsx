import type { Metadata } from 'next';
import AmbientBackground from '../components/AmbientBackground';
import BespokeNavbar from '../components/BespokeNavbar';
import CaseStudyList from '../components/CaseStudyList';
import AboutSection from '../components/AboutSection';
import { DIGITAL_CASES, OTHER_WORK } from '../data/digital';

export const metadata: Metadata = {
  title: 'Ricardo Moreira — Digital design',
  description: 'Designer who builds front-end in React and Next.js.',
};

export default function DigitalPage() {
  return (
    <main className="overflow-x-clip antialiased selection:bg-brand-yellow selection:text-zinc-950 relative text-zinc-50">
      <AmbientBackground />
      <BespokeNavbar />

      <section className="master pt-48 pb-28">
        <h1 className="font-sans text-5xl sm:text-7xl font-black tracking-tighter uppercase leading-[0.9]">Digital design</h1>
        <p className="mt-8 max-w-2xl text-lg text-zinc-300 leading-snug">
          I design and build front-end, mostly in React and Next.js. Before that, and still, key art and motion for TV.
        </p>
      </section>

      <section className="master pb-28">
        <CaseStudyList cases={DIGITAL_CASES} />
      </section>

      <section className="master py-24 border-t border-zinc-900">
        <p className="max-w-2xl text-zinc-400 leading-relaxed">{OTHER_WORK}</p>
      </section>

      <AboutSection />
    </main>
  );
}
