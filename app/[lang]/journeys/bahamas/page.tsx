import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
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
import { BahamasImage, BahamasCredit, highlightPhotos } from '@/components/journey/bahamas-photos'
import { Carousel } from '@/components/site/carousel'
import { Faq } from '@/components/journey/faq'
import { JourneyActions } from '@/components/journey/journey-actions'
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
        <section aria-labelledby="highlights-title" className="mx-auto max-w-7xl px-6 pb-16 lg:px-10 lg:pb-24">
          <Carousel label={t.highlightsTitle} previousLabel={dict.caribbean.highlights.previous} nextLabel={dict.caribbean.highlights.next}
            stripClassName="gap-3" itemClassName="w-[calc(80%+0.75rem)] sm:w-[calc(46%+0.75rem)] md:w-[calc(38%+0.75rem)] lg:w-[calc(30%+0.75rem)] xl:w-[calc(26%+0.75rem)]"
            toolbar={<h2 id="highlights-title" className="eyebrow flex items-center gap-4"><span className="text-primary">02</span>{t.highlightsTitle}</h2>}
            items={t.highlights.map(([title,description],i)=>({key:title,node:<div><article className="relative aspect-[2/3] overflow-hidden rounded-2xl border border-border sm:aspect-[4/5]">
              <BahamasImage index={highlightPhotos[i]} />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 via-55% to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 px-4 pb-4 sm:px-6 sm:pb-5 md:px-7">
                <h3 className="font-display text-[1.625rem] tracking-[-0.03em] text-white sm:text-3xl">{title}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-white/85">{description}</p>
              </div></article><BahamasCredit index={highlightPhotos[i]} locale={locale} /></div>}))}
          />
        </section>
        <BahamasRoute locale={locale} />
        <section className="theme-light">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
            <SectionHeading index="05" eyebrow={t.termsTitle} title={t.termsTitle} />
            <p className="mt-8 max-w-2xl text-lg leading-relaxed">{t.terms}</p>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 pt-16 lg:px-10 lg:pt-24">
          <SectionHeading index="06" eyebrow={t.formatTitle} title={t.formatTitle} />
          <dl className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3">
            {t.facts.map(([label,value])=><div key={label} className="border-t border-border pt-5"><dt className="eyebrow">{label}</dt><dd className="mt-2 font-display text-2xl">{value}</dd></div>)}
          </dl>
        </section>
        <JourneyActions dict={dict.caribbean.actions} bookingHref={null} />
        <Faq dict={{eyebrow:'FAQ',title:t.faqTitle,items:t.faq.map(([question,answer])=>({question,answer}))}} />
        <EnquirySection index="08" locale={locale} eyebrow={dict.enquirySection.eyebrow} form={dict.form} journey="bahamas" title={t.enquiryTitle} description={t.enquiryDescription} />
      </main>
      <SiteFooter locale={locale} dict={dict.footer} />
    </>
  )
}
