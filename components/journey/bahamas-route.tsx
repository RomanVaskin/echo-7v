'use client'

import { useState } from 'react'
import { BahamasPhoto, dayPhotos } from './bahamas-photos'
import { bahamas } from '@/lib/bahamas'
import type { Locale } from '@/lib/i18n'
import { SectionHeading } from '@/components/site/section-heading'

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
export function BahamasRoute({ locale }: { locale: Locale }) {
  const t = bahamas[locale]
  const [active, setActive] = useState(0)
  return <>
    <div className="mt-10 grid overflow-hidden border border-border lg:grid-cols-[1.3fr_1fr]">
      <div className="relative bg-[#dfd4bf] p-3 text-[#484b5d] sm:p-8">
        <svg viewBox="0 0 530 410" className="w-full" role="group" aria-label={t.routeTitle}>
          <defs><pattern id="sea-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#484b5d" strokeOpacity=".09" /></pattern></defs>
          <rect width="530" height="410" fill="url(#sea-grid)" />
          <path d="M22 35 Q65 10 126 36 L143 58 Q90 79 32 65 Z M190 95 Q215 85 231 111 L245 143 L224 155 Z M245 175 L268 171 L281 216 L263 226 Z M284 227 L311 216 L326 260 L306 270 Z M315 272 L339 269 L355 300 L332 313 Z M340 324 L366 321 L385 355 L360 370 Z" fill="#b9ac92" stroke="#9e917a" strokeWidth="1" />
          <polyline points={points.map(p=>p.join(',')).join(' ')} fill="none" stroke="#484b5d" strokeWidth="1.5" strokeDasharray="5 6" />
          {stops.map((s,i) => <g key={s.label} role="button" tabIndex={0} aria-label={s.label} aria-pressed={s.days.includes(active)} onClick={()=>setActive(s.days[0])} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setActive(s.days[0])}}} className="cursor-pointer">
            <circle cx={s.x} cy={s.y} r="12" fill={s.days.includes(active)?'#484b5d':'#f3eadb'} stroke="#484b5d" />
            <text x={s.x} y={s.y+4} textAnchor="middle" fontSize="11" fill={s.days.includes(active)?'#fff':'#484b5d'}>{s.days.map(d=>d+1).join('/')}</text>
            <text x={s.x+17} y={s.y-7} fontSize="11" fill="#484b5d">{s.label}</text>
          </g>)}
          <text x="20" y="395" fontSize="12" letterSpacing="2" fill="#484b5d">SEASMATES · EXUMA</text>
        </svg>
        <p className="text-xs">{t.mapNote}</p>
      </div>
      <div className="flex flex-col justify-center p-8">
        <BahamasPhoto index={dayPhotos[active]} locale={locale} /><p className="eyebrow mt-4">{t.day} {String(active+1).padStart(2,'0')}</p>
        <h3 className="mt-4 font-display text-4xl">{t.days[active][0]}</h3>
        <p className="mt-4 whitespace-pre-line leading-relaxed text-muted-foreground">{t.days[active][1]}</p>
      </div>
    </div>
    <div className="mt-16"><SectionHeading index="04" eyebrow={t.programTitle} title={t.programTitle} /></div>
    <div className="mt-8 grid gap-6 sm:grid-cols-2">
      {t.days.map(([title,description],i)=><article key={i} className={'flex flex-col gap-3 border p-5 text-left transition-colors '+(active===i?'border-primary bg-secondary/60':'border-border hover:border-primary/60')}><BahamasPhoto index={dayPhotos[i]} locale={locale} /><button type="button" onClick={()=>setActive(i)} aria-pressed={active===i} className="flex flex-col gap-3 text-left"><span className="eyebrow">{t.day} {String(i+1).padStart(2,'0')}</span><span className="font-display text-2xl">{title}</span><span className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{description}</span></button></article>)}
    </div>
    <p className="mt-6 text-sm text-muted-foreground">{t.note}</p>
  </>
}
