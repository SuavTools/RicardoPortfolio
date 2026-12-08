// Content for /digital. Edit freely — the page renders straight from this.

export type CaseStudy = {
  id: string;
  title: string;
  kicker: string; // one line, what it is
  year: string;
  role: string;
  stack: string[];
  body: string[]; // short paragraphs: problem → what I built → why it matters
  image?: string;
  imageFit?: 'cover' | 'contain';
  link?: { label: string; href: string };
};

export const DIGITAL_CASES: CaseStudy[] = [
  {
    id: 'voicing-board',
    title: 'The Voicing Board',
    kicker: 'A chord-progression tool that lays every voicing out on the keys.',
    year: '2026',
    role: 'Design + build',
    stack: ['React', 'TypeScript', 'Web Audio', 'MIDI export', 'Vercel'],
    body: [
      'Musicians learn progressions by ear or from theory books that never show where your hands go. I wanted one screen where you pick a key and a style and the voicings just sit there on the piano or guitar.',
      'Genre starters (Neo-Soul, Glasper, R&B, Jazz, House, Lo-Fi), smooth voice leading, upper structures, a groove and melody layer, and MIDI out so it drops straight into a DAW. Every control is one click; nothing hides in a menu.',
    ],
    image: '/work/piano-lime-mu.jpg',
    link: { label: 'Open the live tool', href: 'https://piano-lime-mu.vercel.app' },
  },
  {
    id: 'ouroo',
    title: 'OUROO',
    kicker: 'A multiplayer world built on what’s left of the internet after everyone logged off.',
    year: '2026',
    role: 'Concept, world design + full-stack build',
    stack: ['Next.js', 'TypeScript', 'Canvas', 'Raycasting', 'Supabase realtime', 'Vercel'],
    body: [
      'Cozy dread: an isometric plaza run by a lonely AI called the Curator, a world bible behind every room and line of copy, and the Feral roaming the wild sectors.',
      'Under the hood: realtime chat and presence, accounts and inventory, an icon editor, leaderboards, an arcade of canvas games with 1v1 duels, and a raycast 3D mode with its own level designer. Mobile renders at a fixed stage scaled to fit.',
    ],
    image: '/work/ouroo.jpg',
    link: { label: 'Enter OUROO', href: 'https://ouroo.vercel.app' },
  },
  {
    id: 'plugin-suite',
    title: 'SUAV Instruments',
    kicker: 'Nine audio plugins, designed and coded from scratch.',
    year: '2026',
    role: 'Product design + C++ build',
    stack: ['C++', 'JUCE', 'DSP', 'AU / VST3', 'UI system'],
    body: [
      'TINE (electric piano with a chord engine), LURCH (a drum scrambler), MULCH (loop instrument), SLAB (a 16-pad sampler mapped to hardware with MIDI learn), GRAFT (sampler plus an 8-track looper with overdub and a per-track mixer), and LIQUID, SYRUP, REHARM and SUAVIDADES.',
      'One visual system runs across all of them: a Casio-era look, big readable controls and taste over realism. They ship as real plugins I use on my own records.',
    ],
    image: '/work/plugins.jpg',
  },
  {
    id: 'platform-bridges',
    title: 'Making platforms talk',
    kicker: 'Bridges and automations between tools that were never meant to talk to each other.',
    year: '2025–26',
    role: 'Systems design + build',
    stack: ['Node', 'ExtendScript', 'CEP', 'gRPC', 'Webhooks', 'Python'],
    body: [
      'A Premiere Pro panel plus a file bridge, so an agent can export, import and script edits directly. InDesign, Photoshop and After Effects automation for print and broadcast deliverables: relinks, versioned copies, PDF/X exports and review JPGs in one pass. A local Splice client that searches and downloads samples from the terminal. A Webflow to GoHighLevel lead bridge.',
      'The point is always the same: fewer clicks, nothing lost between versions, and never touching anyone’s open files.',
    ],
  },
  {
    id: 'this-site',
    title: 'This site',
    kicker: 'Next.js, Vercel Blob as the CMS, and an AI-assisted media pipeline.',
    year: '2026',
    role: 'Design + build',
    stack: ['Next.js', 'React', 'Framer Motion', 'Canvas', 'Vercel Blob', 'Apple Vision'],
    body: [
      'Media is just files: drop them in a Blob folder and the panels pick them up in order. The About loops come from a scripted pipeline: Apple Vision cuts out the subject, the background gets filled, and a 2.5D parallax renders as a seamless loop. The pixel lens on hover is plain canvas, snapped to the block grid.',
      'AI does the grunt work. The taste calls are mine.',
    ],
    image: '/work/folio-about.jpg',
  },
  {
    id: 'ouro',
    title: 'OURO',
    kicker: 'Release site and teaser for my album.',
    year: '2026',
    role: 'Art direction + build',
    stack: ['Next.js', 'Video', 'Interactive type'],
    body: [
      'A one-screen release page that plays the music video and pushes straight to streaming, plus an ASCII and particle teaser for the run-up.',
    ],
    image: '/work/suav-ouro.jpg',
    link: { label: 'Visit', href: 'https://suav-ouro.vercel.app' },
  },
  {
    id: 'display-ads',
    title: 'HTML5 display ads',
    kicker: 'Animated banner sets in four languages, with a preview harness.',
    year: '2026',
    role: 'Design, animation + build',
    stack: ['HTML5', 'CSS animation', 'JavaScript', 'Google Web Designer'],
    body: [
      'Arabic, Korean, Simplified and Traditional Chinese sets across every IAB size. I built a small preview site that loads each language folder and replays the animations side by side, so reviews happen in one link instead of forty zip files.',
    ],
    image: '/work/display-ads-html5-preview.jpg',
    link: { label: 'Open the preview', href: 'https://display-ads-html5-preview.vercel.app' },
  },
  {
    id: 'hardware',
    title: 'Hardware',
    kicker: 'Controllers and synths, from breadboard to PCB.',
    year: '2026',
    role: 'Design + electronics + firmware',
    stack: ['RP2040 / RP2350', 'C / MicroPython', 'USB MIDI', 'KiCad', 'Raspberry Pi'],
    body: [
      'A USB MIDI keyboard on a XIAO RP2040. A bare-metal synth on the Pico 2 with an analogue resonant filter and LFO. A Raspberry Pi 5 that turns that MIDI into GPU visuals. Then KiCad, to get it off the breadboard.',
    ],
    image: '/work/perfboard.jpg',
  },
];

