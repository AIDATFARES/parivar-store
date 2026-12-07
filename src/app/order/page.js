import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Parivar IPTV | Order Your Family IPTV Plan Online';
const description =
  'Parivar IPTV order form: pick 3, 6 or 12 months, 1 to 3 screens and your device, then confirm on WhatsApp. Every plan includes 4K, a TV guide and 24/7 support.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Order your Parivar IPTV plan"
        lead="Select the plan, the screens and the device and the form writes a WhatsApp message for you. A team member then confirms the total, the payment and the activation in that chat. Prefer to compare first? Look at [all prices](/pricing/) or the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
