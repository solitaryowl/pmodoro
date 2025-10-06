import { useState } from 'react'
import './Settings.css'

const Settings = ({ isOpen, onClose, settings, onSave }) => {
  const [localSettings, setLocalSettings] = useState(settings)

  if (!isOpen) return null

  const handleChange = (key, value) => {
    setLocalSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleSave = () => {
    onSave(localSettings)
    onClose()
  }

  const handleCancel = () => {
    setLocalSettings(settings)
    onClose()
  }

  return (
    <div className="settings-overlay" onClick={handleCancel}>
      <div className="settings-modal" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>⚙️ Settings</h2>
          <button className="settings-close-btn" onClick={handleCancel}>×</button>
        </div>

        <div className="settings-body">
          {/* Timer Duration Section */}
          <div className="settings-section">
            <h3>⏱️ Timer Durations</h3>
            <div className="settings-group">
              <div className="setting-item">
                <label>
                  <span className="setting-label">Pomodoro</span>
                  <span className="setting-description">Focus time duration</span>
                </label>
                <div className="setting-control">
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={localSettings.pomodoroDuration}
                    onChange={(e) => handleChange('pomodoroDuration', Number(e.target.value))}
                    className="duration-input"
                  />
                  <span className="duration-unit">min</span>
                </div>
              </div>

              <div className="setting-item">
                <label>
                  <span className="setting-label">Short Break</span>
                  <span className="setting-description">Brief rest period</span>
                </label>
                <div className="setting-control">
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={localSettings.shortBreakDuration}
                    onChange={(e) => handleChange('shortBreakDuration', Number(e.target.value))}
                    className="duration-input"
                  />
                  <span className="duration-unit">min</span>
                </div>
              </div>

              <div className="setting-item">
                <label>
                  <span className="setting-label">Long Break</span>
                  <span className="setting-description">Extended rest period</span>
                </label>
                <div className="setting-control">
                  <input
                    type="number"
                    min="5"
                    max="60"
                    value={localSettings.longBreakDuration}
                    onChange={(e) => handleChange('longBreakDuration', Number(e.target.value))}
                    className="duration-input"
                  />
                  <span className="duration-unit">min</span>
                </div>
              </div>
            </div>
          </div>

          {/* Auto-start Section */}
          <div className="settings-section">
            <h3>🚀 Auto-start</h3>
            <div className="settings-group">
              <div className="setting-item">
                <label>
                  <span className="setting-label">Auto-start Breaks</span>
                  <span className="setting-description">Automatically start breaks after pomodoro</span>
                </label>
                <div className="setting-control">
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={localSettings.autoStartBreaks}
                      onChange={(e) => handleChange('autoStartBreaks', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>

              <div className="setting-item">
                <label>
                  <span className="setting-label">Auto-start Pomodoros</span>
                  <span className="setting-description">Automatically start next pomodoro after break</span>
                </label>
                <div className="setting-control">
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={localSettings.autoStartPomodoros}
                      onChange={(e) => handleChange('autoStartPomodoros', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="settings-section">
            <h3>🔔 Notifications & Sound</h3>
            <div className="settings-group">
              <div className="setting-item">
                <label>
                  <span className="setting-label">Desktop Notifications</span>
                  <span className="setting-description">Show browser notifications</span>
                </label>
                <div className="setting-control">
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={localSettings.notifications}
                      onChange={(e) => handleChange('notifications', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>

              <div className="setting-item">
                <label>
                  <span className="setting-label">Sound Alerts</span>
                  <span className="setting-description">Play sound when timer completes</span>
                </label>
                <div className="setting-control">
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={localSettings.soundEnabled}
                      onChange={(e) => handleChange('soundEnabled', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>

              <div className="setting-item">
                <label>
                  <span className="setting-label">Volume</span>
                  <span className="setting-description">Notification sound volume</span>
                </label>
                <div className="setting-control">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={localSettings.volume}
                    onChange={(e) => handleChange('volume', Number(e.target.value))}
                    className="volume-slider"
                    disabled={!localSettings.soundEnabled}
                  />
                  <span className="volume-value">{localSettings.volume}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Theme Section */}
          <div className="settings-section">
            <h3>🎨 Appearance</h3>
            <div className="settings-group">
              <div className="setting-item">
                <label>
                  <span className="setting-label">Theme</span>
                  <span className="setting-description">Choose your preferred theme</span>
                </label>
                <div className="setting-control">
                  <select
                    value={localSettings.theme}
                    onChange={(e) => handleChange('theme', e.target.value)}
                    className="theme-select"
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="auto">Auto (System)</option>
                  </select>
                </div>
              </div>

              <div className="setting-item">
                <label>
                  <span className="setting-label">Accent Color</span>
                  <span className="setting-description">Primary color theme</span>
                </label>
                <div className="setting-control">
                  <div className="color-options">
                    {['#4ECDC4', '#667eea', '#f093fb', '#4facfe', '#43e97b', '#fa709a'].map(color => (
                      <button
                        key={color}
                        className={`color-option ${localSettings.accentColor === color ? 'active' : ''}`}
                        style={{ backgroundColor: color }}
                        onClick={() => handleChange('accentColor', color)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Goals Section */}
          <div className="settings-section">
            <h3>🎯 Goals</h3>
            <div className="settings-group">
              <div className="setting-item">
                <label>
                  <span className="setting-label">Weekly Pomodoro Goal</span>
                  <span className="setting-description">Target pomodoros per week</span>
                </label>
                <div className="setting-control">
                  <input
                    type="number"
                    min="5"
                    max="100"
                    value={localSettings.weeklyGoal}
                    onChange={(e) => handleChange('weeklyGoal', Number(e.target.value))}
                    className="duration-input"
                  />
                  <span className="duration-unit">🍅/week</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="settings-footer">
          <button className="settings-btn cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
          <button className="settings-btn save-btn" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings
