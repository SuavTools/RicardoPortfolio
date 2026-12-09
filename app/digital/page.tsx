import type { Metadata } from 'next';
import AmbientBackground from '../components/AmbientBackground';
import BespokeNavbar from '../components/BespokeNavbar';
import CaseStudyList from '../components/CaseStudyList';
import AboutSection from '../components/AboutSection';
import HeroContact from '../components/HeroContact';
import AsymmetricPortfolio from '../components/AsymmetricPortfolio';
import { DIGITAL_ORDER } from '../data/work';
import { DIGITAL_CASES, INTRO, PATH, SITE_TREE } from '../data/digital';

export const metadata: Metadata = {
  title: 'Ricardo Moreira — Digital design',
  description: 'Digital designer: campaign rollouts across sizes, screens and languages in Figma, plus front-end side projects in React.',
};

export default function DigitalPage() {
  return (
    <main className="overflow-x-clip antialiased selection:bg-brand-yellow selection:text-zinc-950 relative text-zinc-50">
      <AmbientBackground />
      <BespokeNavbar />

      <section className="master pt-48 pb-28">
        <h1 className="font-sans text-5xl sm:text-7xl font-black tracking-tight uppercase leading-[0.9]">Digital design</h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-zinc-500">Ricardo Moreira · 3 years in-house at SBS · Figma, motion, a bit of code</p>
        <p className="mt-8 max-w-2xl text-lg text-zinc-300 leading-snug">
          Most of my day job is campaign rollouts across display, social, digital screens and print: one idea taken through dozens of sizes, messages and languages, usually set up as components in Figma so a change goes through everything at once.
        </p>
        <p className="mt-4 max-w-2xl text-lg text-zinc-400 leading-snug">
          I&apos;m curious about what happens after a file ships, too: how it performs, why one banner beats another, and how search and the numbers should shape the next round. I want to move closer to digital product and the strategy behind it, not just push pixels.
        </p>
        <HeroContact />
      </section>

      <AsymmetricPortfolio heading="Campaign rollouts." order={DIGITAL_ORDER} showMusicVideo={false} showDigitalRow={false} />

      <section className="master pt-16 pb-28 border-t border-zinc-900">
        <h2 className="font-sans text-4xl font-black tracking-tight sm:text-6xl uppercase">On the side.</h2>
        <p className="mt-8 mb-24 max-w-2xl text-lg text-zinc-300 leading-snug">{INTRO}</p>
        <CaseStudyList cases={DIGITAL_CASES} />
      </section>

      <section className="master py-24 border-t border-zinc-900 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <h2 className="lg:col-span-5 font-sans text-3xl sm:text-4xl font-black tracking-tight uppercase">How I&apos;ve been learning</h2>
        <div className="lg:col-span-7 space-y-6">
          {PATH.map((p) => (
            <p key={p.step} className="text-zinc-400 leading-relaxed">
              <span className="text-zinc-100 font-bold">{p.step}.</span> {p.text}
            </p>
          ))}
        </div>
      </section>

      <section className="master py-24 border-t border-zinc-900 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-sans text-3xl sm:text-4xl font-black tracking-tight uppercase">Folder structure</h2>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
            This site, roughly. Keeping the words apart from the layout was one of the first things that made a project feel less messy to me.
          </p>
        </div>
        <pre className="lg:col-span-7 overflow-x-auto text-[13px] leading-relaxed text-zinc-300 font-mono bg-zinc-950/60 border border-zinc-900 p-6">
          {SITE_TREE}
        </pre>
      </section>

      <AboutSection role="Digital designer" />
    </main>
  );
}
