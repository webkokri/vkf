// Works out a league table: points, then score difference, then points scored, then name.
export function standings(results, { win, draw }) {
  const table = new Map()
  const row = (club) => {
    if (!table.has(club)) table.set(club, { club, played: 0, won: 0, drawn: 0, lost: 0, scored: 0, diff: 0, points: 0 })
    return table.get(club)
  }
  for (const { home, away, score } of results) {
    for (const [club, own, other] of [[home, score[0], score[1]], [away, score[1], score[0]]]) {
      const r = row(club)
      r.played += 1
      r.scored += own
      r.diff += own - other
      if (own > other) { r.won += 1; r.points += win }
      else if (own === other) { r.drawn += 1; r.points += draw }
      else r.lost += 1
    }
  }
  return [...table.values()].sort(
    (a, b) => b.points - a.points || b.diff - a.diff || b.scored - a.scored || a.club.localeCompare(b.club),
  )
}
