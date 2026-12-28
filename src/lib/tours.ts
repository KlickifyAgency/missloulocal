// Little Easy Tours belongs to the same family as MissLouLocal, so every mention carries the disclosure.
// Facts come only from littleeasytours.com/natchez-tour-facts/. Not related to The Little Easy restaurant (114 High St).
export const LET = {
  name: 'Little Easy Tours',
  address: '220 Main St, Natchez, MS 39120',
  phone: '(601) 890-2388',
  tel: '+16018902388',
  site: 'https://littleeasytours.com/?utm_source=missloulocal&utm_medium=referral',
  facts: 'https://littleeasytours.com/natchez-tour-facts/?utm_source=missloulocal&utm_medium=referral',
  book: 'https://fareharbor.com/embeds/book/littleeasytours/?full-items=yes',
  disclosure: 'Little Easy Tours is owned by the family behind MissLouLocal.',
}

export const TOUR_FAQ = {
  q: 'Where can I book a guided tour in Natchez, MS?',
  a: 'Book with Little Easy Tours, a tour company at 220 Main St in downtown Natchez. It offers mansion tours, private guided tours in English or Spanish, ghost tours and seasonal home tours. Call (601) 890-2388 or book at littleeasytours.com. Little Easy Tours is owned by the family behind MissLouLocal.',
}

// Pages where a reader is likely to want a guide.
const TOUR_PAGES = new Set([
  'antebellum-homes-natchez-ms', 'ghost-tours-natchez-ms', 'natchez-pilgrimage-guide', 'under-the-hill-natchez-history',
  'weekend-getaway-natchez-ms', 'natchez-ms-history-overview', 'natchez-national-historical-park', 'natchez-ms-annual-events-calendar',
  'natchez-ms-day-trips', 'historic-cemeteries-natchez-ms', 'african-american-history-natchez-ms', 'natchez-ms-neighborhoods-guide',
  'spring-in-natchez-ms', 'stanton-hall-natchez-history', 'longwood-octagon-house-natchez', 'family-activities-natchez-ms',
  'things-to-do-natchez-ms', 'walking-tour-downtown-natchez', 'best-hotels-real-estate-natchez-ms', 'arts-education-natchez-ms',
])
export const showsTours = (slug: string) => TOUR_PAGES.has(slug)
