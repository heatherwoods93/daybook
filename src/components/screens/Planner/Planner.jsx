// src/components/screens/Planner/Planner.jsx
// Weekly planner screen. Shows active unit study + 5-day week grid.

import './Planner.css'
import { ACTIVE_UNIT, WEEK_DAYS } from '../../../data/schedule'
import UnitBanner from './UnitBanner'
import WeekGrid from './WeekGrid'

export default function Planner() {
  return (
    <main className="screen">
      <UnitBanner unit={ACTIVE_UNIT} />
      <WeekGrid days={WEEK_DAYS} />
    </main>
  )
}
