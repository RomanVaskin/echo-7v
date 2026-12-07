import type { Dictionary } from '@/lib/dictionaries'
import { localePath, type Locale } from '@/lib/i18n'

export type AvailabilityStatus = 'enquiries-open' | 'limited' | 'coming-soon' | 'fully-booked'

export type Region = 'Caribbean' | 'Mediterranean' | 'Indian Ocean'

/**
 * Only confirmed details are filled in. Leave a field as `null`
 * and the UI will render it as "TBA".
 * Translatable text (destination, area, summary) lives in the dictionaries.
 */
type JourneyBase = {
  slug: string
  region: Region
  image: string
  /** Full-screen photo at the top of the journey page, when it differs from the card's `image`. */
  heroImage?: string
  nights: number | null
  dates: string | null
  vessel: string | null
  guests: string | null
  pricePerPerson: string | null
  status: AvailabilityStatus
  href: string | null
  /** Online booking page, for journeys sold online. */
  bookingHref?: string | null
  featured?: boolean
  coordinates: [number, number]
}

export type Journey = JourneyBase & {
  destination: string
  regionLabel: string
  area: string
  summary: string
  /** Card title when it differs from the destination name. */
  cardTitle?: string
  /** Short headline above the card's description. */
  cardLead?: string
  /** Short description shown on the journey card; only set for journeys with a confirmed programme. */
  tagline?: string
}

const journeysBase: JourneyBase[] = [
  {
    slug: 'caribbean',
    region: 'Caribbean',
    image: '/images/caribbean-page-hero-2.jpg',
    heroImage: '/images/caribbean-page-hero-2.jpg',
    nights: 10,
    // Localised dates live in the dictionaries (journeys.<slug>.dates).
    dates: null,
    vessel: null,
    guests: null,
    pricePerPerson: '$4,200',
    status: 'enquiries-open',
    href: '/journeys/caribbean',
    bookingHref: '/journeys/caribbean/book',
    featured: true,
    coordinates: [12.85, -61.3],
  },
  {
    slug: 'bahamas',
    region: 'Caribbean',
    // Temporary: the site's turquoise-lagoon shot until a photo of the Exumas is added
    image: '/images/bahamas-card.jpg',
    nights: 7,
    dates: null,
    vessel: 'Lagoon 450 SporTop',
    guests: '8',
    pricePerPerson: null,
    status: 'enquiries-open',
    href: '/journeys/bahamas',
    coordinates: [24.2, -76.4],
  },
  {
    slug: 'dalmatia',
    region: 'Mediterranean',
    image: '/images/dalmatia-card.jpg',
    nights: null,
    dates: null,
    vessel: null,
    guests: null,
    pricePerPerson: null,
    status: 'coming-soon',
    href: null,
    coordinates: [43.3, 16.4],
  },
  {
    slug: 'seychelles',
    region: 'Indian Ocean',
    image: '/images/seychelles-card.jpg',
    nights: null,
    dates: null,
    vessel: null,
    guests: null,
    pricePerPerson: null,
    status: 'coming-soon',
    href: null,
    coordinates: [-4.4, 55.6],
  },
]

export const regions: Region[] = ['Caribbean', 'Mediterranean', 'Indian Ocean']

export const journeySlugs = journeysBase.map((j) => j.slug)

export function getJourneys(locale: Locale, dict: Dictionary): Journey[] {
  return journeysBase.map((journey) => ({
    ...journey,
    ...dict.journeys[journey.slug],
    regionLabel: dict.regions[journey.region],
    href: journey.href ? localePath(locale, journey.href) : null,
    bookingHref: journey.bookingHref ? localePath(locale, journey.bookingHref) : null,
  }))
}

export function getFeaturedJourney(journeys: Journey[]) {
  return journeys.find((j) => j.featured) ?? journeys[0]
}
