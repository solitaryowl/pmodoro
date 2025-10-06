import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import Timer from '../components/Timer'
import ModeSelector from '../components/ModeSelector'
import Controls from '../components/Controls'
import StatsPanel from '../components/StatsPanel'
import TasksPanel from '../components/TasksPanel'
import Onboarding from '../components/Onboarding'
import Settings from '../components/Settings'
import { useLocalStorage } from '../hooks/useLocalStorage'
import '../App.css'
import './Dashboard.css'

const DEFAULT_SETTINGS = {
  pomodoroDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  notifications: true,
  soundEnabled: true,
  volume: 50,
  theme: 'light',
  accentColor: '#4ECDC4',
  weeklyGoal: 20
}

const getModes = (settings) => ({
  POMODORO: { name: 'Pomodoro', duration: settings.pomodoroDuration * 60, label: 'Focus Time' },
  SHORT_BREAK: { name: 'Short Break', duration: settings.shortBreakDuration * 60, label: 'Short Break' },
  LONG_BREAK: { name: 'Long Break', duration: settings.longBreakDuration * 60, label: 'Long Break' },
})

function Dashboard() {
  const { currentUser, logout, updateUser } = useAuth()
  const navigate = useNavigate()

  const [settings, setSettings] = useLocalStorage(`settings_${currentUser.id}`, DEFAULT_SETTINGS)
  const [showOnboarding, setShowOnboarding] = useState(!currentUser?.hasCompletedOnboarding)
  const [showSettings, setShowSettings] = useState(false)
  const [mode, setMode] = useState('POMODORO')
  const MODES = getModes(settings)
  const [timeLeft, setTimeLeft] = useState(MODES.POMODORO.duration)
  const [isRunning, setIsRunning] = useState(false)
  const [activeTaskId, setActiveTaskId] = useState(null)
  const [activeTaskName, setActiveTaskName] = useState(null)
  const [completedSessions, setCompletedSessions] = useLocalStorage(`completedSessions_${currentUser.id}`, 0)
  const [stats, setStats] = useLocalStorage(`stats_${currentUser.id}`, {
    pomodoros: 0,
    focusTime: 0,
    tasksCompleted: 0,
  })
  const [history, setHistory] = useLocalStorage(`pomodoroHistory_${currentUser.id}`, {})
  const intervalRef = useRef(null)

  const getTodayDateString = () => {
    const today = new Date()
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  }

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      handleTimerComplete()
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, timeLeft])

  const handleTimerComplete = () => {
    setIsRunning(false)

    if (mode === 'POMODORO') {
      const today = getTodayDateString()
      const timestamp = new Date().toISOString()

      setCompletedSessions(prev => prev + 1)
      setStats(prev => ({
        ...prev,
        pomodoros: prev.pomodoros + 1,
        focusTime: prev.focusTime + settings.pomodoroDuration,
      }))

      setHistory(prev => ({
        ...prev,
        [today]: {
          pomodoros: (prev[today]?.pomodoros || 0) + 1,
          sessions: [
            ...(prev[today]?.sessions || []),
            { timestamp, duration: settings.pomodoroDuration }
          ]
        }
      }))

      handlePomodoroComplete()
      playNotification()

      // Auto-start break if enabled
      if (settings.autoStartBreaks) {
        const nextMode = completedSessions % 4 === 3 ? 'LONG_BREAK' : 'SHORT_BREAK'
        setTimeout(() => {
          handleModeChange(nextMode)
          setIsRunning(true)
        }, 1000)
      }
    } else {
      // Break completed
      playNotification()

      // Auto-start next pomodoro if enabled
      if (settings.autoStartPomodoros) {
        setTimeout(() => {
          handleModeChange('POMODORO')
          setIsRunning(true)
        }, 1000)
      }
    }
  }

  const playNotification = () => {
    if (settings.notifications && 'Notification' in window && Notification.permission === 'granted') {
      const title = mode === 'POMODORO' ? 'Pomodoro Complete! 🎉' : 'Break Complete! ⏰'
      const body = mode === 'POMODORO' ? 'Great work! Time for a break.' : 'Ready to focus again?'
      new Notification(title, {
        body,
        icon: '/timer-icon.png'
      })
    }

    if (settings.soundEnabled) {
      // Play notification sound
      const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBTGH0fPTgjMGHm7A7+OZRA0PVqvn77BdGQU+ltryxnMnBSl+zPLaizsIGGS57OihUBELTqXh8bllHAU2jdXy0H0vBSd6yvLXjj0JFl287OyrWhkGPJPY8sFuJAUrhM/z14U1Bxpqvu7mnEoODlGo5O+zYBoGPZTY8sBtIwUqgszz1oU1Bxlpve7mnEoODlKp5O+zYRsGPJPY8sFuJAYrhM/z14U1BRpqvu3mnEoODlGo5e+zYRsGPJPZ8sBtJAYqgszzz4U1BRpqvu7mnEkODlKp5O+zYRsGPJPY8sFuJAYrhM/z14U1BRpqve3mnEoODlGo5e+zYRsGPJPY8sBtJAYqgszzz4U1BRlqvu7mnEkODlKp5O+zYRsGPJPY8sFuJAYrhM/z14U1BRpqve3mnEoODlGo5e+zYRsGPJPY8sBtJAYqgszzz4U1BRlqvu7mnEkODlKp5O+zYRsGPJPY8sFuJAYrhM/z14U1BRpqve3mnEoODlGo5e+zYRsGPJPY8sBtJAYqgszzz4U1BRlqvu7mnEkODlKp5O+zYRsGPJPY8sFuJAYrhM/z14U1BRpqve3mnEoODlGo5e+zYRsGPJPY8sBtJAYqgszzz4U1BRlqvu7mnEkODlKp5O+zYRsGPJPY8sFuJAYrhM/z14U1BRpqve3mnEoODlGo5e+zYRsGPJPY8sBtJAYqgszzz4U1BRlqvu7mnEkODlKp5O+zYRsGPJPY8sFuJAYrhM/z14U1BRpqve3mnEoODlGo5e+zYRsGPJPY8sBtJAYqgszzz4U1BRlqvu7mnEkODlKp5O+zYRsGPJPY8sFuJAYrhM/z14U1BRpqve3mnEoODlGo5e+zYRsGPJPY8sBtJAYqgszzz4U1BRlqvu7mnEkODlKp5O+zYRsGPJPY8sFuJAYrhM/z14U1BRpqve3mnEoODlGo5e+zYRsGPJPY8sBtJAYqgszzz4U1BRlqvu7mnEkODlKp5O+zYRsGPJPY8sFuJAYrhM/z14U1BRpqve3mnEoODlGo5e+zYRsGPJPY8sBtJAYqgszzz4U1BRlqvu7mnEkODlKp5O+zYRsGPJPY8sFuJAYrhM/z14U1BRpqve3mnEoODlGo5e+zYRsGPJPY8sBtJAYqgszzz4U1BRlqvu7mnEkODlKp5O+zYRsGPJPY8sFuJAYrhM/z14U1BRpqve3mnEoODlGo5e+zYRsGPJPY8sBtJAYqgszzz4U1BRlqvu7mnEkODlKp5O+zYRsGPJPY8sFuJAYrhM8=')
      audio.volume = settings.volume / 100
      audio.play().catch(() => {}) // Ignore errors if sound can't play
    }
  }

  const handleStart = () => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
    setIsRunning(true)
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setTimeLeft(MODES[mode].duration)
  }

  const handleSkip = () => {
    setIsRunning(false)
    setTimeLeft(0)
    handleTimerComplete()
  }

  const handleModeChange = (newMode) => {
    setMode(newMode)
    setIsRunning(false)
    setTimeLeft(MODES[newMode].duration)
  }

  const handleResetStats = () => {
    if (window.confirm('Are you sure you want to reset all stats and history? This cannot be undone.')) {
      setStats({
        pomodoros: 0,
        focusTime: 0,
        tasksCompleted: 0,
      })
      setHistory({})
      setCompletedSessions(0)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleOnboardingComplete = (weeklyGoal) => {
    updateUser({
      hasCompletedOnboarding: true,
      weeklyGoal: weeklyGoal
    })
    setSettings(prev => ({ ...prev, weeklyGoal }))
    setShowOnboarding(false)
  }

  const handleSaveSettings = (newSettings) => {
    const oldModes = getModes(settings)
    const newModes = getModes(newSettings)

    setSettings(newSettings)

    // Update timer if duration changed and timer is not running
    if (!isRunning && oldModes[mode].duration !== newModes[mode].duration) {
      setTimeLeft(newModes[mode].duration)
    }
  }

  const handleTaskSelect = (taskId) => {
    setActiveTaskId(taskId)

    // Get task name from localStorage
    if (taskId) {
      const tasks = JSON.parse(localStorage.getItem(`tasks_${currentUser.id}`) || '[]')
      const task = tasks.find(t => t.id === taskId)
      setActiveTaskName(task?.title || null)
    } else {
      setActiveTaskName(null)
    }
  }

  const handlePomodoroComplete = () => {
    if (activeTaskId) {
      // Update task's completed pomodoros
      const tasks = JSON.parse(localStorage.getItem(`tasks_${currentUser.id}`) || '[]')
      const updatedTasks = tasks.map(task => {
        if (task.id === activeTaskId) {
          const newCompletedCount = (task.pomodorosCompleted || 0) + 1
          return {
            ...task,
            pomodorosCompleted: newCompletedCount,
            completed: newCompletedCount >= task.pomodoros
          }
        }
        return task
      })
      localStorage.setItem(`tasks_${currentUser.id}`, JSON.stringify(updatedTasks))

      // Check if task is now completed
      const currentTask = updatedTasks.find(t => t.id === activeTaskId)
      if (currentTask?.completed) {
        setStats(prev => ({ ...prev, tasksCompleted: prev.tasksCompleted + 1 }))
        setActiveTaskId(null)
        setActiveTaskName(null)
      }
    }
  }

  const progress = 1 - (timeLeft / MODES[mode].duration)

  return (
    <div className="app">
      {showOnboarding && <Onboarding onComplete={handleOnboardingComplete} />}
      <Settings
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        settings={settings}
        onSave={handleSaveSettings}
      />
      <header className="header">
        <div className="header-left">
          <h1>Pomodoro Timer</h1>
          <p className="subtitle">Stay focused and productive</p>
        </div>
        <div className="header-right">
          <div className="user-info">
            <span className="user-name">👤 {currentUser.name}</span>
            <span className="user-role">{currentUser.role}</span>
          </div>
          <button className="settings-btn" onClick={() => setShowSettings(true)} title="Settings">
            ⚙️
          </button>
          {currentUser.role === 'admin' && (
            <button className="admin-btn" onClick={() => navigate('/admin')}>
              Admin Panel
            </button>
          )}
          <button className="reset-stats-btn" onClick={handleResetStats}>
            Reset Stats
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="main-content">
        <StatsPanel stats={stats} history={history} />

        <div className="center-section">
          <ModeSelector
            currentMode={mode}
            onModeChange={handleModeChange}
            disabled={isRunning}
          />

          <Timer
            timeLeft={timeLeft}
            progress={progress}
            label={MODES[mode].label}
            completedSessions={completedSessions}
            activeTaskName={activeTaskName}
          />

          <Controls
            isRunning={isRunning}
            onStart={handleStart}
            onPause={handlePause}
            onReset={handleReset}
            onSkip={handleSkip}
          />
        </div>

        <TasksPanel
          onTaskComplete={() => setStats(prev => ({ ...prev, tasksCompleted: prev.tasksCompleted + 1 }))}
          activeTaskId={activeTaskId}
          onTaskSelect={handleTaskSelect}
        />
      </div>
    </div>
  )
}

export default Dashboard
