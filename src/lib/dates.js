const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

// Reads YYYY-MM-DD as a local date. new Date('2027-01-16') would be UTC and can show the day before.
export function parseDate(value) {
  const [y, m, d] = value.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function longDate(value, { weekday = false, year = true } = {}) {
  const d = parseDate(value)
  return `${weekday ? `${DAYS[d.getDay()]} ` : ''}${d.getDate()} ${MONTHS[d.getMonth()]}${year ? ` ${d.getFullYear()}` : ''}`
}

export function shortDate(value) {
  const d = parseDate(value)
  return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`
}

// { days: '16–17', month: 'Jan' }, or { days: '30', month: 'Jan – 1 Feb' } across two months.
export function dateRange(start, end) {
  const a = parseDate(start)
  const b = parseDate(end)
  const month = (d) => MONTHS[d.getMonth()].slice(0, 3)
  if (start === end) return { days: `${a.getDate()}`, month: month(a) }
  if (a.getMonth() === b.getMonth()) return { days: `${a.getDate()}–${b.getDate()}`, month: month(a) }
  return { days: `${a.getDate()}`, month: `${month(a)} – ${b.getDate()} ${month(b)}` }
}

export function longRange(start, end) {
  if (start === end) return longDate(start)
  const a = parseDate(start)
  const b = parseDate(end)
  if (a.getMonth() === b.getMonth()) return `${a.getDate()}–${longDate(end)}`
  return `${longDate(start, { year: false })} – ${longDate(end)}`
}

export function clockTime(value) {
  const [h, m] = value.split(':').map(Number)
  if (h === 12 && m === 0) return '12 noon'
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'am' : 'pm'}`
}

export function isUpcoming(tournament, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return parseDate(tournament.end) >= today
}
