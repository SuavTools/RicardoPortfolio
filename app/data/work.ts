// Client work. Edit freely — the work list and project galleries render from this.
// Media lives in /public/work/<id>/. The first item in `media` is the cover.
//
// Most campaign artwork (key art, photography, illustration) came from the creative
// teams; my part was taking it across every size, language and format. The copy says so.
// Exceptions: Digital Originals key art and the World News motion are mine end to end.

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
  'digital-originals': {
    id: 'digital-originals',
    title: 'Digital Originals',
    client: 'SBS On Demand',
    year: '2025',
    disciplines: ['Key art', 'Display'],
    summary:
      'Key art for three SBS Digital Originals: Moni, Warm Props and Moonbird. I started with rough scamps to find a direction for each show, worked them up from the unit photography, then took the finals across landscape, portrait and square, promo blocks, and the On Demand app on phone, tablet, desktop and TV.',
    myPart: 'Key art and title treatments from scamps to finals, plus the rollout',
    delivered: '3 shows · landscape, portrait, square · promo blocks · in-app previews',
    media: [
      img('digital-originals', 'hero.jpg', 'Moni'),
      img('digital-originals', '02-warm-props.jpg', 'Warm Props'),
      img('digital-originals', '03-moonbird.jpg', 'Moonbird'),
      img('digital-originals', '04-scamps.jpg', 'Scamps, before the finals'),
      img('digital-originals', '05-formats.jpg', 'Portrait and square'),
      img('digital-originals', '06-promo-block.jpg', 'Promo block'),
      img('digital-originals', '07-in-app.jpg', 'Checked in the On Demand app'),
    ],
  },
  'world-news': {
    id: 'world-news',
    title: 'World News',
    client: 'SBS World News, SBS On Demand',
    year: '2026',
    disciplines: ['Motion', 'Kinetic type', 'UI'],
    summary:
      'A 30-second promo for WorldWatch, the international news channels on SBS On Demand. Instead of mocking up the app, I pulled the real On Demand pages into Figma with a plugin that imports live websites as editable layers, so the UI on screen is the actual site, rebuilt and ready to animate. From there it was After Effects: the page and channel-tile wall moving in sync, kinetic type building line by line over the globe (\u201cWitness the stories shaping our world\u201d), and the WorldWatch end board.',
    myPart: 'Design and animation: UI rebuilt from the live site via Figma, kinetic type, After Effects',
    delivered: '30s promo with end board',
    media: [
      vid('world-news', '01-worldwatch-promo.mp4', 'WorldWatch promo, 30s'),
      img('world-news', '02-keyframes.jpg', 'Key frames: globe, the live site rebuilt in Figma, channel wall, kinetic type, end board'),
      img('world-news', '03-breakdown-01-type.jpg', 'Breakdown 1: kinetic type'),
      img('world-news', '04-breakdown-02-ui.jpg', 'Breakdown 2: the live site rebuilt in Figma, then animated'),
      img('world-news', '05-breakdown-03-palette.jpg', 'Breakdown 3: palette'),
      img('world-news', '06-breakdown-04-endboard.jpg', 'Breakdown 4: end board'),
    ],
  },
  'end-boards': {
    id: 'end-boards',
    title: 'End boards & promos',
    client: 'SBS On Demand, Dark Winds, Dateline, Insight, France 24',
    year: '2024–26',
    disciplines: ['Motion'],
    summary:
      'The last few seconds of a promo: show, where to watch, when. Each one goes out in 16:9, 4:5 and 9:16, in on-air, On Demand and social versions, and usually in more than one message: Stream Now or Stream Free, new season or all seasons. Some I set up as Premiere templates so promo editors can swap the copy themselves.',
    myPart: 'Promo graphics and end boards in After Effects to the SBS brand, versioning, and templates (MOGRTs) for the edit team',
    delivered: '6 shows and channels · 3 aspect ratios · message variants · 10 MOGRT templates',
    media: [
      vid('end-boards', '10-dark-winds-promo.mp4', 'Dark Winds promo, 30s: titles, graphics and end board'),
      vid('end-boards', '11-coroner-promo.mp4', 'Coroner promo, 15s'),
      vid('end-boards', '01-dark-winds.mp4', 'Dark Winds end board, new season'),
      vid('end-boards', '02-dateline.mp4', 'Dateline'),
      vid('end-boards', '07-dateline-social.mp4', 'Dateline, 9:16 social'),
      img('end-boards', '08-dateline-posters.jpg', 'Dateline portrait set'),
      img('end-boards', '09-variants.jpg', 'Same end board, different message for each placement'),
      vid('end-boards', '03-insight.mp4', 'Insight'),
      vid('end-boards', '04-insight-on-air.mp4', 'Insight, on-air'),
      vid('end-boards', '06-france24.mp4', 'France 24 on SBS'),
    ],
  },
  reckless: {
    id: 'reckless',
    title: 'Reckless',
    client: 'SBS & NITV',
    year: '2025–26',
    disciplines: ['Creative development', 'Display', 'Motion'],
    summary:
      'A crime comedy out of Fremantle. I was in the creative development from the start: working through territories, scamps and title treatments with the team in FigJam, then comping key art for the “Oh shit, what now?!” territory and mocking all three territories up in context as end boards and desktop takeovers. The final key art was shot and finished by the creative team. From there I broke it into backgrounds and cut-out talent and rolled it out in Figma across the paid display set, in two messages (New Aussie Crime Drama and A Deadly Funny Thriller), each with date and Stream Now versions. Once the reviews came in, I did the graphics for the critic-sell promos.',
    myPart: 'Creative development and key art comps, in-context mockups, artwork breakdown, the Figma display rollout, critic-sell graphics',
    delivered: '90+ files · 16 ad sizes · 2 messages × date/stream versions · 15s and 30s promos',
    media: [
      img('reckless', '02-formats.jpg', 'The display set, every size'),
      vid('reckless', '03-critic-sell.mp4', 'Critic sell, 30s'),
      img('reckless', '04-portrait.jpg', 'Display, at actual size'),
      img('reckless', '10-dev-01-figjam.jpg', 'Development 1: creative development in FigJam'),
      img('reckless', '11-dev-02-comps.jpg', 'Development 2: my key art comps'),
      img('reckless', '12-dev-03-routes.jpg', 'Development 3: other routes'),
      img('reckless', '13-dev-04-context.jpg', 'Development 4: three territories in context'),
      img('reckless', '14-dev-05-breakdown.jpg', 'Development 5: artwork breakdown for the Figma rollout'),
    ],
  },
  'sbs-audio': {
    id: 'sbs-audio',
    title: 'SBS Audio',
    client: 'SBS Audio',
    year: '2025',
    disciplines: ['Figma systems', 'Motion', 'Display', 'OOH'],
    summary:
      'Getting people to find podcasts in their own language. The campaign uses a stack of player cards, so every asset needed the right podcasts for the right language group, and that changed a lot as feedback came in from stakeholders and teams across SBS. I wrote scripts to pull the podcast artwork from the SBS Audio site, then built a Figma library of player devices with every show as an instance swap. A request like \u201cswap the Vietnamese shows\u201d became a few clicks instead of a rebuild. The same system fed the animated promos, the banners and the in-language versions, and then a big out-of-home run on trains: 16 frames across three carriage types, some as large as 14,369 \u00d7 3,031 px and 7,155 \u00d7 17,582 px, each with its own mix of shows. Because the shows were instance swaps, it turned around in very little time and went out to the printer\u2019s specs.',
    myPart: 'Scripted asset pull, Figma device library for instance swaps, promo graphics, end board, display, in-language and OOH train placements',
    delivered: '40+ files · 4 promos · 8 ad sizes · 16 OOH train frames at full print size',
    media: [
      img('sbs-audio', 'hero.jpg'),
      img('sbs-audio', '02a-figma-device-library.jpg', 'The Figma device library: every show as an instance swap, sorted by slot'),
      vid('sbs-audio', '03-promo.mp4', 'Promo graphics, 15s'),
      img('sbs-audio', '02b-ooh-train-sets.jpg', 'OOH train placements: a set per carriage type, shows swapped per placement'),
      img('sbs-audio', '02c-print-spec.jpg', 'Full print size in Figma: 14,369 \u00d7 3,031 px and 7,155 \u00d7 17,582 px frames'),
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
    disciplines: ['Screens', 'Event', 'Print', 'Display'],
    summary:
      'SBS’s Diwali celebrations, two years running. The artwork was supplied; I put it into a long list of very different templates and made them feel like one thing: photobooth frames for Diwali, Deepavali, Tihar and Bandi Chhor Divas, banners, colouring sheets for SBS Learn, the online display set, and animated content for digital screens in landscape and portrait, built to play cleanly on venue screens.',
    myPart: 'Applying the campaign artwork across print, event, digital screen and display templates, and animating the screen content',
    delivered: '80+ files · 20 sizes · print, screen and web',
    media: [
      img('diwali', '03-formats.jpg', 'Display set'),
      vid('diwali', '02-endboard.mp4', 'Digital screens, 2026'),
      img('diwali', '05-colouring.jpg', 'Colouring sheet for SBS Learn'),
      vid('diwali', '07-screen-2025.mp4', 'Digital screens, 2025'),
    ],
  },
  'ramadan-eid': {
    id: 'ramadan-eid',
    title: 'Ramadan & Eid',
    client: 'SBS',
    year: '2026',
    disciplines: ['Display', 'Event'],
    summary:
      'From Ramadan through to Eid. The illustration and lettering were supplied; I placed them across the display templates in both greetings, plus the event and EDM pieces.',
    myPart: 'Placing the supplied artwork across display, event and EDM templates',
    delivered: '39 files · 8 ad sizes',
    media: [img('ramadan-eid', '03-formats.jpg', 'Display set, Ramadan Kareem and Eid Mubarak')],
  },
  'lny-2026': {
    id: 'lny-2026',
    title: 'Lunar New Year',
    client: 'SBS',
    year: '2026',
    disciplines: ['Display', 'In-language', 'Print'],
    summary:
      'One photo shoot, five languages: Simplified and Traditional Chinese, Vietnamese, Korean and English. I helped with set design on the shoot, then set the display set up in Figma with size and language variants, so a copy change went through every banner at once. Then stage and street banners for the Adelaide street party.',
    myPart: 'Set design assist on the shoot, display set in Figma, in-language layouts, event print',
    delivered: '30 files · 12 ad sizes · 5 languages',
    media: [
      img('lny-2026', '02-formats.jpg', 'Display set across languages'),
      img('lny-2026', '03.jpg', 'Chinese (simplified and traditional), Vietnamese, Korean — actual size'),
      img('lny-2026', '05.jpg', 'Street party banner, Adelaide'),
    ],
  },
  'australia-explained': {
    id: 'australia-explained',
    title: 'Australia Explained',
    client: 'SBS',
    year: '2026',
    disciplines: ['Display', 'In-language'],
    summary:
      'A guide series for people new to Australia. One template carried through Mandarin, Korean, Punjabi, Hindi, Arabic and English across 19 ad sizes. The fiddly part was type: each script sits differently, and Arabic reads the other way.',
    myPart: 'Rolling the template out across every language and size',
    delivered: '47 files · 19 ad sizes · 6 languages',
    media: [
      img('australia-explained', 'hero.jpg'),
      img('australia-explained', '02-formats.jpg', 'All 47, at relative scale'),
      img('australia-explained', '03.jpg', 'Punjabi, Arabic, Korean, Hindi — actual size'),
    ],
  },
  'language-services-review': {
    id: 'language-services-review',
    title: 'Language Services Review',
    client: 'SBS',
    year: '2026',
    disciplines: ['Display', 'Social', 'Motion'],
    summary:
      'A consultation asking communities to have their say on SBS’s language services. I took the key art across display, social, an EDM, a media release banner and an end board.',
    myPart: 'Display, social, EDM and end board from the campaign key art',
    delivered: '20 files · 11 sizes',
    media: [
      img('language-services-review', 'hero.jpg'),
      img('language-services-review', '03-formats.jpg', 'Display and social'),
      img('language-services-review', '02.jpg', '9:16 social'),
    ],
  },
  'world-cup': {
    id: 'world-cup',
    title: 'World Cup Watchers',
    client: 'SBS',
    year: '2026',
    disciplines: ['Print', 'Templates'],
    summary:
      'A tongue-in-cheek World Cup campaign about a made-up union for fans. I laid out the print kit in the campaign look: membership cards, a guide to talking your boss round, and watch-party posters, set up in Figma so the team could fill in names and fixtures.',
    myPart: 'Print kit layout and Figma templates',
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
export const MOTION_ORDER = ['world-news', 'digital-originals', 'end-boards', 'reckless', 'sbs-audio', 'diwali', 'lny-2026', 'australia-explained', 'language-services-review', 'ramadan-eid', 'world-cup'];
export const DIGITAL_ORDER = ['digital-originals', 'reckless', 'australia-explained', 'lny-2026', 'sbs-audio', 'diwali', 'language-services-review', 'ramadan-eid', 'world-cup', 'end-boards'];
