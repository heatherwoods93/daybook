// Widget

export default function LearningAreasWidget({ subjects }) {
  const visibleSubjects = subjects.slice(0, 5)

  return (
    <section className="today-widget" aria-labelledby="learning-areas-heading">
      
      {/*ANCHOR - learning areas */}

      <div className="today-widget__header">
        <h2 id="learning-areas-heading">Learning Areas This Week</h2>
      </div>

      {/*ANCHOR - subjects */}

      <div className="learning-area-list">
        {visibleSubjects.map(subject => (
          <div key={subject.id} className="learning-area-item">
            <span
              className="learning-area-item__dot"
              style={{ background: `var(${subject.colorVar})` }}
              aria-hidden="true"
            />
            <div>
              <strong>{subject.name}</strong>
              <span>{subject.currentLesson ?? subject.curriculum}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
