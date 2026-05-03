// src/components/screens/Planner/UnitBanner.jsx
import './Planner.css'

export default function UnitBanner({ unit }) {
  return (
    <div className="card card--dark unit-banner">
      <div className="unit-banner__icon">{unit.emoji}</div>
      <div className="unit-banner__info">
        <div className="unit-banner__label">Active Unit Study</div>
        <div className="unit-banner__title">{unit.title}</div>
        <div className="unit-banner__sub">{unit.description}</div>
      </div>
      <div className="unit-banner__days">
        <div className="unit-banner__days-num">{unit.daysRemaining}</div>
        <div className="unit-banner__days-label">days left</div>
      </div>
    </div>
  )
}
