// src/data/schedule.js
// Today's schedule blocks — will eventually come from the planner.

export const TODAYS_SCHEDULE = [
  { id: 's1', time: '9:00',  name: 'Algebra I',        duration: '45 min', color: '#a8aa84' },
  { id: 's2', time: '9:50',  name: 'Literature',        duration: '40 min', color: '#f1a782' },
  { id: 's3', time: '10:40', name: 'Break',             duration: '15 min', color: '#e2ddd8' },
  { id: 's4', time: '11:00', name: 'Biology',           duration: '50 min', color: '#e26d5c' },
  { id: 's5', time: '1:00',  name: 'Writing + History', duration: '60 min', color: '#9a70c0' },
]

// src/data/planner.js
// Week structure for the planner screen.

export const ACTIVE_UNIT = {
  title: 'Napoleonic Europe',
  emoji: '🏛️',
  description: 'Replacing History & Writing · Weeks 31–34',
  daysRemaining: 8,
}

export const WEEK_DAYS = [
  {
    id: 'mon', name: 'Mon', date: 'Apr 28', rotationType: 'A',
    blocks: [
      { id: 'b1', label: 'Algebra I',    type: 'math'  },
      { id: 'b2', label: 'Literature',   type: 'lit'   },
      { id: 'b3', label: 'Biology',      type: 'sci'   },
      { id: 'b4', label: 'Napoleon unit',type: 'hist'  },
    ],
  },
  {
    id: 'tue', name: 'Tue', date: 'Apr 29', rotationType: 'B',
    blocks: [
      { id: 'b5', label: 'Algebra I',     type: 'math'  },
      { id: 'b6', label: 'Biology',       type: 'sci'   },
      { id: 'b7', label: 'Napoleon essay',type: 'write' },
      { id: 'b8', label: 'Art',           type: 'art'   },
    ],
  },
  {
    id: 'wed', name: 'Wed', date: 'Apr 30', rotationType: 'A', isToday: true,
    blocks: [
      { id: 'b9',  label: 'Algebra I',    type: 'math' },
      { id: 'b10', label: 'Literature',   type: 'lit'  },
      { id: 'b11', label: 'Biology',      type: 'sci'  },
      { id: 'b12', label: 'Napoleon unit',type: 'hist' },
    ],
  },
  {
    id: 'thu', name: 'Thu', date: 'May 1', rotationType: 'B',
    blocks: [
      { id: 'b13', label: 'Algebra I',  type: 'math'  },
      { id: 'b14', label: 'Biology',    type: 'sci'   },
      { id: 'b15', label: 'Essay draft',type: 'write' },
    ],
  },
  {
    id: 'fri', name: 'Fri', date: 'May 2', rotationType: 'A',
    blocks: [
      { id: 'b16', label: 'Literature', type: 'lit' },
      { id: 'b17', label: 'Biology',    type: 'sci' },
      { id: 'b18', label: 'Art',        type: 'art' },
    ],
  },
]
