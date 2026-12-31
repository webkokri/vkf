export const duties = [
  { title: 'Govern', text: 'We set the rules, hear disputes and keep every tournament to the same standard.', to: '/organizers', label: 'Meet the committee' },
  { title: 'Affiliate', text: 'We bring associations, boards and clubs together on one official register.', to: '/organizations', label: 'See member organizations' },
  { title: 'Develop', text: 'We train referees, scorers and coaches, and open paths for young players.', to: '/referees', label: 'See our officials' },
  { title: 'Compete', text: 'We sanction tournaments, publish the calendar and confirm the results.', to: '/tournaments', label: 'See the calendar' },
]

export const history = [
  { year: '[YEAR]', title: 'Founded', text: 'Where and by whom the federation was formed.' },
  { year: '[YEAR]', title: 'First tournament', text: 'The first event played under the federation.' },
  { year: '[YEAR]', title: 'First affiliated organization', text: 'Who joined first, and how many followed.' },
  { year: '[YEAR]', title: 'Today', text: 'The size of the federation now.' },
]

export const values = [
  { title: 'Fair play', text: 'Respect the referee, the opponent and the result.' },
  { title: 'Player safety', text: 'Safe grounds, medical cover and proper weight checks.' },
  { title: 'Clean sport', text: 'No doping, and no exceptions.' },
  { title: 'Open to all', text: 'Girls, boys, women and men, from village to city.' },
]

// file: a path such as '/documents/constitution.pdf' for a file in the public folder.
// Without a file, the page links to the contact form instead.
export const documents = [
  { title: 'Constitution', file: null },
  { title: 'Affiliation handbook', file: null },
  { title: 'Code of conduct', file: null },
  { title: 'Annual report', file: null },
]

export const services = [
  { title: 'Affiliate or renew', text: 'Join as an organization or club, or renew for the new season.', to: '/register?type=organization', label: 'Start' },
  { title: 'Register players', text: 'Add players to your club and request their player cards.', to: '/register?type=player', label: 'Register players' },
  { title: 'Transfer a player', text: 'Move a player between clubs with both sides’ approval.', to: '/contact', label: 'Request a transfer' },
  { title: 'Sanction a tournament', text: 'Get your event approved and placed on the calendar.', to: '/contact', label: 'Apply' },
  { title: 'Request officials', text: 'Book referees and scorers for a sanctioned match.', to: '/referees', label: 'See referees' },
  { title: 'Learn about the federation', text: 'Our role, our documents and how a match works.', to: '/about', label: 'Read about us' },
]
