import type { Locale } from '@/lib/i18n'

const photos = [
  [
    "Nassau_Harbor_2024.jpg",
    "Larry D. Moore",
    "by/4.0",
    "Nassau Harbour"
  ],
  [
    "Highborne_Cay_(Exuma_Islands,_Bahamas)_1.jpg",
    "James St. John",
    "by/2.0",
    "Highbourne Cay"
  ],
  [
    "2009-365-92_A_River_of_Glass_(3426286446).jpg",
    "cogdogblog",
    "zero/1.0",
    "Shroud Cay"
  ],
  [
    "Pig_swimming.jpg",
    "cdorobek (Trent / Nina Lu)",
    "by/2.0",
    "Pig Beach"
  ],
  [
    "Ginglymostoma_cirratum_bahamas.jpg",
    "Kim",
    "by-sa/2.0",
    "Nurse sharks at Highbourne Cay"
  ],
  [
    "2009-365-95_Curves_(3426317418).jpg",
    "cogdogblog",
    "zero/1.0",
    "Warderick Wells"
  ],
  [
    "2011_04_15_Allens_Cay_Iguana_-_Cyclura_Cychlura_Inornata_-_Exumas,_Bahamas.JPG",
    "Jimi world",
    "by/3.0",
    "Allen’s Cay iguana"
  ],
  [
    "Flying_over_Stanlel_Cay_(3425540229).jpg",
    "cogdogblog",
    "zero/1.0",
    "Staniel Cay aerial view"
  ],
  [
    "Highborne_Cay_(Exuma_Islands,_Bahamas)_2.jpg",
    "James St. John",
    "by/2.0",
    "Exuma waters"
  ]
]
export const dayPhotos = [0,1,2,3,4,5,6,0]
export const highlightPhotos = [3,7,2,5]

export function BahamasPhoto({ index, locale }: { index: number; locale: Locale }) {
  const [file,author,license,alt] = photos[index]
  const encoded = encodeURIComponent(file)
  const source = 'https://commons.wikimedia.org/wiki/File:' + encoded
  const src = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encoded + '?width=960'
  const licenseUrl = license.startsWith('zero') ? 'https://creativecommons.org/publicdomain/' + license + '/' : 'https://creativecommons.org/licenses/' + license + '/'
  return <figure className="w-full overflow-hidden">
    <div className="aspect-[4/3] overflow-hidden bg-foreground/10"><img src={src} alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" className="size-full object-cover" /></div>
    <figcaption className="mt-1 text-[10px] leading-snug text-muted-foreground"><a href={source} target="_blank" rel="noreferrer" className="underline">{alt} · {author}</a> · <a href={licenseUrl} target="_blank" rel="noreferrer" className="underline">{license.startsWith('zero') ? 'CC0' : 'CC ' + license.toUpperCase().replace('/', ' ')}</a> · {locale==='ru'?'кадрирование':'cropped'}</figcaption>
  </figure>
}
