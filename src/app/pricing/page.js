import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Parivar IPTV | Family IPTV Plans from $35';
const description =
  'Parivar IPTV pricing: the best IPTV subscription from $35, with 50,000+ channels, 200,000+ VOD movies & series in 4K, 1 to 3 screens and a free trial.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="Parivar IPTV pricing: three plans for one, two or three screens"
        lead="Each Parivar IPTV plan carries the same 50,000+ [live channels](/channels/), the 200,000+ VOD library, 4K and Full HD, the TV guide and 24/7 WhatsApp help. You decide only the length and the number of screens, and longer plans cost less per month."
      />

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Choose a plan" title="Choose how long and how many screens" id="all-title">
            Flip the screen switch and every price updates. A 2-screen plan costs 10% less than two 1-screen plans.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="builder" aria-labelledby="builder-title">
        <div className="container">
          <SectionHead eyebrow="Plan builder" title="Would you like to decide in small steps?" id="builder-title">
            Pick the screens, then the months. The total, the monthly cost and the WhatsApp message change with each click, and the button sends your exact plan to the team.
          </SectionHead>
          <PlanFinder headingLevel="h3" />
        </div>
      </section>

      <section className="section" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Before you pay" title="Try it free, then make up your mind" id="inc-title">
              Tell the team your device and the channels you cannot live without, and trial access comes back on WhatsApp. No card, no obligation. Still comparing? Our [plan guide](/blog/pick-the-right-iptv-plan/) shows how to choose.
            </SectionHead>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Ask for a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Ask on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Want to sell to your own customers?</h3>
                <p>The <Link href="/reseller/">reseller program</Link> works with credit packs from {formatMoney(resellerConfig.packages[0].price)} instead of retail plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="What people ask about plans and payment" id="pfaq-title">
            Something else on your mind? The [full FAQ](/faq/) also covers devices, setup and support.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Torn between two plans?"
        text="Tell us who watches and on which screens, and we will suggest the right one. Or start with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Open the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
