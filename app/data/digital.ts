// Content for /digital. Edit freely — the page renders straight from this.

export type CaseStudy = {
  id: string;
  title: string;
  kicker: string;
  body: string[];
  built: string;
  image?: string;
  link?: { label: string; href: string };
};

export const DIGITAL_CASES: CaseStudy[] = [
  {
    id: 'ouroo',
    title: 'OUROO',
    kicker: 'A browser-based social world. Personal project.',
    body: [
      'An isometric plaza where people walk around, chat and play small arcade games against each other. I wrote the world and characters, designed the rooms and built the platform.',
      'Accounts, realtime chat and presence, inventory, leaderboards and an icon editor, all in one Next.js app.',
    ],
    built: 'Next.js, TypeScript, Supabase, Canvas',
    image: '/work/ouroo.jpg',
    link: { label: 'Visit', href: 'https://ouroo.vercel.app' },
  },
  {
    id: 'voicing-board',
    title: 'Voicing Board',
    kicker: 'A tool for learning chord progressions on piano and guitar. Personal project.',
    body: [
      'Pick a key and a style and the voicings are laid out on the keyboard. You can play them back, change the voice leading and export MIDI.',
    ],
    built: 'React, TypeScript, Web Audio',
    image: '/work/piano-lime-mu.jpg',
    link: { label: 'Visit', href: 'https://piano-lime-mu.vercel.app' },
  },
  {
    id: 'this-site',
    title: 'This site',
    kicker: 'My portfolio, designed and built from scratch.',
    body: [
      'Media is uploaded to Vercel Blob and the pages pick it up by folder and filename, so updating the work doesn’t mean touching code.',
    ],
    built: 'Next.js, React, Framer Motion, Vercel Blob',
    image: '/work/folio-about.jpg',
  },
  {
    id: 'ouro',
    title: 'OURO',
    kicker: 'Release site for my album.',
    body: ['One page that plays the music video and sends people to streaming.'],
    built: 'Next.js',
    image: '/work/suav-ouro.jpg',
    link: { label: 'Visit', href: 'https://suav-ouro.vercel.app' },
  },
  {
    id: 'display-ads',
    title: 'Display ad preview',
    kicker: 'A review page for HTML5 banner sets.',
    body: [
      'Animated banners in four languages. The preview loads each language folder and replays every size on one page, so reviews happen from a single link.',
    ],
    built: 'HTML, CSS, JavaScript',
    image: '/work/display-ads-html5-preview.jpg',
    link: { label: 'Visit', href: 'https://display-ads-html5-preview.vercel.app' },
  },
];

export const OTHER_WORK =
  'Outside the browser I tinker. I’ve made a handful of audio plugins in C++ for my own music, small USB MIDI controllers and synth builds on microcontrollers, and scripts that automate the boring parts of After Effects, Premiere, InDesign and Photoshop.';
