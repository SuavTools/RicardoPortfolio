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
      'An isometric plaza where people walk around, chat and play small arcade games. It’s my biggest build so far and where I learnt the most: how to split a big app into components, keep state sane, and wire in a real database.',
      'It has accounts, realtime chat, an inventory and leaderboards. Plenty of it is rough, and I keep going back to clean it up.',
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
      'Pick a key and a style and the voicings are laid out on the keyboard. I made it because I needed it for my own music, and it taught me a lot about rendering lots of small interactive pieces in React.',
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
      'Media lives in Vercel Blob and the pages pick it up by folder and filename, so I can update the work without touching code. The layout is Tailwind; the folder structure is below.',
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
  'Outside the browser I tinker. The same habit shows up there: I’ve been using AI as a tutor to learn electronics from zero, op-amps, filters, power and why my circuits kept clipping, by building synths and MIDI controllers and burning a few parts along the way. I’ve also made a handful of audio plugins in C++ for my own music, and scripts that automate the boring parts of After Effects, Premiere, InDesign and Photoshop.';

export const INTRO =
  'I’m a designer learning front-end properly. I can design, build and ship React and Next.js sites, and I’m still filling in the fundamentals underneath. I’d love to keep doing that on a team, next to people who know more than me.';

export const PATH: { step: string; text: string }[] = [
  {
    step: 'Webflow',
    text: 'Where it started. It taught me the language without code: boxes, classes, flexbox, breakpoints.',
  },
  {
    step: 'HTML and CSS',
    text: 'I wanted to know what Webflow was writing for me, so I started writing markup and styles by hand. My early repos are practice pages and small bridges between Webflow and other tools.',
  },
  {
    step: 'The messy repos',
    text: 'Then came pasting AI output into files and pushing whatever worked. Sometimes it ran. Mostly it showed me how much I didn’t understand.',
  },
  {
    step: 'Learning it properly',
    text: 'So I slowed down: JavaScript loops and arrays, components and props, how a Next.js project is laid out, Tailwind instead of one-off CSS, and React hooks used properly rather than sprinkled until something works. I still use AI every day, but I want to know what it writes and why.',
  },
  {
    step: 'A bit of back-end',
    text: 'My side projects needed accounts and live data, so I learnt to pick apart Supabase flows: auth, realtime and how updates get pushed, mostly by breaking things on my own sites and working out why.',
  },
  {
    step: 'Now',
    text: 'Working on TypeScript, state and data fetching, accessibility and testing.',
  },
];

export const SITE_TREE = `app/
  api/about/route.ts      lists the About media from Vercel Blob
  api/projects/route.ts   lists project folders and files
  components/             one file per section (navbar, gallery, scroller…)
  data/                   copy and project lists, kept out of the components
  digital/page.tsx        this page
  motion/page.tsx         the motion version
  layout.tsx              fonts and metadata
  globals.css             Tailwind, plus the grid and link styles
public/
  about/                  looping clips for the About panels
  work/                   screenshots on this page`;

