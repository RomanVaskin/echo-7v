'use client'

import { useState, useRef } from 'react'
import { ArrowRight, MapPin } from 'lucide-react'
import { Carousel } from '@/components/site/carousel'
import { BahamasImage, BahamasCredit, dayPhotos } from './bahamas-photos'
import { bahamas } from '@/lib/bahamas'
import { getDictionary } from '@/lib/dictionaries'
import type { Locale } from '@/lib/i18n'
import { cn } from '@/lib/utils'

// Schematic island positions, not coordinates for navigation.
const points = [[90,55],[220,130],[270,205],[350,340],[330,290],[290,235],[195,105],[90,55]]
const stops = [
  { label: 'Palm Cay', x:90, y:55, days:[0,7] },
  { label: 'Highbourne Cay', x:220, y:130, days:[1] },
  { label: 'Shroud Cay', x:270, y:205, days:[2] },
  { label: 'Staniel Cay', x:350, y:340, days:[3] },
  { label: 'Compass / Cambridge', x:330, y:290, days:[4] },
  { label: 'Warderick Wells / Norman’s', x:290, y:235, days:[5] },
  { label: 'Allen’s Cay', x:195, y:105, days:[6] },
]

export function BahamasRoute({locale}: {locale:Locale}) {
  const t=bahamas[locale]
  const labels=getDictionary(locale).caribbean.days
  const [active,setActive]=useState(0)
  const [selection,setSelection]=useState<{key:string;nonce:number}|null>(null)
  const cards=useRef<HTMLElement>(null)
  const map=useRef<HTMLElement>(null)
  const scroll=(el:HTMLElement|null)=>el?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})
  const choose=(i:number)=>{setActive(i);setSelection(s=>({key:'day-'+i,nonce:(s?.nonce??0)+1}))}
  const chooseFromMap=(i:number)=>{choose(i);scroll(cards.current)}
  return <>
    <section ref={map} aria-labelledby="map-title" className="theme-light route-map-paper pt-12 lg:pt-16 scroll-mt-6">
      <div className="mx-auto max-w-7xl px-6 lg:px-10"><h2 id="map-title" className="eyebrow mb-8 flex items-center gap-4"><span>03</span>{t.routeTitle}</h2></div>
      <div className="bg-[#dfd4bf] px-3 py-6 text-[#484b5d] sm:px-8">
        <svg viewBox="0 0 530 410" className="mx-auto block w-full max-w-[1050px]" role="group" aria-label={t.routeTitle}>
          <defs><pattern id="sea-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#484b5d" strokeOpacity=".09" /></pattern></defs>
          <rect width="530" height="410" fill="url(#sea-grid)" />
          <path d="M22 35 Q65 10 126 36 L143 58 Q90 79 32 65 Z M190 95 Q215 85 231 111 L245 143 L224 155 Z M245 175 L268 171 L281 216 L263 226 Z M284 227 L311 216 L326 260 L306 270 Z M315 272 L339 269 L355 300 L332 313 Z M340 324 L366 321 L385 355 L360 370 Z" fill="#b9ac92" stroke="#9e917a" strokeWidth="1" />
          <polyline points={points.map(p=>p.join(',')).join(' ')} fill="none" stroke="#484b5d" strokeWidth="1.5" strokeDasharray="5 6" />
          {stops.map((s,i) => <g key={s.label} role="button" tabIndex={0} aria-label={s.label} aria-pressed={s.days.includes(active)} onClick={()=>chooseFromMap(s.days[0])} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();chooseFromMap(s.days[0])}}} className="cursor-pointer">
            <circle cx={s.x} cy={s.y} r="12" fill={s.days.includes(active)?'#484b5d':'#f3eadb'} stroke="#484b5d" />
            <text x={s.x} y={s.y+4} textAnchor="middle" fontSize="11" fill={s.days.includes(active)?'#fff':'#484b5d'}>{s.days.map(d=>d+1).join('/')}</text>
            <text x={s.x+17} y={s.y-7} fontSize="11" fill="#484b5d">{s.label}</text>
          </g>)}
          <text x="20" y="395" fontSize="12" letterSpacing="2" fill="#484b5d">SEASMATES · EXUMA</text>
        </svg>
        <p className="mx-auto max-w-7xl px-6 pb-5 text-xs">{t.mapNote}</p>
      </div>
    </section>
    <section ref={cards} aria-labelledby="days-title" className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24 scroll-mt-6">
      <Carousel label={labels.carouselLabel} previousLabel={labels.previous} nextLabel={labels.next}
        stripClassName="-my-6 py-6" itemClassName="w-[88%] min-[360px]:w-[85%] sm:w-[calc((100%-1.5rem)/1.6)] lg:w-[calc((100%-0.5rem)/2.5)]"
        scrollTo={selection} onSettle={key=>setActive(Number(key.replace('day-','')))}
        onStep={direction=>choose(Math.min(Math.max(active+direction,0),t.days.length-1))}
        stepState={{prev:active>0,next:active<t.days.length-1}}
        toolbar={<div className="flex flex-col gap-5"><p className="eyebrow flex items-center gap-4"><span className="text-primary">04</span>{t.programTitle}</p><h2 id="days-title" className="font-display text-balance text-4xl md:text-6xl">{t.programTitle}</h2></div>}
        items={t.days.map(([title,description],i)=>({key:'day-'+i,node:
          <article tabIndex={0} aria-current={active===i?'true':undefined} onClick={e=>{if(!(e.target as Element).closest('a,button'))setActive(i)}} onKeyDown={e=>{if(e.target===e.currentTarget&&(e.key==='Enter'||e.key===' ')){e.preventDefault();setActive(i)}}}
            className={cn('journal-page relative flex cursor-pointer flex-col rounded-2xl border border-border transition-[transform,box-shadow] duration-300 ease-out motion-reduce:transition-none',active===i?'z-10 scale-[1.035] shadow-[0_18px_40px_-18px_rgb(0_0_0/0.55)] motion-reduce:scale-100':'shadow-[0_8px_24px_-16px_rgb(0_0_0/0.4)]')}>
            <div aria-hidden="true" className="journal-binding"><span className="journal-cord" /><svg className="journal-cord-tail" viewBox="0 0 64 32" fill="none"><path d="M62 16 C 48 16, 34 13, 22 10 C 11 7, 3 11, 7 18 C 11 25, 26 23, 40 20" /></svg>{['20%','50%','80%'].map(left=><span key={left} className="journal-hole" style={{left}} />)}</div>
            <div className="flex min-w-0 flex-1 flex-col px-3 pb-3 md:px-3.5 md:pb-3.5">
              <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-foreground/[0.04] sm:aspect-[5/6]">
                <BahamasImage index={dayPhotos[i]} />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 via-40% to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-4 text-white md:p-5"><p className="eyebrow text-white/85">{t.day} {String(i+1).padStart(2,'0')}</p><h3 className="text-balance hyphens-auto break-words font-display text-[1.75rem] leading-[1.08] tracking-[-0.03em] md:text-[2rem]">{title}</h3></div>
              </div>
              <BahamasCredit index={dayPhotos[i]} locale={locale} />
              <div className="mt-4 flex flex-1 flex-col px-2 pb-2 md:px-2.5"><p className="whitespace-pre-line text-[0.9375rem] leading-relaxed text-muted-foreground">{description}</p>
                <div className="mt-auto pt-5"><button type="button" className="day-map-button" aria-label={labels.showOnMapLabel.replace('{day}',String(i+1))} onClick={()=>{setActive(i);scroll(map.current)}}><MapPin aria-hidden="true" className="day-map-button__icon" strokeWidth={1.25} /><span>{labels.showOnMap}</span><ArrowRight aria-hidden="true" className="day-map-button__arrow" strokeWidth={1.25} /></button></div>
              </div>
            </div>
          </article>}))}
      />
      <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted-foreground">{t.note}</p>
    </section>
  </>
}
