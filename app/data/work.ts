// Client work. Edit freely — the work list and project galleries render from this.
// Media lives in /public/work/<id>/. The first item in `media` is the cover.

export type WorkMedia = { src: string; type: 'image' | 'video'; caption?: string };

export type WorkProject = {
  id: string;
  title: string;
  client: string;
  year: string;
  disciplines: string[];
  summary: string;
  myPart: string;
  delivered: string;
  media: WorkMedia[];
};

const img = (id: string, file: string, caption?: string): WorkMedia => ({ src: `/work/${id}/${file}`, type: 'image', caption });
const vid = (id: string, file: string, caption?: string): WorkMedia => ({ src: `/work/${id}/${file}`, type: 'video', caption });

// Shown above the work list. Counted from the final/delivery folders of my SBS projects.
export const VOLUME = [
  { value: '400+', label: 'finished files' },
  { value: '20+', label: 'campaigns' },
  { value: '56', label: 'ad and screen sizes' },
  { value: '7', label: 'languages besides English' },
];

export const WORK: Record<string, WorkProject> = {
  'end-boards': {
    id: 'end-boards',
    title: 'End boards',
    client: 'SBS On Demand, SBS World News, Dateline, Insight',
    year: '2024–26',
    disciplines: ['Motion'],
    summary:
      'The last few seconds of a promo: show, where to watch, when. Each one goes out in 16:9, 4:5 and 9:16, usually in on-air, On Demand and social versions. Some I set up as Premiere templates so promo editors can change the copy without coming back to me.',
    myPart: 'Design and animation in After Effects, templates (MOGRTs) for the edit team',
    delivered: '7 shows and channels · 3 aspect ratios · 10 MOGRT templates',
    media: [
      vid('end-boards', '01-dark-winds.mp4', 'Dark Winds, new season'),
      vid('end-boards', '02-dateline.mp4', 'Dateline'),
      vid('end-boards', '07-dateline-social.mp4', 'Dateline, 9:16 social'),
      img('end-boards', '08-dateline-posters.jpg', 'Dateline portrait set'),
      vid('end-boards', '03-insight.mp4', 'Insight'),
      vid('end-boards', '04-insight-on-air.mp4', 'Insight, on-air'),
      vid('end-boards', '05-world-news.mp4', 'SBS World News'),
      vid('end-boards', '06-france24.mp4', 'France 24 on SBS'),
    ],
  },
  reckless: {
    id: 'reckless',
    title: 'Reckless',
    client: 'SBS & NITV',
    year: '2025–26',
    disciplines: ['Key art', 'Display', 'Motion'],
    summary:
      'A crime comedy out of Fremantle. The key art had to work as a tall poster, a wide streaming tile and a 320×50 banner, so a lot of the job was deciding what survives at each size. Once the reviews came in, we followed up with critic-sell promos.',
    myPart: 'Key art adaptation, the paid display set, critic-sell graphics',
    delivered: '90+ files · 16 ad sizes · 15s and 30s promos',
    media: [
      img('reckless', 'hero.jpg'),
      img('reckless', '02-formats.jpg', 'The display set, every size'),
      vid('reckless', '03-critic-sell.mp4', 'Critic sell, 30s'),
      img('reckless', '04-portrait.jpg'),
      img('reckless', '05-mrec.jpg'),
      img('reckless', '06-photo.jpg', 'Key art photography'),
    ],
  },
  'sbs-audio': {
    id: 'sbs-audio',
    title: 'SBS Audio',
    client: 'SBS Audio',
    year: '2025',
    disciplines: ['Motion', 'Display', 'In-language'],
    summary:
      'Getting people to find podcasts in their own language. The idea is a stack of player cards, which works as a 15-second promo over footage and still reads when it shrinks down to a banner.',
    myPart: 'Styleframes, promo graphics, end board and the display set',
    delivered: '40 files · 4 promos · 8 ad sizes',
    media: [
      img('sbs-audio', 'hero.jpg'),
      vid('sbs-audio', '03-promo.mp4', 'Promo graphics, 15s'),
      img('sbs-audio', '02-formats.jpg', 'The display set'),
      img('sbs-audio', '04-in-language.jpg', 'In-language versions'),
      img('sbs-audio', '05-in-language.jpg'),
      vid('sbs-audio', '06-bumper.mp4', 'End board'),
    ],
  },
  diwali: {
    id: 'diwali',
    title: 'Diwali',
    client: 'SBS',
    year: '2025 & 2026',
    disciplines: ['Event', 'Print', 'Display', 'Motion'],
    summary:
      'SBS’s Diwali celebrations, two years running. Lots of very different pieces had to feel like one thing: photobooth frames for Diwali, Deepavali, Tihar and Bandi Chhor Divas, media walls, pull-up banners, greeting cards, SBS Learn colouring sheets, digital screens and the online display set.',
    myPart: 'Print and event artwork, digital screens, display',
    delivered: '80+ files · 20 sizes · print, screen and web',
    media: [
      img('diwali', 'hero.jpg'),
      vid('diwali', '02-endboard.mp4', 'Digital screens, 2026'),
      img('diwali', '03-formats.jpg', 'Display set'),
      img('diwali', '04-cards.jpg', 'Greeting cards'),
      img('diwali', '06-photobooth.jpg', 'Photobooth frames, 2025'),
      img('diwali', '05-colouring.jpg', 'Colouring sheet for SBS Learn'),
      vid('diwali', '07-screen-2025.mp4', 'Digital screens, 2025'),
    ],
  },
  'ramadan-eid': {
    id: 'ramadan-eid',
    title: 'Ramadan & Eid',
    client: 'SBS',
    year: '2026',
    disciplines: ['Display', 'Lettering', 'Event'],
    summary:
      'From Ramadan through to Eid, built around an illustrated iftar scene and bilingual lettering. Alongside the display set there was a photobooth, a scavenger hunt, in-language cards and an EDM.',
    myPart: 'Display set, lettering lockups, event and EDM artwork',
    delivered: '39 files · 8 ad sizes',
    media: [
      img('ramadan-eid', 'hero.jpg'),
      img('ramadan-eid', '03-formats.jpg', 'Display set'),
      img('ramadan-eid', '02.jpg'),
      img('ramadan-eid', '04.jpg'),
      img('ramadan-eid', '05-lettering.jpg', 'Lettering'),
      img('ramadan-eid', '06-lettering.jpg'),
    ],
  },
  'lny-2026': {
    id: 'lny-2026',
    title: 'Lunar New Year',
    client: 'SBS',
    year: '2026',
    disciplines: ['Display', 'In-language', 'Print'],
    summary:
      'One photo shoot, five languages: Simplified and Traditional Chinese, Vietnamese, Korean and English. I built the display set as Figma components with size and language variants, so a copy change went through every banner at once. Then stage and street banners for the Adelaide street party.',
    myPart: 'Display set in Figma, in-language layouts, event print',
    delivered: '30 files · 12 ad sizes · 5 languages',
    media: [
      img('lny-2026', 'hero.jpg'),
      img('lny-2026', '02-formats.jpg', 'Display set across languages'),
      img('lny-2026', '03.jpg'),
      img('lny-2026', '04.jpg'),
      img('lny-2026', '05.jpg'),
    ],
  },
  'australia-explained': {
    id: 'australia-explained',
    title: 'Australia Explained',
    client: 'SBS',
    year: '2026',
    disciplines: ['Display', 'In-language'],
    summary:
      'A guide series for people new to Australia. One layout carried through Mandarin, Korean, Punjabi, Hindi, Arabic and English across 19 ad sizes. The tricky part was type: each script sits differently, and Arabic reads the other way.',
    myPart: 'Layout system and the full in-language display set',
    delivered: '47 files · 19 ad sizes · 6 languages',
    media: [
      img('australia-explained', 'hero.jpg'),
      img('australia-explained', '02-formats.jpg', 'All 47, at relative scale'),
      img('australia-explained', '03.jpg'),
      img('australia-explained', '04.jpg'),
      img('australia-explained', '05.jpg'),
    ],
  },
  'language-services-review': {
    id: 'language-services-review',
    title: 'Language Services Review',
    client: 'SBS',
    year: '2026',
    disciplines: ['Key art', 'Display', 'Motion'],
    summary:
      'A consultation asking communities to have their say on SBS’s language services. The key art maps languages over a suburb at sunrise, and it carried through display, social, an EDM, a media release banner and an end board.',
    myPart: 'Key art, display, social and end board',
    delivered: '20 files · 11 sizes',
    media: [
      img('language-services-review', 'hero.jpg'),
      img('language-services-review', '03-formats.jpg', 'Display and social'),
      img('language-services-review', '02.jpg'),
      img('language-services-review', '04.jpg'),
    ],
  },
  'world-cup': {
    id: 'world-cup',
    title: 'World Cup Watchers',
    client: 'SBS',
    year: '2026',
    disciplines: ['Print', 'Campaign'],
    summary:
      'A tongue-in-cheek World Cup campaign about a made-up union for fans. I made the fun bits: membership cards, a guide to talking your boss round, and watch-party posters. They were set up as Figma components so the team could fill in names and fixtures.',
    myPart: 'Print collateral and templates in Figma',
    delivered: '40+ Figma variant exports',
    media: [
      img('world-cup', 'hero.jpg'),
      img('world-cup', '02.jpg', 'Membership card'),
      img('world-cup', '03.jpg', 'The guide'),
      img('world-cup', '04.jpg', 'Watch-party poster'),
      img('world-cup', '05.jpg'),
    ],
  },
};

// Order of the work list on each page
export const MOTION_ORDER = ['end-boards', 'reckless', 'sbs-audio', 'diwali', 'ramadan-eid', 'lny-2026', 'australia-explained', 'language-services-review', 'world-cup'];
export const DIGITAL_ORDER = ['australia-explained', 'lny-2026', 'reckless', 'sbs-audio', 'diwali', 'ramadan-eid', 'language-services-review', 'world-cup'];
