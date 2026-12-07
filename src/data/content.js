/** Marketing content blocks. Every claim here must stay accurate for Parivar IPTV. */

export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & TV networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from many leagues', text: 'Domestic leagues, continental cups and international weeks, with the kick-off time shown in the guide before the match starts.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL', text: 'Sports networks and game-by-game channels, so one fixture is easy to find even on a night with a dozen of them.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motor racing and fight nights', text: 'Race weekends, onboard cameras, boxing cards and MMA events sit in their own groups on the days they air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A very large film library', text: 'New releases, old favourites and genre shelves across 200,000+ VOD titles, each with a poster, a rating and a short plot.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Complete series by season', text: 'Series are split by season and episode, so you can begin at the pilot or return to where you stopped last night.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A 4K corner', text: 'Ultra HD channels and titles are gathered together, with Full HD versions close by for slower lines and older screens.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News all day long', text: 'National and international news channels that stay on air round the clock, from the early bulletin to breaking stories.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Major networks and their local stations grouped by city, each showing what is on now and what comes next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music and cooking', text: 'Documentary, travel, cooking, reality and music channels for the evenings when there is no big game.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoon and kids’ channels have their own groups, and many player apps let you lock them apart from the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family film night', text: 'Animated features and family-friendly films in the VOD library for a Sunday afternoon with everyone on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from home, wherever home is', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy when a household watches in more than one language.' },
];

export const steps = [
  { n: 1, title: 'Pick a family plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Unsure? Ask for a [free trial](/free-trial/) first.', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Say yes on WhatsApp', text: 'Your choice opens as a ready-written message. When payment is agreed, your [login details](/support/getting-started/#login-details) arrive in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install and press play', text: 'Follow the [guide for your device](/installation/), type the login and the channel list loads. The team is online if you get stuck.', href: '/installation/', cta: 'Find your guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'pv-01': [1920, 952], 'pv-02': [1920, 951], 'pv-03': [1920, 951], 'pv-04': [1920, 951], 'pv-05': [1920, 946],
  'pv-06': [1920, 946], 'pv-08': [1920, 950], 'pv-09': [1920, 946], 'pv-10': [1920, 946], 'pv-11': [1920, 952],
  'pv-12': [1920, 950], 'pv-13': [1920, 918], 'pv-14': [1920, 980], 'pv-16': [1920, 968], 'pv-17': [1920, 974],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];


/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'nba', tag: 'Basketball', image: S('pv-05'), title: 'A separate channel for every NBA game', text: 'Basketball channels named by fixture, with the player showing a final-whistle screen.' },
  { id: 'series-4k', tag: '4K series', image: S('pv-01'), title: 'A shelf of 4K series', text: 'Poster tiles for an Ultra HD series category, each with year and rating, beside the group list.' },
  { id: 'ucl-replay', tag: 'Football', image: S('pv-12'), title: 'Champions League replays', text: 'A club-football replay channel playing a match, with the replay group listed on the left.' },
  { id: 'disney', tag: 'Family', image: S('pv-03'), title: 'Family and animated series', text: 'A family series category sorted by date added, mixing live-action and animated posters.' },
  { id: 'hockey', tag: 'Hockey', image: S('pv-16'), title: 'Hockey with the guide below', text: 'A live game in the player window, a sports group on the left and the timeline guide along the bottom.' },
  { id: 'morning', tag: 'Networks', image: S('pv-14'), title: 'Network stations by city', text: 'Local stations of a major network with a morning programme on screen and the guide showing what is next.' },
  { id: 'anime', tag: 'Anime', image: S('pv-02'), title: 'An anime section', text: 'A grid of anime posters mixing long-running shows and new seasons.' },
  { id: 'world-news', tag: 'World news', image: S('pv-08'), title: 'International news', text: 'A news category of round-the-clock channels with the current programme beside the picture.' },
  { id: 'cfb', tag: 'Football', image: S('pv-04'), title: 'College football on Saturday', text: 'A game in progress on a sports network, with other matchups listed in the same group.' },
  { id: 'drama', tag: 'Premium', image: S('pv-13'), title: 'Premium drama channels', text: 'A premium entertainment group with a historical drama playing in the preview.' },
  { id: 'mlb', tag: 'Baseball', image: S('pv-06'), title: 'Baseball game by game', text: 'A baseball package where every game has its own channel, with a batter at the plate.' },
  { id: 'news-us', tag: 'News', image: S('pv-17'), title: 'US local news group', text: 'A local-news category listing stations by city, with the current programme on the right.' },
  { id: 'f1', tag: 'Motorsport', image: S('pv-10'), title: 'Race-weekend coverage', text: 'A motorsport group in several languages, here showing a paddock interview.' },
  { id: 'vip', tag: 'Sports TV', image: S('pv-09'), title: 'Numbered sports channels', text: 'A premium sports package listed channel by channel, with a studio show on air.' },
  { id: 'ucl-replay-2', tag: 'Football', image: S('pv-11'), title: 'Another match replay', text: 'A second replay channel with an evening match and its scoreline in the corner.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Sharp 4K where possible', text: 'Many channels and titles play in 4K and the rest in Full HD. The result also depends on your device and [your internet speed](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide that fills in', text: 'The [EPG](/support/troubleshooting/#blank-guide) loads in supported apps, so tonight’s schedule is one scroll away for everyone.' },
  { icon: 'devices', title: 'No new hardware', text: 'Add a player app to a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login types', text: 'Xtream Codes, an M3U link or a MAG portal. The [getting started help](/support/getting-started/#login-details) shows which suits your app.' },
  { icon: 'grid', title: 'Neat channel groups', text: 'Sport, news, films, kids and world TV are sorted by topic and country, so the [line-up](/channels/) stays easy to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Install the app wherever you like. The [screen count of your plan](/pricing/) is how many may play at the same moment.' },
  { icon: 'chat', title: 'Real people, not bots', text: 'Write to the [support team](/support/) at any hour and a person looks at your setup.' },
  { icon: 'gift', title: 'Try it before paying', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and line.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'Test Parivar on your own TV with a [free trial](/free-trial/) before you pay a cent.' },
  { icon: 'plans', title: 'Straight prices', text: '[Each plan](/pricing/) shows its total, its length and its screens. No contract and no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) applies for 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for homes in the USA, Canada and Europe, with channels from every part of the world.' },
];
