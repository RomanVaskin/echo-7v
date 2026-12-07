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
import { YachtDetails } from '@/components/journey/yacht-details'
import { caribbeanYacht } from '@/lib/caribbean'
import { EnquiryForm } from '@/components/site/enquiry-form'
import { cabinOptionIds, cabinOptions, cabinOptionImages } from '@/lib/booking/voyage'
import Image from 'next/image'
import Link from 'next/link'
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
        <YachtDetails yacht={{...caribbeanYacht,name:'Lagoon 450 SporTop',year:''}} dict={{...dict.caribbean.yacht,description:locale==='ru'?'Планируемая модель катамарана — Lagoon 450 SporTop. Четыре двухместные гостевые каюты, до восьми гостей, капитан и шеф-повар. Фотографии демонстрируют модель; конкретное судно подтверждается при бронировании.':'Planned catamaran model: Lagoon 450 SporTop. Four double guest cabins, up to eight guests, a skipper and chef. Photos illustrate the model; the specific vessel is confirmed when booking.'}} />
        <section id="booking" aria-labelledby="bahamas-booking-title" className="theme-light mt-16 scroll-mt-6">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
            <SectionHeading id="bahamas-booking-title" eyebrow={dict.booking.eyebrow} title={dict.booking.chooseTitle} description={locale==='ru'?'Выберите вариант размещения и оставьте заявку. Стоимость и доступность подтвердит команда Seasmates.':'Choose your accommodation and send an enquiry. The Seasmates team will confirm pricing and availability.'} />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {cabinOptionIds.map(id=>{const option=dict.booking.options[id];return <article key={id} className="flex flex-col overflow-hidden rounded-2xl border border-border">
                <div className="relative aspect-[4/3]"><Image src={cabinOptionImages[id]} alt={option.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" /></div>
                <div className="flex flex-1 flex-col gap-3 p-6"><h3 className="font-display text-2xl">{option.title}</h3><p className="text-sm leading-relaxed">{option.description}</p><p className="eyebrow">{option.guests} · {option.berths}</p>
                {cabinOptions[id].discountRate>0 && <p className="text-sm text-primary">{dict.booking.save}</p>}
                <div className="mt-auto pt-3"><EnquiryForm locale={locale} dict={dict.form} journey="bahamas" accommodation={id} /></div></div>
              </article>})}
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6">
              <div><p className="font-display text-4xl">30%</p><p className="mt-2 text-sm">{locale==='ru'?'При подтверждении бронирования':'Upon booking confirmation'}</p></div>
              <div><p className="font-display text-4xl">70%</p><p className="mt-2 text-sm">{locale==='ru'?'За 30 дней до путешествия':'30 days before departure'}</p></div>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">{locale==='ru'?'Онлайн-оплата пока недоступна. После подтверждения стоимости и дат команда согласует оплату через PayPal.':'Online payment is not available yet. Once the price and dates are confirmed, the team will arrange payment via PayPal.'}</p>
          </div>
        </section>
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 pt-12 sm:flex-row lg:px-10"><Link href="#booking" className="enquiry-submit flex items-center justify-center rounded-full px-10 py-4 text-xs uppercase tracking-[0.14em]">{dict.common.book}</Link><Link href="#enquire" className="flex items-center justify-center rounded-full border border-foreground/60 px-10 py-4 text-xs uppercase tracking-[0.14em]">{dict.caribbean.actions.ask}</Link></div>
        <Faq dict={{eyebrow:'FAQ',title:t.faqTitle,items:t.faq.map(([question,answer])=>({question,answer}))}} />
        <EnquirySection index="08" locale={locale} eyebrow={dict.enquirySection.eyebrow} form={dict.form} journey="bahamas" title={t.enquiryTitle} description={t.enquiryDescription} />
      </main>
      <SiteFooter locale={locale} dict={dict.footer} />
    </>
  )
}
