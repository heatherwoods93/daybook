// src/data/projects.js
// Seed project data for the project overview and Today continuity cards.

export const ACTIVE_PROJECTS = [
  {
    id: 'shark-research',
    title: 'Shark Research Project',
    childName: 'Maya',
    phase: 'Week 2 · Ocean Ecosystems',
    accentColor: '#8f9668',
    currentFocus: 'Maya is comparing shark habitats and collecting notes about ocean food webs, adaptations, and conservation.',
    nextStep: 'Watch the reef segment and add three habitat notes.',
    resources: [
      { id: 'drive', label: 'Drive Folder', type: 'drive' },
      { id: 'documentary', label: 'Documentary', type: 'video' },
      { id: 'notes', label: 'Notes Doc', type: 'doc' },
      { id: 'add', label: 'Add', type: 'add' },
    ],
    recentActivity: [
      'Watched shark documentary',
      'Sketched reef food chain',
      'Saved two questions about migration',
    ],
    lastWorkedOn: 'Yesterday',
  },
  {
    id: 'fiction-writing',
    title: 'Fiction Writing Project',
    childName: 'Maya',
    phase: 'Drafting · Character Arcs',
    accentColor: '#a86f83',
    currentFocus: 'The story is moving from worldbuilding into scene planning, with character motivations becoming the main thread.',
    nextStep: 'Choose one scene and write a rough paragraph.',
    resources: [
      { id: 'outline', label: 'Notes Doc', type: 'doc' },
      { id: 'template', label: 'Template', type: 'template' },
      { id: 'folder', label: 'Drive Folder', type: 'drive' },
      { id: 'add', label: 'Add', type: 'add' },
    ],
    recentActivity: [
      'Added two character notes',
      'Talked through conflict ideas',
      'Paused chapter outline draft',
    ],
    lastWorkedOn: '2 days ago',
  },
  {
    id: 'napoleon-unit',
    title: 'Napoleonic Europe',
    childName: 'Maya',
    phase: 'Week 1 · History + Writing',
    accentColor: '#e3a55f',
    currentFocus: 'This unit is connecting timeline work, map context, and a short compare-and-contrast writing piece.',
    nextStep: 'Place three events on the timeline before the video.',
    resources: [
      { id: 'map', label: 'Notes Doc', type: 'doc' },
      { id: 'video', label: 'Documentary', type: 'video' },
      { id: 'template', label: 'Template', type: 'template' },
      { id: 'add', label: 'Add', type: 'add' },
    ],
    recentActivity: [
      'Started timeline notes',
      'Reviewed map of Europe',
      'Saved essay question',
    ],
    lastWorkedOn: 'Today',
  },
]

export const PROJECT_PLAN_WEEKS = [
  {
    id: 'week-1',
    label: 'Week 1',
    dateRange: 'May 5 - May 11',
    focus: 'Foundations',
    status: 'completed',
    goals: [
      'Gather baseline questions about sharks',
      'Collect starting resources and notes',
      'Sketch the first project map',
    ],
    resources: [],
  },
  {
    id: 'week-2',
    label: 'Week 2',
    dateRange: 'May 12 - May 18',
    focus: 'Habitats & Ecosystems',
    status: 'active',
    goals: [
      'Compare coral reef and open ocean habitats',
      'Build a food web for the reef ecosystem',
      'Take notes on shark senses and adaptations',
    ],
    resources: [
      { id: 'shark-research', label: 'Shark Research', source: 'Drive', type: 'drive' },
      { id: 'reef-documentary', label: 'Reef Documentary', source: 'YouTube', type: 'video' },
      { id: 'habitat-notes', label: 'Habitat Notes', source: 'Google Docs', type: 'doc' },
    ],
  },
  {
    id: 'week-3',
    label: 'Week 3',
    dateRange: 'May 19 - May 25',
    focus: 'Adaptations',
    status: 'upcoming',
    goals: [],
    resources: [],
  },
  {
    id: 'week-4',
    label: 'Week 4',
    dateRange: 'May 26 - Jun 1',
    focus: 'Conservation',
    status: 'upcoming',
    goals: [],
    resources: [],
  },
  {
    id: 'week-5',
    label: 'Week 5',
    dateRange: 'Jun 2 - Jun 8',
    focus: 'Wrap Up',
    status: 'upcoming',
    goals: [],
    resources: [],
  },
]
