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

function photoDetails(index: number) {
  const [file,author,license,alt] = photos[index]
  const encoded = encodeURIComponent(file)
  const source = 'https://commons.wikimedia.org/wiki/File:' + encoded
  const src = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encoded + '?width=960'
  const licenseUrl = license.startsWith('zero') ? 'https://creativecommons.org/publicdomain/' + license + '/' : 'https://creativecommons.org/licenses/' + license + '/'
  return {src,source,author,license,licenseUrl,alt}
}
export function BahamasImage({index}: {index:number}) {
  const {src,alt} = photoDetails(index)
  return <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} referrerPolicy="no-referrer" className="absolute inset-0 size-full object-cover" />
}
export function BahamasCredit({index,locale}: {index:number;locale:Locale}) {
  const {source,author,license,licenseUrl,alt}=photoDetails(index)
  return <p className="mt-2 text-[10px] leading-snug text-muted-foreground"><a href={source} target="_blank" rel="noreferrer" className="underline">{alt} · {author}</a> · <a href={licenseUrl} target="_blank" rel="noreferrer" className="underline">{license.startsWith('zero')?'CC0':'CC '+license.toUpperCase().replace('/',' ')}</a> · {locale==='ru'?'кадрирование':'cropped'}</p>
}
export function BahamasPhoto({index,locale}: {index:number;locale:Locale}) {
  return <figure className="w-full overflow-hidden"><div className="relative aspect-[4/3] overflow-hidden bg-foreground/10"><BahamasImage index={index} /></div><BahamasCredit index={index} locale={locale} /></figure>
}
