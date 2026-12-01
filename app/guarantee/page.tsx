import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, Section, SectionHead } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Faq } from '@/components/sections/Faq';
import { CtaBand } from '@/components/sections/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { Icon, type IconName } from '@/components/icons/Icon';
import { faqSchema, webPageSchema } from '@/lib/seo/schema';
import { buildMetadata } from '@/lib/seo/metadata';
import { services } from '@/lib/data/services';
import { company } from '@/lib/data/site';
import { CONTENT_UPDATED, formatUpdated } from '@/lib/data/updated';
import type { FAQ } from '@/lib/data/types';

const DESCRIPTION =
  'What the UAE Quick workmanship guarantee covers: 30 days on every job, 90 days on AC repairs, a free return visit if the same fault comes back, and no call-out fee.';

export const metadata: Metadata = buildMetadata({
  title: 'Our Workmanship Guarantee | 30 Days, 90 on AC Repairs | UAE Quick',
  description: DESCRIPTION,
  path: '/guarantee',
});

const faqs: FAQ[] = [
  { q: 'How long is the UAE Quick guarantee?', a: 'Every job is covered by a 30-day workmanship guarantee. AC repairs carry 90 days. If the same fault returns in that period as a result of our work, we come back and put it right at no charge.' },
  { q: 'What does the guarantee not cover?', a: 'New or unrelated faults, and problems caused by misuse. If a different part fails, or the fault is unrelated to the work we did, it is treated as a new job and quoted in writing like any other.' },
  { q: 'Is there a call-out fee if I do not go ahead?', a: 'No. The technician assesses the job and gives you a fixed written price first. If you decide not to proceed, you owe nothing for the visit.' },
  { q: 'What if I am not happy with a clean?', a: 'The team walks the property with you at the end and redoes anything you are not satisfied with before leaving. The work is also covered by the 30-day guarantee.' },
  { q: 'How do I make a claim?', a: `Call or WhatsApp ${company.phoneDisplay} with your booking details and what has happened. We arrange a return visit; you do not need to fill in a form.` },
];

export default function GuaranteePage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Guarantee', path: '/guarantee' }]} />

      <section className="bg-gradient-to-br from-brand to-brand-dark py-12 text-white md:py-16">
        <Container>
          <span className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
            Every job · Every area
          </span>
          <h1 className="max-w-3xl text-balance text-3xl font-extrabold leading-tight md:text-4xl">
            The UAE Quick Workmanship Guarantee
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            Thirty days on every job and ninety days on AC repairs. If the same fault comes back because of our work,
            we return and fix it free. No call-out fee, and a fixed written price before anything starts.
          </p>
          <p className="mt-4 text-xs text-white/70">
            Last updated <time dateTime={CONTENT_UPDATED.trust}>{formatUpdated(CONTENT_UPDATED.trust)}</time>
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-5 md:grid-cols-4">
            {([
              { icon: 'ShieldCheck', title: '30-day guarantee', text: 'On the workmanship of every job: handyman, plumbing, electrical, cleaning, painting, moving, garden and pool.' },
              { icon: 'Snowflake', title: '90 days on AC repairs', text: 'AC repairs carry a longer warranty. Same fault within 90 days, we come back free.' },
              { icon: 'Coins', title: 'Fixed price first', text: 'A written quote after the technician sees the job and before work begins. Parts quoted before they are fitted.' },
              { icon: 'Phone', title: 'No call-out fee', text: 'If you decide not to go ahead after the quote, you pay nothing for the visit.' },
            ] as { icon: IconName; title: string; text: string }[]).map((c) => (
              <div key={c.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
                <Icon name={c.icon} size={28} className="text-brand" />
                <h2 className="mt-3 font-bold text-brand">{c.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{c.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section muted>
        <Container>
          <div className="prose-local mx-auto max-w-3xl">
            <h2>What the guarantee covers</h2>
            <p>
              The guarantee covers our workmanship. If the fault we fixed returns within the guarantee period as a
              result of our work, we return and rectify it at no charge. It applies to every service we offer and in
              every community we cover.
            </p>
            <ul>
              <li>A repair that fails again: a leak that reopens, a lock that sticks, a socket that stops working.</li>
              <li>An AC fault that returns within 90 days of the repair.</li>
              <li>A clean you are not satisfied with. The team redoes it during the walk-through, and the guarantee
                covers anything raised afterwards.</li>
              <li>Painting and partition work, and furniture or fittings we installed.</li>
            </ul>
            <h2>What it does not cover</h2>
            <p>
              New or unrelated faults, and issues caused by misuse. If a different part fails after we visited, or
              the problem is not connected to the work we did, it is a new job and is quoted in writing like any
              other. Parts carry their own manufacturer warranty where one applies.
            </p>
            <h2>How pricing works with the guarantee</h2>
            <p>
              Prices on this site are starting prices. The technician assesses the job on arrival and gives you a
              fixed written quote before any work starts, with parts listed separately where they apply. You pay once
              the job is finished. Booking for the same day costs the same as booking ahead. See the{' '}
              <Link href="/pricing">full price list</Link> or read{' '}
              <Link href="/same-day">how booking and the 4 PM cut-off work</Link>.
            </p>
            <h2>If something goes wrong</h2>
            <p>
              Call or WhatsApp us with your booking details and what has happened. We arrange a return visit. There
              is no form to fill in and no fee for the return.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead title="Covered Services" intro="The guarantee applies to all of them." />
          <ul className="grid gap-3 sm:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="flex items-center gap-2 rounded-xl border border-slate-100 bg-white px-4 py-3 font-semibold text-brand shadow-card hover:text-accent">
                  <Icon name={s.icon} size={18} /> {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Faq faqs={faqs} title="Guarantee - FAQs" />
      <CtaBand title="Book With the Guarantee Included" />
      <JsonLd data={[webPageSchema({ path: '/guarantee', name: 'The UAE Quick Workmanship Guarantee', description: DESCRIPTION, dateModified: CONTENT_UPDATED.trust }), faqSchema(faqs)]} />
    </>
  );
}
