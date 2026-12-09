'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import GalleryMedia from './GalleryMedia';
import { WORK, MOTION_ORDER, VOLUME, type WorkMedia } from '../data/work';

type Row = {
  id: string;
  title: string;
  meta: string;
  cover?: WorkMedia;
  href?: string;
  client?: string;
  year?: string;
  summary?: string;
  myPart?: string;
  delivered?: string;
  media?: WorkMedia[];
};

// A row that opens its own page instead of the gallery
const DIGITAL_ROW: Row = {
  id: 'digital',
  title: 'Digital Design',
  meta: 'Personal projects',
  cover: { src: '/work/ouroo.jpg', type: 'image' },
  href: '/digital',
};

const fromWork = (id: string): Row | null => {
  const w = WORK[id];
  if (!w) return null;
  return {
    id: w.id,
    title: w.title,
    meta: `${w.disciplines.join(' · ')} — ${w.year}`,
    cover: w.media[0],
    client: w.client,
    year: w.year,
    summary: w.summary,
    myPart: w.myPart,
    delivered: w.delivered,
    media: w.media,
  };
};

type Props = {
  heading?: string;
  order?: string[];
  showMusicVideo?: boolean;
  showDigitalRow?: boolean;
  showVolume?: boolean;
};

export default function AsymmetricPortfolio({
  heading = 'Selected work.',
  order = MOTION_ORDER,
  showMusicVideo = true,
  showDigitalRow = true,
  showVolume = true,
}: Props) {
  const [musicVideo, setMusicVideo] = useState<Row | null>(null);
  const [selected, setSelected] = useState<Row | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const router = useRouter();

  const rows: Row[] = [
    ...order.map(fromWork).filter((r): r is Row => r !== null),
    ...(showMusicVideo && musicVideo ? [musicVideo] : []),
    ...(showDigitalRow ? [DIGITAL_ROW] : []),
  ];

  // The music video still lives in Vercel Blob
  useEffect(() => {
    if (!showMusicVideo) return;
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) return;
        const p = data.find((d) => d.id === 'music-video-direction');
        if (!p) return;
        setMusicVideo({
          id: p.id,
          title: 'Music video',
          meta: 'Directing · Edit · Grade',
          cover: p.mediaUrl ? { src: p.mediaUrl, type: p.mediaType } : undefined,
          client: 'Independent',
          summary: p.longDesc,
          myPart: 'Storyboards, direction, edit, grade and titles',
          media: [
            ...(p.mediaUrl ? [{ src: p.mediaUrl, type: p.mediaType }] : []),
            ...(p.gallery ?? []).map((g: { url: string; type: 'image' | 'video' }) => ({ src: g.url, type: g.type })),
          ],
        });
      })
      .catch(() => {});
  }, [showMusicVideo]);

  // Gallery: lock page scroll behind it; Escape closes
  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const hovered = rows.find((p) => p.id === hoveredId);

  return (
    <section id="projects" className="min-h-screen text-zinc-50 py-32 relative select-none">
      <div className="master mb-16 space-y-10">
        <h2 className="font-sans text-4xl font-black tracking-tighter sm:text-6xl uppercase">{heading}</h2>
        {showVolume && (
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl">
            {VOLUME.map((v) => (
              <div key={v.label}>
                <dt className="sr-only">{v.label}</dt>
                <dd className="font-sans text-3xl sm:text-4xl font-black tracking-tighter">{v.value}</dd>
                <dd className="text-sm text-zinc-500">{v.label}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="relative master" onMouseMove={handleMouseMove} onMouseLeave={() => setHoveredId(null)}>
        <div className="w-full border-t border-zinc-900">
          {rows.map((project, idx) => (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredId(project.id)}
              onClick={() => (project.href ? router.push(project.href) : setSelected(project))}
              className="group relative flex flex-col md:flex-row md:items-center justify-between gap-3 py-10 border-b border-zinc-900 cursor-pointer transition-colors duration-300 hover:border-zinc-700"
            >
              <div className="flex items-baseline gap-6 md:gap-12 z-10">
                <span className="font-mono text-xs text-zinc-600 group-hover:text-[#ff4e3e] transition-colors duration-300">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-sans text-2xl sm:text-4xl md:text-5xl font-black tracking-tighter text-zinc-100 uppercase">
                  {project.title}
                </h3>
              </div>
              <span className="pl-12 md:pl-0 text-sm text-zinc-500 md:text-right z-10">{project.meta}</span>
            </div>
          ))}
        </div>

        <AnimatePresence>
          {hovered?.cover && (
            <motion.div
              key={hovered.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 380, damping: 24 }}
              className="absolute pointer-events-none z-20 w-80 h-48 rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden shadow-2xl hidden lg:block"
              style={{ left: mousePos.x + 24, top: mousePos.y - 96 }}
            >
              {hovered.cover.type === 'video' ? (
                <video src={hovered.cover.src} autoPlay loop muted playsInline preload="auto" className="h-full w-full object-cover" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={hovered.cover.src} alt={hovered.title} className="h-full w-full object-cover" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Project view: scroll down through everything */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="gallery"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-zinc-950 text-zinc-50 select-text"
          >
            <div className="sticky top-0 z-10 bg-zinc-950/80">
              <div className="master flex items-center justify-between gap-6 py-5">
                <h3 className="font-sans text-xl md:text-2xl font-black tracking-tighter uppercase leading-none">{selected.title}</h3>
                <button onClick={() => setSelected(null)} className="font-sans uppercase tracking-wider text-sm link-accent">
                  Close
                </button>
              </div>
            </div>

            <div className="master pt-10 pb-32">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-16">
                {selected.summary && (
                  <p className="lg:col-span-7 font-sans text-base md:text-lg text-zinc-300 leading-relaxed">{selected.summary}</p>
                )}
                <dl className="lg:col-span-5 space-y-4 text-sm">
                  {[
                    ['Client', selected.client],
                    ['Year', selected.year],
                    ['My part', selected.myPart],
                    ['Delivered', selected.delivered],
                  ]
                    .filter(([, v]) => v)
                    .map(([k, v]) => (
                      <div key={k} className="grid grid-cols-3 gap-4 border-t border-zinc-900 pt-3">
                        <dt className="text-zinc-500">{k}</dt>
                        <dd className="col-span-2 text-zinc-200">{v}</dd>
                      </div>
                    ))}
                </dl>
              </div>

              <div className="flex flex-col gap-6 md:gap-10">
                {(selected.media ?? []).map((item, i) => (
                  <figure key={`${selected.id}-${i}`}>
                    <GalleryMedia url={item.src} type={item.type} alt={item.caption ?? `${selected.title} ${i + 1}`} eager={i < 2} />
                    {item.caption && <figcaption className="mt-3 text-sm text-zinc-500">{item.caption}</figcaption>}
                  </figure>
                ))}
              </div>

              <div className="mt-20">
                <button onClick={() => setSelected(null)} className="font-sans uppercase tracking-wider text-sm link-accent">
                  Back to work
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
