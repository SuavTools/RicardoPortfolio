import type { CaseStudy } from '../data/digital';

export default function CaseStudyList({ cases }: { cases: CaseStudy[] }) {
  return (
    <div className="space-y-32">
      {cases.map((c, i) => (
        <article
          key={c.id}
          id={c.id}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
        >
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-600">
              {String(i + 1).padStart(2, '0')} · {c.year} · {c.role}
            </div>
            <h3 className="font-sans text-4xl sm:text-5xl font-black tracking-tighter uppercase leading-[0.9]">{c.title}</h3>
            <p className="text-lg text-zinc-100 leading-snug">{c.kicker}</p>
            {c.body.map((p, k) => (
              <p key={k} className="text-sm text-zinc-400 leading-relaxed">
                {p}
              </p>
            ))}
            <ul className="flex flex-wrap gap-2 pt-2">
              {c.stack.map((s) => (
                <li key={s} className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 border border-zinc-800 px-2 py-1">
                  {s}
                </li>
              ))}
            </ul>
            {c.link && (
              <a href={c.link.href} target="_blank" rel="noopener noreferrer" className="inline-block font-mono text-xs uppercase tracking-wider link-accent">
                {c.link.label} ↗
              </a>
            )}
          </div>

          <div className="lg:col-span-7">
            {c.image ? (
              <div className="w-full overflow-hidden bg-zinc-900 border border-zinc-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt={c.title} loading="lazy" className="w-full h-auto block" />
              </div>
            ) : (
              <div className="aspect-[16/10] w-full bg-zinc-900/60 border border-zinc-900 flex items-end p-8">
                <span className="font-sans text-6xl sm:text-8xl font-black tracking-tighter uppercase text-zinc-800 leading-none">
                  {c.title}
                </span>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
