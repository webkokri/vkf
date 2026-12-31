// Dates are YYYY-MM-DD and startTime is 24-hour local time.
// schedule and clubs are optional; the page says so when they are missing.
export const tournaments = [
  {
    slug: 'lohri-kabaddi-cup',
    name: 'Lohri Kabaddi Cup',
    start: '2027-01-16',
    end: '2027-01-17',
    startTime: '11:00',
    ground: 'Open ground',
    venue: '[VENUE NAME]',
    entries: '8 clubs',
    summary: 'Eight clubs, two days and one open ground.',
    clubs: ['doaba-riders', 'malwa-stoppers', 'majha-united', 'ravi-kings', 'lakeside-kc', 'harbour-lions', 'northside-kc', 'prairie-kc'],
    schedule: [
      {
        date: '2027-01-16',
        items: [
          ['10:00', 'Weigh-in and team check'],
          ['11:00', 'Quarter-finals 1 and 2'],
          ['14:00', 'Quarter-finals 3 and 4'],
          ['16:30', 'Exhibition match, under-21'],
        ],
      },
      {
        date: '2027-01-17',
        items: [
          ['11:00', 'Semi-final 1'],
          ['12:30', 'Semi-final 2'],
          ['15:00', 'Third place match'],
          ['16:30', 'Final and prize giving'],
        ],
      },
    ],
  },
  { slug: 'indoor-club-championship', name: 'Indoor Club Championship', start: '2027-01-30', end: '2027-01-31', startTime: '10:00', ground: 'Indoor arena', venue: '[VENUE NAME]', entries: '12 clubs', summary: 'Twelve clubs play for the indoor title.' },
  { slug: 'under-21-trials', name: 'Under-21 Trials', start: '2027-02-13', end: '2027-02-14', startTime: '09:00', ground: 'Indoor arena', venue: '[VENUE NAME]', entries: 'Open entry', summary: 'Two days of trials for the under-21 squads.' },
  { slug: 'university-open', name: 'University Open', start: '2027-02-20', end: '2027-02-21', startTime: '10:00', ground: 'Indoor arena', venue: '[VENUE NAME]', entries: '10 teams', summary: 'Ten university teams meet over one weekend.' },
  { slug: 'womens-kabaddi-cup', name: 'Women’s Kabaddi Cup', start: '2027-03-13', end: '2027-03-14', startTime: '11:00', ground: 'Open ground', venue: '[VENUE NAME]', entries: '6 clubs', summary: 'Six clubs compete for the women’s cup.' },
  { slug: 'vaisakhi-kabaddi-cup', name: 'Vaisakhi Kabaddi Cup', start: '2027-04-10', end: '2027-04-11', startTime: '11:00', ground: 'Open ground', venue: '[VENUE NAME]', entries: '16 clubs', summary: 'The biggest open-ground event of the spring.' },
  { slug: 'national-club-final', name: 'National Club Final', start: '2027-05-08', end: '2027-05-09', startTime: '10:00', ground: 'Indoor arena', venue: '[VENUE NAME]', entries: '8 clubs', summary: 'The season’s best eight clubs play for the title.' },
  { slug: 'veterans-kabaddi-meet', name: 'Veterans’ Kabaddi Meet', start: '2027-05-22', end: '2027-05-23', startTime: '12:00', ground: 'Open ground', venue: '[VENUE NAME]', entries: '6 clubs', summary: 'A weekend for players who never quite retired.' },
]
