import type { Metadata } from 'next';
import { CV } from '../data/cv';

export const metadata: Metadata = {
  title: 'Ricardo Moreira — CV',
  description: 'CV: digital & motion designer, three years in-house at SBS Australia.',
};

// A plain, printable CV. The PDF in /public/cv is printed from this page.
export default function CvPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-900 antialiased print:min-h-0">
      <style>{`@page { size: A4; margin: 14mm 14mm; } @media print { .no-print { display: none !important; } main { zoom: 0.86; } html, body { background: #fff !important; } }`}</style>
      <div className="mx-auto max-w-3xl px-4 sm:px-8 py-12 sm:py-16 print:p-0 print:max-w-none">
        <div className="no-print mb-10 flex justify-between text-sm">
          <a href="/" className="underline underline-offset-4">Portfolio</a>
          <a href="/cv/Ricardo_Moreira_CV.pdf" className="underline underline-offset-4">Download PDF</a>
        </div>

        <header className="border-b border-zinc-200 pb-6">
          <h1 className="font-sans text-4xl font-black tracking-tighter uppercase leading-none">{CV.name}</h1>
          <p className="mt-2 text-lg">{CV.role}</p>
          <p className="mt-3 text-sm text-zinc-600">
            {CV.location} · {CV.availability}
          </p>
          <p className="mt-2 text-sm flex flex-wrap gap-x-4 gap-y-1">
            {CV.links.map((l) => (
              <a key={l.href} href={l.href} className="underline underline-offset-4 decoration-zinc-300">
                {l.label}
              </a>
            ))}
          </p>
        </header>

        <p className="mt-6 text-[15px] leading-relaxed">{CV.summary}</p>

        <section className="mt-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Experience</h2>
          <div className="mt-4 space-y-6">
            {CV.experience.map((e) => (
              <div key={e.org} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-bold">
                    {e.title} <span className="font-normal text-zinc-600">· {e.org}</span>
                  </h3>
                  {e.when && <span className="text-sm text-zinc-500">{e.when}</span>}
                </div>
                <ul className="mt-2 space-y-1.5 text-[14px] leading-snug list-disc pl-5 marker:text-zinc-400">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Education</h2>
          {CV.education.map((e) => (
            <div key={e.title} className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-bold">
                {e.title} <span className="font-normal text-zinc-600">· {e.org}</span>
              </h3>
              {e.when && <span className="text-sm text-zinc-500">{e.when}</span>}
            </div>
          ))}
        </section>

        <section className="mt-8 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Tools</h2>
          <dl className="mt-3 space-y-1.5 text-[14px]">
            {CV.skills.map((s) => (
              <div key={s.group} className="grid grid-cols-[5rem_1fr] gap-4">
                <dt className="text-zinc-500">{s.group}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-8 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Also</h2>
          <p className="mt-3 text-[14px]">{CV.side}</p>
        </section>
      </div>
    </main>
  );
}
