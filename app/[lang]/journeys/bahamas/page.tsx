import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { SectionHeading } from '@/components/site/section-heading'
import { EnquirySection } from '@/components/site/enquiry-section'
import { JourneyHero } from '@/components/journey/journey-hero'
import { JourneyOverview } from '@/components/journey/journey-overview'
import { getDictionary } from '@/lib/dictionaries'
import { alternates, isLocale } from '@/lib/i18n'
import { getJourneys } from '@/lib/journeys'
import { bahamas } from '@/lib/bahamas'
import { BahamasPhoto, highlightPhotos } from '@/components/journey/bahamas-photos'
import { BahamasRoute } from '@/components/journey/bahamas-route'

const PATH = '/journeys/bahamas'

export async function generateMetadata({ params }: PageProps<'/[lang]/journeys/bahamas'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return { title: bahamas[lang].title, description: bahamas[lang].overview.primary[0], alternates: alternates(lang, PATH) }
}

export default async function BahamasPage({ params }: PageProps<'/[lang]/journeys/bahamas'>) {
  const { lang: locale } = await params
  if (!isLocale(locale)) notFound()
  const dict = getDictionary(locale)
  const journey = getJourneys(locale, dict).find(j => j.slug === 'bahamas')
  if (!journey) notFound()
  const t = bahamas[locale]
  return (
    <>
      <SiteHeader locale={locale} path={PATH} dict={dict.header} enquireLabel={dict.common.enquire} />
      <main>
        <JourneyHero journey={journey} locale={locale} dict={dict} />
        <JourneyOverview dict={t.overview} />
        <section className="theme-light">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
            <SectionHeading index="02" eyebrow={t.highlightsTitle} title={t.highlightsTitle} />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.highlights.map(([title, description], i) => <article key={title} className="border-t border-border pt-5"><BahamasPhoto index={highlightPhotos[i]} locale={locale} /><p className="eyebrow mb-4 mt-4">{String(i + 1).padStart(2, '0')}</p><h3 className="font-display text-3xl">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p></article>)}
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeading index="03" eyebrow={t.routeLabel} title={t.routeTitle} />
          <BahamasRoute locale={locale} />
        </section>
        <section className="theme-light">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
            <SectionHeading index="05" eyebrow={t.formatTitle} title={t.formatTitle} />
            <dl className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3">
              {t.facts.map(([label, value]) => <div key={label} className="border-t border-border pt-5"><dt className="eyebrow">{label}</dt><dd className="mt-2 font-display text-2xl">{value}</dd></div>)}
            </dl>
            <h3 className="mt-12 font-display text-3xl">{t.termsTitle}</h3><p className="mt-4 max-w-2xl leading-relaxed">{t.terms}</p>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeading index="06" eyebrow="FAQ" title={t.faqTitle} />
          <div className="mt-8">{t.faq.map(([q,a]) => <details key={q} className="border-b border-border py-5"><summary className="cursor-pointer font-display text-2xl">{q}</summary><p className="mt-4 max-w-2xl text-muted-foreground">{a}</p></details>)}</div>
          <Link href="#enquire" className="mt-10 inline-flex rounded-full border border-foreground/60 px-8 py-4 text-xs uppercase tracking-widest">{dict.common.enquire}</Link>
        </section>
        <EnquirySection index="07" locale={locale} eyebrow={dict.enquirySection.eyebrow} form={dict.form} journey="bahamas" title={t.enquiryTitle} description={t.enquiryDescription} />
      </main>
      <SiteFooter locale={locale} dict={dict.footer} />
    </>
  )
}
