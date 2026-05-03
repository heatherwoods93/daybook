// src/components/screens/Today/ProgressStrip.jsx
// The progress bar strip shown below the greeting banner.

export default function ProgressStrip({ doneCount, totalCount, progressPct }) {
  return (
    <div className="progress-strip">
      <span className="progress-strip__label">Today's progress</span>

      <div className="progress-bar flex-1">
        <div
          className="progress-bar__fill"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <span className="progress-strip__count">
        {doneCount} of {totalCount}
      </span>
    </div>
  )
}
