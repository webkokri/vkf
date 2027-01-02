export const site = {
  name: 'BC United Kabaddi Federation',
  logo: '/logo.png',
  namePunjabi: 'ਬੀ.ਸੀ. ਯੂਨਾਈਟਿਡ ਕਬੱਡੀ ਫੈਡਰੇਸ਼ਨ',

  // Which design opens at "/": 'home1' (matches first) or 'home2' (members first).
  // Both can always be previewed at /home-1 and /home-2.
  homepage: 'home1',

  address: '[YOUR ADDRESS]',
  phone: '[YOUR PHONE]',
  email: '[YOUR EMAIL]',
  officeHours: '[YOUR HOURS]',
  fees: '[YOUR FEES]',

  president: {
    name: '[Full name]',
    photo: null,
    message:
      '[PRESIDENT’S MESSAGE: two or three short paragraphs on why the federation exists, what it achieved this year and what comes next.]',
  },

  photoCredits: 'Tamhasip Khan (Pexels), Rajesh Rajput and Arto Suraj (Unsplash)',
}

export const mainNav = [
  { to: '/about', label: 'About' },
  { to: '/tournaments', label: 'Tournaments' },
  { to: '/results', label: 'Results' },
  { to: '/players', label: 'Players' },
  { to: '/clubs', label: 'Clubs' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/news', label: 'News' },
  { to: '/contact', label: 'Contact' },
]

export const directoryNav = [
  { to: '/organizations', label: 'Organizations' },
  { to: '/clubs', label: 'Clubs' },
  { to: '/teams', label: 'Teams' },
  { to: '/organizers', label: 'Organizers' },
  { to: '/referees', label: 'Referees' },
  { to: '/coaches', label: 'Coaches' },
  { to: '/commentators', label: 'Commentators' },
  { to: '/partners', label: 'Partners' },
]

export const footerNav = [
  {
    title: 'Compete',
    links: [
      { to: '/live', label: 'Live' },
      { to: '/tournaments', label: 'Tournaments' },
      { to: '/results', label: 'Results' },
      { to: '/players', label: 'Players' },
      { to: '/register', label: 'Register' },
    ],
  },
  { title: 'People', links: directoryNav },
  {
    title: 'Federation',
    links: [
      { to: '/about', label: 'About' },
      { to: '/gallery', label: 'Gallery' },
      { to: '/news', label: 'News' },
      { to: '/contact', label: 'Contact' },
    ],
  },
]
