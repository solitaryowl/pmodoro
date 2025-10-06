import './Timer.css'

function Timer({ timeLeft, progress, label, completedSessions, activeTaskName }) {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const circumference = 2 * Math.PI * 160
  const strokeDashoffset = circumference * (1 - progress)

  const sessionDots = Array.from({ length: 4 }, (_, i) => i < completedSessions % 4)

  return (
    <div className="timer-card">
      {activeTaskName && (
        <div className="active-task-banner">
          <span className="active-task-icon">🎯</span>
          <span className="active-task-text">Working on: <strong>{activeTaskName}</strong></span>
        </div>
      )}
      <svg className="timer-svg" viewBox="0 0 400 400">
        {/* Background circle */}
        <circle
          cx="200"
          cy="200"
          r="160"
          fill="none"
          stroke="#E8EDF2"
          strokeWidth="16"
        />

        {/* Progress circle */}
        <circle
          cx="200"
          cy="200"
          r="160"
          fill="none"
          stroke="url(#timerGradient)"
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-90 200 200)"
          className="progress-circle"
        />

        {/* Gradient definition */}
        <defs>
          <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF6B6B" />
            <stop offset="100%" stopColor="#EE5A6F" />
          </linearGradient>
        </defs>
      </svg>

      <div className="timer-content">
        <div className="timer-display">{formatTime(timeLeft)}</div>
        <div className="timer-label">{label}</div>

        <div className="session-counter">
          {sessionDots.map((filled, i) => (
            <div
              key={i}
              className={`session-dot ${filled ? 'filled' : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Timer
