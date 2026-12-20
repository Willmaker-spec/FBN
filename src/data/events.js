export const featuredEvent = {
  title: 'One-day crusade for footballers',
  theme: 'Destroying witchcraft programming in the minds of footballers',
  date: '10 December 2026',
  time: '4:00 pm – 8:00 pm',
  venue: 'Uzi Primary School, Owerri',
  phoneNumbers: ['+234 703 304 9333', '+234 803 259 3581'],
}

export function isFeaturedEventPast(referenceDate = new Date()) {
  const eventDate = new Date('2026-12-10T20:00:00')
  return eventDate.getTime() < referenceDate.getTime()
}
