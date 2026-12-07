/**
 * Support centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Parivar IPTV | Getting Started: Plan, Login, Player',
    metaDescription: 'Parivar IPTV getting started: pick a plan, get an Xtream, M3U or MAG login, install a player and open 50,000+ channels in 4K, with 24/7 WhatsApp help.',
    intro: 'Everything for the first evening, from picking a plan to the first channel on screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and plan length on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice already written, so all you do is press send.',
          'A team member answers, confirms the price and the payment method, then switches your line on. Nothing is ever paid on this website.',
        ],
      },
      {
        slug: 'login-details',
        title: 'The three kinds of login',
        body: [
          'You receive one of three logins: **Xtream Codes** (server address, username, password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes suits most current players, because groups, guide and VOD load together. An M3U link opens in almost any player, VLC included. A MAG portal is for MAG boxes only and is tied to the box’s MAC address.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Parivar IPTV plays inside third-party player apps. The best one depends on your device, so the team recommends a player that is working well on your model at the moment.',
          'Install it, then follow the [guide for your device](/installation/). You may put the player on several devices; the plan decides how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'The first sign-in',
        body: [
          'Enter the details exactly as they were sent. Logins are case-sensitive, and a space at the end causes an error. The first load fetches the channel list and the guide, which can take a minute or two on a slow line.',
          'Once it is in, mark the channels the family watches most as favourites so they appear first.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, player and the channels you want to check. It opens WhatsApp with the answers ready to send.',
          'The team sends the test access in the chat. It costs nothing, and you only choose a plan if everyone is happy. The [plan guide](/blog/pick-the-right-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Parivar IPTV | Fix Buffering, Login & EPG Problems',
    metaDescription: 'Parivar IPTV troubleshooting: fast fixes for buffering, a refused login, an empty TV guide, a dead channel or a crashing app, with 24/7 WhatsApp help.',
    intro: 'Quick fixes for the faults we meet most often. If they do not help, the team answers on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels stutter or freeze',
        body: [
          'Restart the device and the router, then plug in a network cable instead of using Wi-Fi. Pause downloads, console updates and other streams in the house.',
          'Count the screens too: a phone or a second TV left playing uses one of your plan’s screens. The [buffering guide](/blog/stop-iptv-buffering/) explains each step.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player refuses my login',
        body: [
          'Type the details again by hand. Look for capital letters, a zero typed as the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send a photo of it through the [contact page](/contact/) and we will check your line and resend the details.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data often shows up a few minutes after the first sign-in. Look for “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'Some players only load the guide with an Xtream Codes login. If you use an M3U link, ask whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Only one channel fails',
        body: [
          'Open two or three other channels. If they play, just that channel is affected, so send us its exact name and group.',
          'If nothing plays, restart the player and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The app keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up storage. On a Firestick, a full memory is the usual reason.',
          'If it still closes, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Parivar IPTV | Renewals, Extra Screens & Refunds',
    metaDescription: 'Parivar IPTV billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, never renewed automatically.',
    intro: 'Renewals, extra screens, refunds and keeping the family login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Extending your plan',
        body: [
          'A plan never renews on its own, because this site stores no card details. Message the team before your plan ends and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding one more screen',
        body: [
          'Need another screen for a new TV or a grown-up child? Send your current plan details through the [contact page](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault keeps you from watching and support cannot fix it within 5 days of purchase, you can request a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'The login is meant for your own household. Do not post it online or pass it to people outside the home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
