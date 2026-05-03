// src/components/screens/Planner/WeekGrid.jsx
export default function WeekGrid({ days }) {
  return (
    <>
      <div className="week-nav">
        <button className="button button--ghost button--icon">←</button>
        <span className="week-nav__title">Week of April 28</span>
        <span className="badge badge--outline">A/B Rotating</span>
        <button className="button button--ghost button--icon">→</button>
      </div>

      <div className="week-grid">
        {days.map(day => (
          <DayColumn key={day.id} day={day} />
        ))}
      </div>
    </>
  )
}

// src/components/screens/Planner/DayColumn.jsx
function DayColumn({ day }) {
  return (
    <div className={`day-column ${day.isToday ? 'day-column--today' : ''}`}>
      <div className="day-column__head">
        <div className="day-column__name">
          {day.name}{day.isToday ? ' · today' : ''}
        </div>
        <div className="day-column__date">
          {day.date} · {day.rotationType}
        </div>
      </div>

      <div className="day-column__body">
        {day.blocks.map(block => (
          <LessonBlock key={block.id} block={block} />
        ))}
      </div>

      <button className="add-block-btn">+ add</button>
    </div>
  )
}

// src/components/screens/Planner/LessonBlock.jsx
function LessonBlock({ block }) {
  return (
    <div className={`lesson-block lesson-block--${block.type}`}>
      {block.label}
    </div>
  )
}
