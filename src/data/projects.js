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
    title: 'Foundations',
    dateRange: 'May 5 - May 11',
    status: 'complete',
    goals: [
      {
        id: 'baseline-questions',
        text: 'Gather baseline questions about sharks',
        completed: true,
        resourceIds: [],
      },
      {
        id: 'starting-resources',
        text: 'Collect starting resources and notes',
        completed: true,
        resourceIds: ['shark-research'],
      },
      {
        id: 'project-map',
        text: 'Sketch the first project map',
        completed: true,
        resourceIds: [],
      },
    ],
    resources: [
      { id: 'shark-research', type: 'folder', title: 'Shark Research', sourceLabel: 'Drive' },
    ],
  },
  {
    id: 'week-2',
    title: 'Habitats & Ecosystems',
    dateRange: 'May 12 - May 18',
    status: 'active',
    goals: [
      {
        id: 'watch-reef-documentary',
        text: 'Watch reef documentary',
        completed: false,
        resourceIds: ['reef-documentary'],
      },
      {
        id: 'compare-habitats',
        text: 'Compare coral reef and open ocean habitats',
        completed: false,
        resourceIds: [],
      },
      {
        id: 'reef-food-web',
        text: 'Build a food web for the reef ecosystem',
        completed: false,
        resourceIds: [],
      },
      {
        id: 'habitat-notes',
        text: 'Take notes on shark senses and adaptations',
        completed: false,
        resourceIds: ['habitat-notes'],
      },
    ],
    resources: [
      { id: 'reef-documentary', type: 'video', title: 'Reef Documentary', sourceLabel: 'YouTube' },
      { id: 'shark-research', type: 'folder', title: 'Shark Research', sourceLabel: 'Drive' },
      { id: 'habitat-notes', type: 'document', title: 'Habitat Notes', sourceLabel: 'Google Docs' },
    ],
  },
  {
    id: 'week-3',
    title: 'Adaptations',
    dateRange: 'May 19 - May 25',
    status: 'future',
    goals: [],
    resources: [],
  },
  {
    id: 'week-4',
    title: 'Conservation',
    dateRange: 'May 26 - Jun 1',
    status: 'future',
    goals: [],
    resources: [],
  },
  {
    id: 'week-5',
    title: 'Wrap Up',
    dateRange: 'Jun 2 - Jun 8',
    status: 'future',
    goals: [],
    resources: [],
  },
]
