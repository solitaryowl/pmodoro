import './Controls.css'

function Controls({ isRunning, onStart, onPause, onReset, onSkip }) {
  return (
    <div className="controls">
      <button className="control-button reset" onClick={onReset} title="Reset">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M4 12L1 9M4 12L1 15M4 12H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      <button
        className="start-button"
        onClick={isRunning ? onPause : onStart}
      >
        {isRunning ? 'Pause' : 'Start'}
      </button>

      <button className="control-button skip" onClick={onSkip} title="Skip">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M5 4L15 12L5 20V4Z" fill="currentColor"/>
          <path d="M15 4L25 12L15 20V4Z" fill="currentColor" transform="translate(-4, 0)"/>
        </svg>
      </button>
    </div>
  )
}

export default Controls
