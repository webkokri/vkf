const person = (role, name = '[Full name]', photo = null) => ({ role, name, photo })

// Each key is a page: /organizers, /referees, /coaches and /commentators.
export const people = {
  organizers: {
    title: 'Organizers',
    intro: 'The people who run the federation and its tournaments.',
    groups: [
      { title: 'Executive committee', members: [person('President'), person('Vice president'), person('General secretary'), person('Treasurer')] },
      { title: 'Tournament committee', members: [person('Tournament director'), person('Venue manager'), person('Volunteer lead'), person('Media manager')] },
    ],
    cta: { title: 'Work with us', text: 'Tournaments need volunteers on the ground and behind the desk.', to: '/contact', label: 'Get in touch' },
  },
  referees: {
    title: 'Referees',
    intro: 'Qualified officials who control every sanctioned match.',
    groups: [
      { title: 'Referees', members: [person('Head referee'), person('Senior referee'), person('Referee'), person('Referee')] },
      { title: 'Table officials', members: [person('Chief scorer'), person('Assistant scorer'), person('Timekeeper'), person('Line umpire')] },
    ],
    cta: { title: 'Become a referee', text: 'Take the course, pass the test and get assigned to matches.', to: '/register?type=official', label: 'Apply as an official' },
  },
  coaches: {
    title: 'Coaches',
    intro: 'The staff who prepare the federation squads.',
    groups: [
      { title: 'Senior squads', members: [person('Head coach, men'), person('Head coach, women'), person('Raiding coach'), person('Defence coach')] },
      { title: 'Youth squads', members: [person('Under-21 coach'), person('Under-17 coach'), person('Strength coach'), person('Physiotherapist')] },
    ],
    cta: { title: 'Coaching enquiries', text: 'Ask about clinics for your club or school.', to: '/contact', label: 'Contact the coaches' },
  },
  commentators: {
    title: 'Commentators',
    intro: 'The voices that carry each raid to the crowd and the stream.',
    groups: [
      { title: 'Commentary team', members: [person('Punjabi, lead'), person('Punjabi'), person('English, lead'), person('English'), person('Hindi'), person('Ground announcer'), person('Match host'), person('Statistician')] },
    ],
    cta: { title: 'Hear them live', text: 'Matches stream with Punjabi and English commentary.', to: '/live', label: 'Watch live' },
  },
}

export const teams = [
  { name: 'Senior men', detail: 'Federation squad', captain: '[Full name]', photo: null },
  { name: 'Senior women', detail: 'Federation squad', captain: '[Full name]', photo: null },
  { name: 'Under-21 men', detail: 'Development squad', captain: '[Full name]', photo: null },
  { name: 'Under-21 women', detail: 'Development squad', captain: '[Full name]', photo: null },
  { name: 'Under-17 boys', detail: 'Youth squad', captain: '[Full name]', photo: null },
  { name: 'Under-17 girls', detail: 'Youth squad', captain: '[Full name]', photo: null },
]

const partner = (label) => ({ label, name: '', logo: null, url: null })

export const partnerTiers = [
  { title: 'Title sponsor', size: 'large', partners: [partner('Title sponsor logo')] },
  { title: 'Official sponsors', partners: [partner('Sponsor logo'), partner('Sponsor logo'), partner('Sponsor logo'), partner('Sponsor logo')] },
  { title: 'Media and broadcast partners', partners: [partner('Media partner logo'), partner('Broadcast partner logo'), partner('Radio partner logo'), partner('Community partner logo')] },
]
