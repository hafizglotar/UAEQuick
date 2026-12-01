import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, Section, SectionHead } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Pricing } from '@/components/sections/Pricing';
import { Faq } from '@/components/sections/Faq';
import { CtaBand } from '@/components/sections/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { Icon } from '@/components/icons/Icon';
import { faqSchema, webPageSchema, itemListSchema } from '@/lib/seo/schema';
import { buildMetadata } from '@/lib/seo/metadata';
import { services } from '@/lib/data/services';
import { lowerKeyword } from '@/lib/seo/titles';
import { CONTENT_UPDATED, formatUpdated } from '@/lib/data/updated';
import type { FAQ } from '@/lib/data/types';

const DESCRIPTION =
  'Every UAE Quick starting price on one page: AC, handyman and plumbing, electrician, cleaning, movers, painting, garden and pool. Fixed quotes, no call-out fee.';

export const metadata: Metadata = buildMetadata({
  title: 'Home Maintenance Prices in Dubai | Full Price List | UAE Quick',
  description: DESCRIPTION,
  path: '/pricing',
});

const faqs: FAQ[] = [
  { q: 'Are these the final prices?', a: 'They are starting prices. The technician assesses the job on arrival and gives you a fixed written quote before any work starts. Parts and materials are listed separately where they apply, and the quote does not change once you accept it.' },
  { q: 'Is there a call-out fee?', a: 'No. If you decide not to go ahead after the quote, you pay nothing for the visit.' },
  { q: 'Does same-day booking cost more?', a: 'No. Booking before 4 PM for a visit today costs the same as booking ahead. There is no urgency surcharge. After-hours emergencies outside 8 AM to 10 PM are quoted separately.' },
  { q: 'Are prices the same across Dubai?', a: 'Yes. The same starting prices apply in all 14 communities we cover, from Dubai Marina to Emirates Hills. Building access rules can affect arrival time but not the price.' },
  { q: 'When do I pay?', a: 'After the job is finished. Every job carries a 30-day workmanship guarantee, with 90 days on AC repairs.' },
];

export default function PricingPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Pricing', path: '/pricing' }]} />

      <section className="bg-gradient-to-br from-brand to-brand-dark py-12 text-white md:py-16">
        <Container>
          <span className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
            Fixed quotes · No call-out fee · Same price every day
          </span>
          <h1 className="max-w-3xl text-balance text-3xl font-extrabold leading-tight md:text-4xl">
            Home Maintenance Prices in Dubai
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            Every starting price we publish, in one place. The final price is confirmed in writing after the
            technician sees the job and before work begins. The same prices apply in all the communities we cover,
            whether you book for today or next week.
          </p>
          <p className="mt-4 text-xs text-white/70">
            Last updated <time dateTime={CONTENT_UPDATED.trust}>{formatUpdated(CONTENT_UPDATED.trust)}</time>
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <nav aria-label="Price list sections" className="mx-auto mb-10 flex max-w-4xl flex-wrap justify-center gap-2">
            {services.map((s) => (
              <a key={s.slug} href={`#${s.slug}`} className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold text-brand hover:border-brand">
                {s.name}
              </a>
            ))}
          </nav>
          <div className="space-y-14">
            {services.map((s) => (
              <section key={s.slug} id={s.slug} className="scroll-mt-24">
                <SectionHead
                  title={`${s.name} Prices`}
                  intro={`Starting from ${s.startingPrice}. ${s.costGuidance}`}
                />
                <Pricing rows={s.pricing} />
                <p className="mx-auto mt-3 max-w-3xl text-center text-sm">
                  <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-1 font-semibold text-brand hover:text-accent">
                    <Icon name={s.icon} size={16} /> Full details: {lowerKeyword(s.keyword)} in Dubai →
                  </Link>
                </p>
              </section>
            ))}
          </div>
        </Container>
      </Section>

      <Section muted>
        <Container>
          <div className="prose-local mx-auto max-w-3xl">
            <h2>How our pricing works</h2>
            <ol>
              <li>You describe the job by call, WhatsApp or the quote form. A photo helps.</li>
              <li>The technician assesses it on arrival and gives you a fixed written price, with parts listed separately where they apply.</li>
              <li>You decide. There is no call-out fee if you do not go ahead.</li>
              <li>The work is done and you pay when it is finished.</li>
              <li>Every job is covered by our <Link href="/guarantee">workmanship guarantee</Link>: 30 days, or 90 days on AC repairs.</li>
            </ol>
            <p>
              Need someone today? Read <Link href="/same-day">how the 4 PM cut-off works</Link>. Same-day visits are
              charged at the prices above.
            </p>
          </div>
        </Container>
      </Section>

      <Faq faqs={faqs} title="Pricing - FAQs" />
      <CtaBand title="Get a Fixed Quote Today" />
      <JsonLd
        data={[
          webPageSchema({ path: '/pricing', name: 'Home Maintenance Prices in Dubai', description: DESCRIPTION, dateModified: CONTENT_UPDATED.trust }),
          itemListSchema('UAE Quick starting prices by service', services.map((s) => ({ name: `${s.name} from ${s.startingPrice}`, path: `/services/${s.slug}` }))),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
