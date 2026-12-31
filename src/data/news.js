import { photos } from './photos'

// Newest first. The first story is the lead. body is a list of paragraphs.
// notice: true also lists the story under "Notices to members" on homepage 2.
export const news = [
  {
    slug: 'winter-kabaddi-cup-semi-finals',
    date: '2026-12-21',
    topic: 'Tournaments',
    title: 'Winter Kabaddi Cup reaches the semi-finals',
    summary: 'Four clubs are left after a weekend of close second halves. Here is how each of them got through.',
    photo: photos.hold,
    body: [
      'Doaba Riders, Malwa Stoppers, Majha United and Ravi Kings are the last four clubs in the Winter Kabaddi Cup after two days of quarter-finals.',
      'The closest match came on Saturday, when Majha United beat Harbour Lions 45–44. Ravi Kings had an easier afternoon and finished 36–29 ahead of Prairie KC.',
      'On Sunday, Doaba Riders beat Lakeside KC 42–37, and Malwa Stoppers completed the line-up with a 39–33 win over Northside KC.',
      'Doaba Riders meet Malwa Stoppers in the first semi-final. Majha United and Ravi Kings play the second.',
    ],
  },
  { slug: 'renewal-window-2027', date: '2026-12-18', topic: 'Federation', title: 'Renewal window for the 2027 season', summary: 'What organizations and clubs need to send to stay affiliated.', notice: true },
  { slug: 'vaisakhi-cup-entries-open', date: '2026-12-18', topic: 'Tournaments', title: 'Entries open for the Vaisakhi Kabaddi Cup', summary: 'Sixteen places are available for the April event.', notice: true },
  { slug: 'referee-course', date: '2026-12-15', topic: 'Officials', title: 'Referee course: dates and how to apply', summary: 'Two days of classroom work and one day on the ground.', notice: true },
  { slug: 'under-21-trials-move', date: '2026-12-11', topic: 'Teams', title: 'Under-21 trials move to the main arena', summary: 'More players signed up than the first venue could hold.' },
  { slug: 'new-player-card', date: '2026-12-07', topic: 'Federation', title: 'What the new player card covers', summary: 'One card for registration, match records and entry on the day.', notice: true },
  { slug: 'harbour-lions-win-league', date: '2026-12-06', topic: 'Tournaments', title: 'Harbour Lions win the Autumn Indoor League', summary: 'A three-point win on the last day settled the table.' },
  { slug: 'how-to-host-a-tournament', date: '2026-11-30', topic: 'Federation', title: 'How to apply to host a tournament', summary: 'What a ground needs before it can be sanctioned.' },
]

export const newsTopics = ['All', 'Tournaments', 'Teams', 'Officials', 'Federation']
