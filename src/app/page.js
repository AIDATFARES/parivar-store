import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Parivar IPTV | One IPTV Subscription for the Whole Family';
const description =
  'Parivar IPTV: the best IPTV subscription for families, with 50,000+ channels and 200,000+ VOD movies & series in 4K, a free trial and 24/7 support.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: centred text on the page background, no image */}
      <section className="pv-hero" aria-labelledby="hero-title">
        <div className="container">
          <div className="pv-hero__inner hero-enter">
            <p className="pv-hero__pill">
              <b>4K</b> {lowestMonthly ? `Plans from ${lowestMonthly} a month` : 'Made for the whole household'}
            </p>
            <h1 id="hero-title">
              <span className="gradient-text">Parivar IPTV:</span> the best IPTV subscription for the whole family at home
            </h1>
            <p className="lead">
              Parivar IPTV (Parivar TV to many) puts <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series on every screen in the house, in 4K where the source allows. Dad gets the match, the kids get cartoons, everyone has a place on the same plan. It runs on <Link href="/devices/">the TVs and phones you already own</Link>, with a clear <Link href="/installation/">guide for each device</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                Choose a family plan <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Ask for a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="mi-hero__points">
              <li><Icon name="spark" /> 4K and Full HD</li>
              <li><Icon name="screens" /> Up to 3 screens at once</li>
              <li><Icon name="chat" /> 24/7 WhatsApp help</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Family plans" title="How much does a Parivar IPTV subscription cost?" id="plans-title">
            Three lengths, one price per plan, and 1, 2 or 3 screens to match the size of your household. Every plan has the whole [channel line-up](/channels/), the VOD library, the TV guide and [round-the-clock help](/support/). The longer the plan, the lower the cost per month.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facts strip */}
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

      {/* Posters */}
      <section className="section section--alt" aria-labelledby="posters-title">
        <div className="container">
          <SectionHead eyebrow="Movies and series" title="What is on the Parivar TV movie shelf?" id="posters-title">
            A library of 200,000+ VOD titles sits next to live TV: new releases, family films, long-running series and box sets, each with a poster, year and short plot. A small sample slides past below.
          </SectionHead>
          <PosterStrip />
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="How do you set up Parivar IPTV at home?" id="how-title">
            No dish, no engineer and no box to rent. A [supported device](/devices/) and your home internet are enough, and the first evening is usually all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Inside the player" title="What does Parivar IPTV look like on screen?" id="gallery-title">
            Real captures from a player app: live sport with its guide, news, networks, drama and series shelves. All of it comes with one [Parivar IPTV plan](/pricing/), and the [channels page](/channels/) explains how the line-up is grouped.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want these channels on your own living-room TV?</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link> or ask us about a channel your family follows.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="Something for everyone" title="Is there something for every age in the house?" id="cats-title">
            Sport, movies, news, children’s TV and world channels each sit in their own group, so grandparents, parents and kids can all find their programme without help.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Which TVs and phones work with Parivar IPTV?" id="devices-title">
            Parivar IPTV works on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers. Each one has its own step-by-step page.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Install guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Run your own IPTV business with Parivar behind you</h2>
              <p className="lead">
                Buy credits in bulk, create client lines in a panel and set your own retail prices. One credit covers one month of one connection; packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask to see the panel</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>One panel</strong> to create, renew and track client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>WhatsApp backup</strong> from the Parivar team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Is it Parivar IPTV or Parivar TV, and what else do people ask?" id="faq-title">
              Quick answers about the name, the plans and the setup. The [full FAQ](/faq/) and the [support centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two long reads for a smoother IPTV home" id="blog-title">
            Practical articles on choosing a plan and fixing buffering. Everything is on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Start with a free trial, keep it if the family likes it"
        text="Pick a plan now, or [ask for a free trial](/free-trial/) and test Parivar IPTV on your own TV before you pay."
        primary={{ href: '/pricing/', label: 'View Parivar IPTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
