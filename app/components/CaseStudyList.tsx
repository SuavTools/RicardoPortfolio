import type { CaseStudy } from '../data/digital';

export default function CaseStudyList({ cases }: { cases: CaseStudy[] }) {
  return (
    <div className="space-y-28">
      {cases.map((c) => (
        <article key={c.id} id={c.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-7 lg:order-2">
            {c.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={c.image} alt={c.title} loading="lazy" className="w-full h-auto block bg-zinc-900" />
            )}
          </div>

          <div className="lg:col-span-5 lg:order-1 space-y-4">
            <h3 className="font-sans text-3xl sm:text-4xl font-black tracking-tighter uppercase">{c.title}</h3>
            <p className="text-zinc-100">{c.kicker}</p>
            {c.body.map((p, k) => (
              <p key={k} className="text-sm text-zinc-400 leading-relaxed">
                {p}
              </p>
            ))}
            <p className="text-sm text-zinc-500">{c.built}</p>
            {c.link && (
              <a href={c.link.href} target="_blank" rel="noopener noreferrer" className="inline-block text-sm link-accent">
                {c.link.label}
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
