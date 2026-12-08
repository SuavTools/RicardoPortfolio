import type { Metadata } from 'next';
import Link from 'next/link';
import AmbientBackground from '../components/AmbientBackground';
import BespokeNavbar from '../components/BespokeNavbar';
import CaseStudyList from '../components/CaseStudyList';
import AboutSection from '../components/AboutSection';
import { DIGITAL_CASES, MICRO_TOOLS, TOOLKIT } from '../data/digital';

export const metadata: Metadata = {
  title: 'Ricardo Moreira — Digital design & front-end',
  description: 'Digital designer who builds: React from the root, systems that talk to each other, and AI wired into the workflow.',
};

export default function DigitalPage() {
  return (
    <main className="overflow-x-clip antialiased selection:bg-brand-yellow selection:text-zinc-950 relative text-zinc-50">
      <AmbientBackground />
      <BespokeNavbar />

      <section className="master min-h-[90vh] flex flex-col justify-end pb-24 pt-40">
        <div className="font-mono text-xs uppercase tracking-wider text-zinc-600 mb-8">Digital design × front-end</div>
        <h1 className="font-sans text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-[0.88] max-w-5xl">
          I design it.
          <br />
          Then I build it.
        </h1>
        <p className="mt-10 max-w-2xl text-lg sm:text-xl text-zinc-300 leading-snug">
          React from the root, systems that talk to each other, and AI wired into the workflow so the repetitive parts disappear.
          My eye comes from key art and motion for national TV.
        </p>
        <div className="mt-10 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-wider">
          <a href="#work" className="link-accent">Selected builds ↓</a>
          <Link href="/motion" className="link-accent">Motion folio →</Link>
          <a href="#contact" className="link-accent">Contact</a>
        </div>
      </section>

      <section id="work" className="master py-24 border-t border-zinc-900">
        <h2 className="font-sans text-4xl sm:text-6xl font-black tracking-tighter uppercase mb-20">Selected builds.</h2>
        <CaseStudyList cases={DIGITAL_CASES} />
      </section>

      <section className="master py-24 border-t border-zinc-900 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <h2 className="font-sans text-3xl sm:text-4xl font-black tracking-tighter uppercase">Micro-tools.</h2>
          <p className="mt-4 text-sm text-zinc-400 leading-relaxed max-w-xs">
            Small things I built because a workflow annoyed me. I&apos;ve been doing this since the days of pasting GPT output into a terminal by hand.
          </p>
        </div>
        <ul className="lg:col-span-8 divide-y divide-zinc-900 border-y border-zinc-900">
          {MICRO_TOOLS.map((t) => (
            <li key={t.name} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
              <div className="sm:col-span-4 font-sans font-bold uppercase tracking-tight">
                {t.href ? (
                  <a href={t.href} target="_blank" rel="noopener noreferrer" className="link-accent">
                    {t.name} ↗
                  </a>
                ) : (
                  t.name
                )}
              </div>
              <div className="sm:col-span-8 text-sm text-zinc-400 leading-relaxed">{t.what}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="master py-24 border-t border-zinc-900 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <h2 className="lg:col-span-4 font-sans text-3xl sm:text-4xl font-black tracking-tighter uppercase">Toolkit.</h2>
        <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 text-zinc-300">
          {TOOLKIT.map((t) => (
            <li key={t} className="border-b border-zinc-900 pb-3">{t}</li>
          ))}
        </ul>
      </section>

      <AboutSection />
    </main>
  );
}
