import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Parivar IPTV | Features: 4K, EPG, VOD & 3 Screens';
const description =
  'Parivar IPTV features: the best IPTV subscription with 50,000+ channels, 200,000+ VOD movies & series, 4K, a TV guide, three login types and 24/7 support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels arranged like a real TV guide',
    text: 'Channels are grouped by topic and country, each with its logo and the programme on air. Everybody can jump between sport, news and entertainment with the remote and pin their favourites to the top.',
    points: ['50,000+ live channels', 'Now and next in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/pv-14.webp',
    alt: 'Parivar IPTV player with network stations listed by city, a morning show playing and the guide timeline below',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD movies and series for when live TV can wait',
    text: 'Films and series sit on their own shelves with posters and ratings. Episodes are split by season, and most players pick up at the minute you stopped.',
    points: ['Movies and complete series', 'Posters, ratings and plots', 'Resume where you left off in most apps'],
    image: '/images/player/pv-01.webp',
    alt: 'Parivar IPTV 4K series category with rows of series posters, years and ratings',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login for the TV, the laptop and every phone',
    text: 'Install the player on each device at home. The plan decides how many play together, so a match, a drama and a cartoon can run at the same time.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG, phones and computers', 'A dedicated install guide per device'],
    image: '/images/sections/pv-device-lineup.webp',
    alt: 'Illustration of a TV, laptop, phone and streaming stick all running Parivar IPTV',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with Parivar IPTV"
        lead="Parivar IPTV combines live TV, a VOD library, a programme guide and three login types in a single subscription. This page explains what each part means in daily life, before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every Parivar plan includes" id="all-features-title">
            They come with every [plan](/pricing/), whatever its length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Which of the three logins will you use?" id="login-title">
            We send the login type that fits your device. The [getting started help](/support/getting-started/#login-details) explains each one further.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. Groups, EPG and the VOD library all load together, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>A single web address that almost every player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where it goes.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try every feature on your own TV first"
        text="Ask for a [free trial](/free-trial/), or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Start a free trial"
      />
    </>
  );
}
