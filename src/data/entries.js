// src/data/entries.js
// Journal and portfolio seed entries.
// Tag variant must match a .tag--* class in components.css

export const JOURNAL_ENTRIES = [
  {
    id: 'je1',
    date: 'Thursday, April 30',
    title: 'Trebuchet Build',
    childIds: ['maya', 'eli'],
    body: 'Maya and Eli spent 2 hours building a working trebuchet from a YouTube tutorial. Lots of trial and error, measuring, adjusting the counterweight. It finally launched a tennis ball about 20 feet.',
    tags: [
      { label: '⚙️ Physics',          variant: 'coral'   },
      { label: '📐 Measurement',       variant: 'vanilla' },
      { label: '🏰 Medieval History',  variant: 'wine'    },
      { label: '🔧 Engineering',       variant: 'sage'    },
    ],
  },
  {
    id: 'je2',
    date: 'Tuesday, April 28',
    title: 'Egyptian Pyramids in Minecraft',
    childIds: ['nora'],
    body: 'Nora discovered Minecraft Education Edition and spent the afternoon building a replica of an Egyptian pyramid, getting very into the geometry of it.',
    tags: [
      { label: '📐 Geometry',      variant: 'vanilla' },
      { label: '🏛️ Ancient History',variant: 'wine'    },
      { label: '🎨 Architecture',   variant: 'apricot' },
    ],
  },
]

export const PORTFOLIO_ENTRIES = [
  {
    id: 'pe1',
    date: 'April 30',
    title: 'Trebuchet Project',
    childIds: ['maya'],
    body: 'Designed and built a functional trebuchet applying principles of mechanical advantage, potential energy, and projectile motion through iterative design process.',
    tags: [
      { label: 'Physics',     variant: 'coral' },
      { label: 'Engineering', variant: 'sage'  },
    ],
  },
  {
    id: 'pe2',
    date: 'April 22',
    title: 'Essay: Justice in Monte Cristo',
    childIds: ['maya'],
    body: '800-word analytical essay examining themes of justice, revenge, and redemption in Dumas\' work with connections to contemporary legal philosophy.',
    tags: [
      { label: 'Literary Analysis', variant: 'wine'    },
      { label: 'Philosophy',        variant: 'apricot' },
    ],
  },
]
