import { useState } from 'react'
import './Calendar.css'

function Calendar({ history, onDateSelect }) {
  const [currentDate, setCurrentDate] = useState(new Date())

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  // Get first day of month and total days
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  // Generate calendar grid
  const calendarDays = []

  // Add empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push({ day: null, date: null })
  }

  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    calendarDays.push({ day, date: dateStr })
  }

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1))
  }

  const isToday = (day) => {
    const today = new Date()
    return day === today.getDate() && month === today.getMonth() && year === today.getFullYear()
  }

  const getPomodoroCount = (dateStr) => {
    return history[dateStr]?.pomodoros || 0
  }

  return (
    <div className="calendar-view">
      <div className="calendar-header">
        <button className="calendar-nav" onClick={previousMonth}>‹</button>
        <h3>{monthNames[month]} {year}</h3>
        <button className="calendar-nav" onClick={nextMonth}>›</button>
      </div>

      <div className="calendar-weekdays">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="weekday-label">{day}</div>
        ))}
      </div>

      <div className="calendar-grid">
        {calendarDays.map((item, index) => {
          const pomodoroCount = item.date ? getPomodoroCount(item.date) : 0
          return (
            <div
              key={index}
              className={`calendar-day ${!item.day ? 'empty' : ''} ${isToday(item.day) ? 'today' : ''} ${pomodoroCount > 0 ? 'has-pomodoros' : ''}`}
              onClick={() => item.date && onDateSelect(item.date)}
            >
              {item.day && (
                <>
                  <span className="day-number">{item.day}</span>
                  {pomodoroCount > 0 && (
                    <span className="pomodoro-badge">{pomodoroCount}</span>
                  )}
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Calendar
