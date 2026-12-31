const CUP = 'Winter Kabaddi Cup'
const LEAGUE = 'Autumn Indoor League'

// Newest first. home and away are club ids from clubs.js.
export const results = [
  { competition: CUP, round: 'Quarter-final', date: '2026-12-20', home: 'doaba-riders', away: 'lakeside-kc', score: [42, 37] },
  { competition: CUP, round: 'Quarter-final', date: '2026-12-20', home: 'malwa-stoppers', away: 'northside-kc', score: [39, 33] },
  { competition: CUP, round: 'Quarter-final', date: '2026-12-19', home: 'majha-united', away: 'harbour-lions', score: [45, 44] },
  { competition: CUP, round: 'Quarter-final', date: '2026-12-19', home: 'ravi-kings', away: 'prairie-kc', score: [36, 29] },
  { competition: LEAGUE, round: 'Round 3', date: '2026-12-06', home: 'harbour-lions', away: 'lakeside-kc', score: [37, 34] },
  { competition: LEAGUE, round: 'Round 3', date: '2026-12-06', home: 'northside-kc', away: 'prairie-kc', score: [41, 35] },
  { competition: LEAGUE, round: 'Round 2', date: '2026-12-05', home: 'lakeside-kc', away: 'northside-kc', score: [40, 36] },
  { competition: LEAGUE, round: 'Round 2', date: '2026-12-05', home: 'harbour-lions', away: 'prairie-kc', score: [29, 29] },
  { competition: LEAGUE, round: 'Round 1', date: '2026-11-28', home: 'lakeside-kc', away: 'prairie-kc', score: [38, 31] },
  { competition: LEAGUE, round: 'Round 1', date: '2026-11-28', home: 'harbour-lions', away: 'northside-kc', score: [35, 33] },
]

// The league table on the Results page is worked out from the scores above.
export const league = { name: LEAGUE, win: 2, draw: 1 }

// Set to null when nothing is being played: the live bar and buttons disappear.
// embedUrl: a player address such as https://www.youtube.com/embed/VIDEO_ID
export const liveMatch = {
  competition: CUP,
  round: 'Semi-final',
  clock: 'Second half, 12:40 left',
  home: 'doaba-riders',
  away: 'malwa-stoppers',
  score: [31, 28],
  embedUrl: null,
  commentary: 'Commentary in Punjabi and English.',
  next: { home: 'majha-united', away: 'ravi-kings', label: 'Winter Kabaddi Cup, second semi-final' },
  raids: [
    { clock: '12:40', club: 'doaba-riders', text: 'Harman S. touches and gets home', score: [31, 28] },
    { clock: '13:15', club: 'malwa-stoppers', text: 'Lovepreet G. holds the raider for 30 seconds', score: [30, 28] },
    { clock: '13:50', club: 'doaba-riders', text: 'Bikram T. makes the stop', score: [30, 27] },
    { clock: '14:30', club: 'malwa-stoppers', text: 'Karan D. touches and gets home', score: [29, 27] },
  ],
}

// Knockout chart on homepage 1. Quarter-finals come from the results above, in this order.
// Semi-final status: 'live', 'next' or 'done'.
export const bracket = {
  name: CUP,
  intro: 'Winter Kabaddi Cup: eight clubs started, four are left.',
  quarterFinals: results.filter((r) => r.competition === CUP && r.round === 'Quarter-final'),
  quarterFinalDates: '19 and 20 December',
  semiFinals: [
    { home: 'doaba-riders', away: 'malwa-stoppers', score: [31, 28], status: 'live' },
    { home: 'majha-united', away: 'ravi-kings', score: null, status: 'next' },
  ],
  finalists: ['Winner of semi-final 1', 'Winner of semi-final 2'],
}
