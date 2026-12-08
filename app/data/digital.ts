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

export const INTRO =
  'I’m a designer who’s been teaching myself front-end for a while, mostly by building things for fun. I’m not an engineer. I can get a React project from an idea to something live, and I’m still learning what’s going on underneath.';

export const DIGITAL_CASES: CaseStudy[] = [
  {
    id: 'ouroo',
    title: 'OUROO',
    kicker: 'A little social world in the browser. Personal project.',
    body: [
      'You walk around an isometric plaza, chat and play small games. It’s the thing I’ve learnt the most from, and a lot of it is still held together with tape.',
    ],
    built: 'Next.js, Supabase',
    image: '/work/ouroo.jpg',
    link: { label: 'Visit', href: 'https://ouroo.vercel.app' },
  },
  {
    id: 'plugins',
    title: 'Audio plugins',
    kicker: 'Instruments and effects I made for my own music.',
    body: ['A hobby that got out of hand. I care most about how they look and feel to play.'],
    built: 'C++, JUCE',
    image: '/work/plugins.jpg',
  },
  {
    id: 'voicing-board',
    title: 'Voicing Board',
    kicker: 'A chord tool I made for my own indulgence.',
    body: ['Pick a key and a style and it lays the chords out on a keyboard. Fun to use, though the design system is a bit all over the place.'],
    built: 'React',
    image: '/work/piano-lime-mu.jpg',
    link: { label: 'Visit', href: 'https://piano-lime-mu.vercel.app' },
  },
  {
    id: 'hardware',
    title: 'Electronics',
    kicker: 'Learning it from zero, with AI as a patient tutor.',
    body: ['Synths and MIDI controllers on breadboards, a few burnt parts, and slowly understanding why things clip.'],
    built: 'Microcontrollers, a soldering iron',
    image: '/work/perfboard.jpg',
  },
  {
    id: 'this-site',
    title: 'This site',
    kicker: 'My portfolio.',
    body: ['The work lives in Vercel Blob, so I can swap it without touching code.'],
    built: 'Next.js, Tailwind',
    image: '/work/folio-about.jpg',
  },
  {
    id: 'ouro',
    title: 'OURO',
    kicker: 'Release page for my album.',
    body: ['Plays the music video and points people to streaming.'],
    built: 'Next.js',
    image: '/work/suav-ouro.jpg',
    link: { label: 'Visit', href: 'https://suav-ouro.vercel.app' },
  },
];

export const PATH: { step: string; text: string }[] = [
  {
    step: 'Webflow',
    text: 'Where it started. Visual, but it taught me how a page is put together.',
  },
  {
    step: 'PHP and WordPress',
    text: 'Before AI tools were much use, I was stitching themes and snippets together and breaking things on live sites. That’s where I got a feel for what happens behind a page.',
  },
  {
    step: 'Copy, paste, break',
    text: 'BitBunnies, a little game, was mostly snippets copied and pasted by hand: a coin collection system that got heavy fast, and React hooks I barely understood at first. Painful, but it’s where my React foundation comes from.',
  },
  {
    step: 'Now',
    text: 'I care less about how many languages I can list and more about how a project is laid out. I spend time writing and adapting my own JavaScript loops because I enjoy it, and I use AI to automate the boring bits, test the limits of a tool and see how much time it can save. Static HTML or another stack, I’d pick it up as I go.',
  },
];

export const SITE_TREE = `app/
  api/              where the site asks Vercel Blob for media
  components/       one file per section
  data/             the words and project lists
  digital/          this page
  motion/           the motion version
public/             images and video`;