export const MICRO_TOOLS: { name: string; what: string; href?: string }[] = [
  { name: 'suav-audio', what: 'Drop a WAV, it uploads to R2 and hands back a link to share.', href: 'https://suav-audio.vercel.app' },
  { name: 'Project tracker', what: 'Next.js tracker with editable tables and board pin validation for hardware builds.' },
  { name: 'Content farm', what: 'Catalogues raw phone footage, sorts it by series and feeds cut-downs.' },
  { name: 'Stop-motion stabiliser', what: 'OpenCV page detection, crop and alignment for sketchbook animation.' },
  { name: 'Print job organiser', what: 'Builds job folders from a spreadsheet cart and keeps every version traceable.' },
  { name: 'unts', what: 'Interactive ASCII and particle landing page.', href: 'https://unts.vercel.app' },
  { name: 'Vibe Sprinklers', what: 'After Effects panel: one-click analogue halftone, liquid glass and glitch rigs on the active comp.' },
  { name: 'arcadia', what: 'Games hub with accounts, a terminal and leaderboards. BitBunnies and Hollow live here.' },
];

export const TOOLKIT = [
  'React, Next.js, TypeScript',
  'HTML, CSS, JavaScript from the root',
  'Figma: systems, components, widgets',
  'AI agents wired into real workflows',
  'After Effects, Premiere, Photoshop, InDesign, Illustrator',
  'C++ (JUCE), Python, ExtendScript',
];
