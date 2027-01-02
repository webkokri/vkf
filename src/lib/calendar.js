import { parseDate } from './dates'

const compact = (value) => value.replaceAll('-', '')
const escapeText = (value) => value.replace(/[\\;,]/g, (c) => `\\${c}`)

export function calendarFile(tournament) {
  // DTEND is exclusive for all-day events, so it is the day after the last day.
  const after = parseDate(tournament.end)
  after.setDate(after.getDate() + 1)
  const end = [after.getFullYear(), after.getMonth() + 1, after.getDate()].map((n) => String(n).padStart(2, '0')).join('')
  const stamp = `${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//BC United Kabaddi Federation//Fixtures//EN',
    'BEGIN:VEVENT',
    `UID:${tournament.slug}-${compact(tournament.start)}@kabaddi-federation`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${compact(tournament.start)}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${escapeText(tournament.name)}`,
    `LOCATION:${escapeText(tournament.venue)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n')
}

export function downloadCalendarFile(tournament) {
  const url = URL.createObjectURL(new Blob([calendarFile(tournament)], { type: 'text/calendar' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `${tournament.slug}.ics`
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
