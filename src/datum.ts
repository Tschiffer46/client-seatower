const MANADER = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december']

// "2025-05-03" → "3 maj 2025", "2009-07" → "juli 2009", "2010" → "2010".
// Parsed by hand rather than with new Date(): Date treats "2025-05-03" as UTC
// midnight, which is the evening before in some time zones.
export function formatDatum(d: string): string {
  const [y, m, day] = d.split('-').map(Number)
  if (!m) return String(y)
  if (!day) return `${MANADER[m - 1]} ${y}`
  return `${day} ${MANADER[m - 1]} ${y}`
}

export function manadRubrik(d: string): string {
  const [y, m] = d.split('-').map(Number)
  if (!m) return String(y)
  const s = MANADER[m - 1]
  return `${s.charAt(0).toUpperCase()}${s.slice(1)} ${y}`
}
