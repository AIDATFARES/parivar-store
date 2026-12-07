export const faqCategories = [
  {
    id: 'basics',
    title: 'About Parivar IPTV',
    items: [
      { q: 'What is Parivar IPTV?', a: 'Parivar IPTV is a family-minded internet TV subscription. Live channels and a VOD library arrive over your home broadband, with no dish or cable box. You put a player app on a TV, stick, phone or computer, type one login and the whole line-up opens. Every common device has its own [install guide](/installation/).' },
      { q: 'Is it Parivar IPTV, Parivar TV or Parivaar IPTV?', a: 'They all mean the same service. The name is written Parivar IPTV, and people also search Parivar TV, ParivarIPTV, Parivar-IPTV or Parivaar IPTV. Parivar is a Hindi word for family, which is the idea behind the service: one subscription that suits everybody in the house. Any of those spellings brings you to this site.' },
      { q: 'What does a subscription include?', a: 'Every plan has 50,000+ live channels and 200,000+ VOD movies and series, grouped by country and topic, in 4K and Full HD, plus a TV guide. The [channels page](/channels/) shows how the line-up is arranged.' },
      { q: 'Do I need a satellite dish or a cable box?', a: 'No. Only your internet connection, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Can the family try it before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so everyone can judge the picture on the real living-room TV.' },
      { q: 'Which countries is it made for?', a: 'Households in the USA, Canada and Europe, with channels from all over the world in the line-up. Living somewhere else? [Ask the team](/contact/) first and you will get an honest answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long does a plan last?', a: 'Plans run for 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows every total next to its cost per month.' },
      { q: 'What counts as a screen?', a: 'One screen is one device playing at a given moment. You can install the app on as many devices as you like; the plan only limits how many play together, for example the TV and two phones in the evening.' },
      { q: 'Is a 2-screen plan cheaper than two single plans?', a: 'Yes, 10% cheaper for the same length, which makes sharing inside one household good value.' },
      { q: 'Can I add a screen or renew later?', a: 'Usually yes. [Message the team](/contact/) with your plan details and they explain how to add a screen or extend.' },
      { q: 'Does the plan renew by itself?', a: 'No. This website keeps no card details, so nothing renews automatically. You choose when to extend, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) lists them.' },
      { q: 'Which player app is the right one?', a: 'That depends on the device. When you order, the team names a player that runs well on your model, and the [login help](/support/getting-started/#login-details) explains what each app type needs.' },
      { q: 'Can I watch when we travel?', a: 'Yes. The login works on any internet connection as long as you stay within the number of screens on your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How do I receive my login?', a: 'Once your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. [This help article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Is the setup hard for non-technical people?', a: 'No. Install a player, type the details and wait for the first load. Each [install guide](/installation/) takes a few minutes, and a team member can talk you through it live.' },
      { q: 'Is there a TV guide?', a: 'Yes, the EPG is included and appears in apps that support it. If it looks empty, the [blank guide fix](/support/troubleshooting/#blank-guide) helps.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or order form](/order/). The team confirms payment options and activates your line in the WhatsApp chat. Nothing is charged on this website.' },
      { q: 'What if it does not work in my home?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you can ask for a refund. The conditions are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast should the internet be?', a: 'Plan on about 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K, and use a cable where you can. The [buffering guide](/blog/stop-iptv-buffering/) walks through every check.' },
      { q: 'One channel will not open. What should I do?', a: 'Try two other channels to rule out your line, restart the app, then [send us the channel name](/contact/). More fixes sit on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'At any hour. Real people answer WhatsApp messages 24/7 about installation, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the free trial cost money?', a: 'No, and it needs no card. The team sends your test access on WhatsApp.' },
  { q: 'What should the family test?', a: 'The live channels you really watch, the TV guide and the picture on your own device and line. Write your must-have channels in the form, and see the [plan guide](/blog/pick-the-right-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If everyone liked it, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Choose “MAG portal” in the form, then send the MAC address printed under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What is one credit worth?', a: 'One credit is one month of service for one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who decides my clients’ prices?', a: 'You do. The [margin calculator](/reseller/#calculator) gives a quick estimate of what you keep.' },
  { q: 'How do I get panel access?', a: 'Pick a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your panel.' },
  { q: 'Can I look at the panel first?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who looks after my clients?', a: 'You are their first contact. The Parivar team backs you up 24/7 on WhatsApp, and your clients can use the free public [install guides](/installation/).' },
];
