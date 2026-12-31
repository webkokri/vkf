// logo: import an image at the top of this file, or use a path such as '/logos/northern.png'
// for a file placed in the public folder. null shows a labelled space.
export const organizations = [
  { id: 'northern', name: 'Northern Kabaddi Association', shortName: 'Northern', type: 'Regional association', logo: null },
  { id: 'central', name: 'Central Kabaddi Union', shortName: 'Central', type: 'Regional association', logo: null },
  { id: 'coastal', name: 'Coastal Kabaddi Association', shortName: 'Coastal', type: 'Regional association', logo: null },
  { id: 'universities', name: 'Universities Kabaddi Board', shortName: 'Universities', type: 'Education', logo: null },
  { id: 'schools', name: 'Schools Kabaddi Board', shortName: 'Schools', type: 'Education', note: 'Under-17 teams', logo: null },
  { id: 'services', name: 'Services Sports Board', shortName: 'Services', type: 'Services', note: 'Open teams', logo: null },
]

export const organizationById = Object.fromEntries(organizations.map((o) => [o.id, o]))
