import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no accounts,
 * no tracking cookies, no payments on the site; forms only prepare a WhatsApp message).
 * Bracketed placeholders mark details the operator still has to supply.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Parivar IPTV”, “we”, “us”)` : 'Parivar IPTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Parivar IPTV | Terms of Service, Plain and Short',
    metaDescription: 'Parivar IPTV terms of service in plain English: how orders and activation work, screens per plan, household use, refunds and support, before you subscribe.',
    description: 'The rules for using this website and for buying a Parivar IPTV plan.',
    sections: [
      { h: '1. Who is covered', p: [`These terms apply to every visitor of ${domain} and to every subscription supplied by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What you get', p: ['Parivar IPTV provides access to an internet television service. Once an order is confirmed we send login details that you type into a compatible player app built by someone else. We do not make, sell or control those apps.', 'The channel and VOD line-up changes over time. If one channel matters to your family, ask the [team](/contact/) before paying or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and paying', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. No payment is taken on this website.', facts.paymentMethods.length ? `Accepted: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment options in the chat when you order.'] },
      { h: '4. Screens and the household', p: ['Every plan sets how many screens may play at the same moment. You can install the player on more devices than that, but only that number can stream together.', 'The login belongs to your own household. Passing it to people outside the home, reselling it or publishing it online is not allowed and can lead to suspension. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree to use the service lawfully, not to disturb it, not to record or redistribute the streams and not to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service steady, yet what you see also depends on your internet line, your device and third-party apps outside our control. We cannot promise it will never be interrupted.'] },
      { h: '8. Copyright', p: ['We respect the people who make content. Our [DMCA & Copyright Policy](/dmca/) explains how to report a concern.'] },
      { h: '9. Liability', p: ['To the extent the law permits, Parivar IPTV is not responsible for indirect or consequential loss arising from use of the service. Your statutory consumer rights stay as they are.'] },
      { h: '10. Changes', p: ['These terms may be updated. The date at the top of the page tells you which version is current.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms follow the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Questions', p: [`If anything in these terms is unclear, write to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Parivar IPTV | Privacy Policy: No Accounts, No Tracking',
    metaDescription: 'Parivar IPTV privacy policy: no accounts or tracking cookies, forms that just open WhatsApp, the subscription details we keep and how to use your data rights.',
    description: 'What this website and the Parivar IPTV team collect, why, and the choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} treats personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['There are no customer accounts, and the site does not save what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a written message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may handle routine technical data such as IP address, browser type and the pages requested, in order to serve the site safely.'] },
      { h: '3. Cookies and storage', p: ['We set no advertising or analytics cookies. The browser keeps one session flag so the WhatsApp tip stays closed once you dismiss it. If that changes, this policy will be updated and consent asked for where the law requires it.'] },
      { h: '4. WhatsApp chats', p: ['When you write to us on WhatsApp we see your number, profile name and messages, and use them to answer, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, and its own privacy policy covers how messages are handled.'] },
      { h: '5. Subscription data', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept for as long as they are needed to run the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. It goes only to providers we need in order to operate the service, or where the law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or erase your data, write to us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date shows the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Parivar IPTV | Refund Policy: 5 Days to Report a Fault',
    metaDescription: 'Parivar IPTV refund policy: report a technical fault within 5 days of purchase and, if support cannot solve it, request a refund. Steps and conditions inside.',
    description: 'When a Parivar IPTV plan qualifies for a refund and how to ask for one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or particular channels first. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault keeps you from using the service after activation, tell the team within ${facts.refundWindowDays} days of buying. If it cannot be repaired in that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask, write to us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When no refund is due', p: ['Refunds cover faults on our side that support cannot resolve. They usually do not apply when the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Give us a chance first', p: ['Most faults, such as a [login error](/support/troubleshooting/#login-error), the choice of player or [buffering](/blog/stop-iptv-buffering/), are fixed quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How the money comes back', p: ['Approved refunds are returned by the original payment method where possible. How long it takes depends on that method.'] },
      { h: '6. Your legal rights', p: ['Nothing in this policy limits the rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Parivar IPTV | DMCA & Copyright Notice Policy',
    metaDescription: 'Parivar IPTV DMCA and copyright policy: how rights holders send a notice, what it must include, how counter-notices work and how repeat infringers are treated.',
    description: 'How rights holders can raise a copyright concern with Parivar IPTV, and how counter-notices are handled.',
    sections: [
      { h: '1. Where we stand', p: ['Parivar IPTV respects content owners and expects its customers to do likewise. We read every copyright notice and act on valid ones, which may mean removing or disabling access to the material.'] },
      { h: '2. Sending a notice', p: [`Send notices on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should contain:`], list: ['The physical or electronic signature of the rights holder or an authorised representative', 'The copyrighted work you believe has been infringed', 'The material or channel concerned, described precisely enough for us to locate it', 'Your full name, postal address, phone number and email', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was taken down by mistake, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['Subscriptions of users who infringe copyright more than once may be suspended or ended.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this site belong to their owners and are used only to describe [compatibility](/devices/). Naming them does not mean they endorse us.'] },
    ],
  },
};
