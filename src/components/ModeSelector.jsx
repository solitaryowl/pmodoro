import './ModeSelector.css'

function ModeSelector({ currentMode, onModeChange, disabled }) {
  const modes = [
    { key: 'POMODORO', label: 'Pomodoro' },
    { key: 'SHORT_BREAK', label: 'Short Break' },
    { key: 'LONG_BREAK', label: 'Long Break' },
  ]

  return (
    <div className="mode-selector">
      {modes.map(({ key, label }) => (
        <button
          key={key}
          className={`mode-button ${currentMode === key ? 'active' : ''}`}
          onClick={() => onModeChange(key)}
          disabled={disabled}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export default ModeSelector
