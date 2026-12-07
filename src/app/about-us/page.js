import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Parivar IPTV | About the Family-First IPTV Service';
const description =
  'Parivar IPTV (also Parivar TV): a family-first IPTV service for the USA, Canada and Europe with 50,000+ channels, a free trial and 24/7 WhatsApp support.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Open information', text: 'Prices, install guides and [policies](/terms-of-service/) are all public, so the family decides with every fact on the table.' },
  { icon: 'devices', title: 'Screens you own', text: 'The service runs on [devices already in the house](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A page per device', text: 'Every [install guide](/installation/) covers one device only, so you read just the steps that apply.' },
  { icon: 'chat', title: 'People who answer', text: 'Your message reaches a team member who looks at your real setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Parivar IPTV, the family-first IPTV service"
        lead="Parivar IPTV (also written Parivar TV) is a [4K IPTV service](/features/) for households that want live TV, sport and films on every screen without a cable contract, a dish or any technical know-how. Parivar is a Hindi word for family, and the family is who we build it for."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/pv-world-reel.webp" alt="Illustration of a globe linking the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What the service does</h2>
            <p>
              Live channels and a VOD library reach your TV over the home internet, in up to 4K. You add a player app to a <Link href="/devices/">device the family already owns</Link>, type the login we send, and the line-up appears sorted by topic and country.
            </p>
            <h2>Why we chose the name Parivar</h2>
            <p>
              Most homes now have people watching different things at the same time: a match in the lounge, cartoons in the bedroom, a series on a phone. One plan with up to three screens covers that, so we keep <Link href="/pricing/">the plans easy to read</Link>, offer a <Link href="/free-trial/">free trial</Link> before you commit and explain each step in everyday words.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Parivar IPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="What we stand for" title="Four promises to every household" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Built around the USA, Canada and Europe</h2>
          <p>
            Our viewers live in the USA, Canada and Europe, so national and local channels from those regions sit beside packages from the rest of the world. Looking for something particular? Open the <Link href="/channels/">channels page</Link> or send us your list.
          </p>
          <h2>For people who want to resell</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller program</Link>, which brings a personal panel and credit packs priced by volume.
          </p>
          <h2>Content owners come first</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Have a question for the Parivar team?" text="Write to us on WhatsApp before you buy. Many answers already sit in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
