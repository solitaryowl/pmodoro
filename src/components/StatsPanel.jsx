import { useState, useRef, useEffect } from 'react'
import './StatsPanel.css'
import Calendar from './Calendar'

function StatsPanel({ stats, history }) {
  const [showCalendar, setShowCalendar] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)
  const calendarRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setShowCalendar(false)
        setSelectedDate(null)
      }
    }

    if (showCalendar) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showCalendar])

  // Get current day of week (0 = Sunday, 1 = Monday, etc.)
  const today = new Date().getDay()
  const dayNames = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

  // Generate week data starting from Monday
  const weekData = [1, 2, 3, 4, 5, 6, 0].map((dayIndex) => ({
    day: dayNames[dayIndex],
    count: dayIndex === today ? stats.pomodoros : 0,
    active: false,
    today: dayIndex === today
  }))

  const weeklyGoal = 20
  const weeklyProgress = stats.pomodoros

  return (
    <div className="stats-panel">
      <h2>Today's Stats</h2>

      <div className="stat-item">
        <div className="stat-icon pomodoro">
          {stats.pomodoros}
        </div>
        <span className="stat-label">Pomodoros</span>
      </div>

      <div className="stat-item">
        <div className="stat-icon focus">
          ⏱
        </div>
        <span className="stat-label">{stats.focusTime} min focused</span>
      </div>

      <div className="stat-item">
        <div className="stat-icon tasks">
          ✓
        </div>
        <span className="stat-label">{stats.tasksCompleted} tasks done</span>
      </div>

      <div className="divider"></div>

      <div className="weekly-goal">
        <div className="goal-header">
          <span className="goal-label">Weekly Goal</span>
          <span className="goal-progress">{weeklyProgress}/{weeklyGoal}</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(weeklyProgress / weeklyGoal) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="week-grid">
        {weekData.map((item, i) => (
          <div key={i} className="week-day">
            <div className="day-label">{item.day}</div>
            <div className={`day-count ${item.today ? 'today' : item.active ? 'active' : ''}`}>
              {item.count}
            </div>
          </div>
        ))}
      </div>

      <button className="view-calendar-btn" onClick={() => setShowCalendar(!showCalendar)}>
        {showCalendar ? 'Hide Calendar' : 'View Calendar'}
      </button>

      {showCalendar && (
        <div ref={calendarRef}>
          <Calendar history={history} onDateSelect={setSelectedDate} />
          {selectedDate && history[selectedDate] && (
            <div className="date-details">
              <h4>{selectedDate}</h4>
              <p>{history[selectedDate].pomodoros} pomodoros completed</p>
              <div className="session-list">
                {history[selectedDate].sessions.map((session, i) => (
                  <div key={i} className="session-item">
                    <span>{new Date(session.timestamp).toLocaleTimeString()}</span>
                    <span>{session.duration} min</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default StatsPanel
