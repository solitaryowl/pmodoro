import { useState } from 'react'
import './Onboarding.css'

const Onboarding = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [weeklyGoal, setWeeklyGoal] = useState(20)

  const steps = [
    {
      title: "Welcome to Pomodoro Timer",
      content: (
        <div className="onboarding-content">
          <div className="onboarding-icon">🍅</div>
          <h2>Stay Focused. Get Things Done.</h2>
          <p>
            The Pomodoro Technique helps you work with time, not against it.
            Break your work into focused intervals with regular breaks to maintain peak productivity.
          </p>
          <div className="onboarding-benefits">
            <div className="benefit">
              <span className="benefit-icon">⏱️</span>
              <span>Improved Focus</span>
            </div>
            <div className="benefit">
              <span className="benefit-icon">📈</span>
              <span>Track Progress</span>
            </div>
            <div className="benefit">
              <span className="benefit-icon">🎯</span>
              <span>Achieve Goals</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "How It Works",
      content: (
        <div className="onboarding-content">
          <h2>The Pomodoro Method</h2>
          <div className="methodology-steps">
            <div className="method-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>🍅 Focus (25 min)</h3>
                <p>Work on a single task with complete focus. No distractions.</p>
              </div>
            </div>
            <div className="method-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>☕ Short Break (5 min)</h3>
                <p>Take a quick break. Stretch, grab water, relax your mind.</p>
              </div>
            </div>
            <div className="method-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>🔄 Repeat</h3>
                <p>Continue the cycle. After 4 pomodoros, take a longer break.</p>
              </div>
            </div>
            <div className="method-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>🌴 Long Break (15 min)</h3>
                <p>Recharge fully before starting the next round.</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Set Your Weekly Goal",
      content: (
        <div className="onboarding-content">
          <h2>How many pomodoros per week?</h2>
          <p className="goal-description">
            Setting a goal helps you stay motivated and track your productivity.
            Don't worry, you can always change this later in settings.
          </p>
          <div className="goal-selector">
            <div className="goal-display">
              <span className="goal-number">{weeklyGoal}</span>
              <span className="goal-label">pomodoros/week</span>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              value={weeklyGoal}
              onChange={(e) => setWeeklyGoal(Number(e.target.value))}
              className="goal-slider"
            />
            <div className="goal-presets">
              <button
                className={`preset-btn ${weeklyGoal === 10 ? 'active' : ''}`}
                onClick={() => setWeeklyGoal(10)}
              >
                Light (10)
              </button>
              <button
                className={`preset-btn ${weeklyGoal === 20 ? 'active' : ''}`}
                onClick={() => setWeeklyGoal(20)}
              >
                Moderate (20)
              </button>
              <button
                className={`preset-btn ${weeklyGoal === 30 ? 'active' : ''}`}
                onClick={() => setWeeklyGoal(30)}
              >
                Intense (30)
              </button>
            </div>
          </div>
          <div className="goal-tip">
            💡 <strong>Tip:</strong> Start with a moderate goal and adjust based on your schedule.
            Quality focus time beats quantity!
          </div>
        </div>
      )
    }
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete(weeklyGoal)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkip = () => {
    onComplete(20) // Default goal
  }

  return (
    <div className="onboarding-overlay">
      <div className="onboarding-modal">
        <div className="onboarding-header">
          <div className="step-indicator">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`step-dot ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
              />
            ))}
          </div>
          <button className="skip-btn" onClick={handleSkip}>
            Skip
          </button>
        </div>

        <div className="onboarding-body">
          {steps[currentStep].content}
        </div>

        <div className="onboarding-footer">
          <button
            className="nav-btn back-btn"
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            Back
          </button>
          <button
            className="nav-btn next-btn"
            onClick={handleNext}
          >
            {currentStep === steps.length - 1 ? "Get Started 🚀" : "Next"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Onboarding
