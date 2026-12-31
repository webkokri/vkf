// status: 'Affiliated' or 'Renewal due'. logo works as in organizations.js.
export const clubs = [
  { id: 'doaba-riders', name: 'Doaba Riders', organization: 'northern', status: 'Affiliated', logo: null },
  { id: 'malwa-stoppers', name: 'Malwa Stoppers', organization: 'central', status: 'Affiliated', logo: null },
  { id: 'majha-united', name: 'Majha United', organization: 'northern', status: 'Affiliated', logo: null },
  { id: 'ravi-kings', name: 'Ravi Kings', organization: 'central', status: 'Affiliated', logo: null },
  { id: 'lakeside-kc', name: 'Lakeside KC', organization: 'coastal', status: 'Affiliated', logo: null },
  { id: 'harbour-lions', name: 'Harbour Lions', organization: 'coastal', status: 'Affiliated', logo: null },
  { id: 'northside-kc', name: 'Northside KC', organization: 'northern', status: 'Renewal due', logo: null },
  { id: 'prairie-kc', name: 'Prairie KC', organization: 'central', status: 'Affiliated', logo: null },
  { id: 'campus-raiders', name: 'Campus Raiders', organization: 'universities', status: 'Affiliated', logo: null },
  { id: 'metro-kabaddi', name: 'Metro Kabaddi', organization: 'coastal', status: 'Affiliated', logo: null },
  { id: 'valley-warriors', name: 'Valley Warriors', organization: 'northern', status: 'Affiliated', logo: null },
  { id: 'capital-kc', name: 'Capital KC', organization: 'central', status: 'Renewal due', logo: null },
]

export const clubById = Object.fromEntries(clubs.map((c) => [c.id, c]))
