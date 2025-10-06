import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import './TasksPanel.css'

function TasksPanel({ onTaskComplete, activeTaskId, onTaskSelect }) {
  const { currentUser } = useAuth()
  const [tasks, setTasks] = useState([])
  const [showInput, setShowInput] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskPomodoros, setNewTaskPomodoros] = useState(1)
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editPomodoros, setEditPomodoros] = useState(1)

  // Load tasks from localStorage on mount
  useEffect(() => {
    if (currentUser) {
      const savedTasks = localStorage.getItem(`tasks_${currentUser.id}`)
      if (savedTasks) {
        setTasks(JSON.parse(savedTasks))
      }
    }
  }, [currentUser])

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (currentUser && tasks.length >= 0) {
      localStorage.setItem(`tasks_${currentUser.id}`, JSON.stringify(tasks))
    }
  }, [tasks, currentUser])

  const toggleTask = (id) => {
    setTasks(prev => prev.map(task => {
      if (task.id === id && !task.completed) {
        onTaskComplete()
        return { ...task, completed: !task.completed }
      }
      if (task.id === id) {
        return { ...task, completed: !task.completed }
      }
      return task
    }))
  }

  const addTask = () => {
    if (newTaskTitle.trim()) {
      setTasks(prev => [...prev, {
        id: Date.now(),
        title: newTaskTitle,
        pomodoros: newTaskPomodoros,
        pomodorosCompleted: 0,
        completed: false
      }])
      setNewTaskTitle('')
      setNewTaskPomodoros(1)
      setShowInput(false)
    }
  }

  const addExampleTask = (title, pomodoros) => {
    setTasks(prev => [...prev, {
      id: Date.now() + Math.random(),
      title,
      pomodoros,
      pomodorosCompleted: 0,
      completed: false
    }])
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id))
    if (activeTaskId === id) {
      onTaskSelect(null)
    }
  }

  const startEditTask = (task) => {
    setEditingTaskId(task.id)
    setEditTitle(task.title)
    setEditPomodoros(task.pomodoros)
  }

  const saveEdit = () => {
    setTasks(prev => prev.map(task =>
      task.id === editingTaskId
        ? { ...task, title: editTitle, pomodoros: editPomodoros }
        : task
    ))
    setEditingTaskId(null)
  }

  const cancelEdit = () => {
    setEditingTaskId(null)
    setEditTitle('')
    setEditPomodoros(1)
  }

  const handleTaskClick = (taskId, isCompleted) => {
    if (!isCompleted && onTaskSelect) {
      onTaskSelect(taskId)
    }
  }

  return (
    <div className="tasks-panel">
      <div className="tasks-header">
        <h2>Tasks</h2>
        <button
          className="add-task-button"
          onClick={() => setShowInput(!showInput)}
        >
          +
        </button>
      </div>

      {showInput && (
        <div className="task-input-container">
          <input
            type="text"
            className="task-input"
            placeholder="Task name..."
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            autoFocus
          />
          <input
            type="number"
            className="task-pomodoro-input"
            min="1"
            max="20"
            value={newTaskPomodoros}
            onChange={(e) => setNewTaskPomodoros(Number(e.target.value))}
            title="Number of pomodoros"
          />
          <button className="task-add-btn" onClick={addTask}>Add</button>
        </div>
      )}

      <div className="tasks-list">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📝</div>
            <h3>No tasks yet</h3>
            <p>Add your first task to get started with focused work</p>
            <div className="empty-state-tips">
              <div className="tip-header">💡 Quick Start Tips:</div>
              <div className="example-tasks">
                <button
                  className="example-task-btn"
                  onClick={() => addExampleTask('Review project documentation', 2)}
                >
                  <span className="example-icon">📄</span>
                  <span className="example-text">Review project documentation</span>
                  <span className="example-count">2 🍅</span>
                </button>
                <button
                  className="example-task-btn"
                  onClick={() => addExampleTask('Write weekly report', 3)}
                >
                  <span className="example-icon">✍️</span>
                  <span className="example-text">Write weekly report</span>
                  <span className="example-count">3 🍅</span>
                </button>
                <button
                  className="example-task-btn"
                  onClick={() => addExampleTask('Plan tomorrow\'s tasks', 1)}
                >
                  <span className="example-icon">🎯</span>
                  <span className="example-text">Plan tomorrow's tasks</span>
                  <span className="example-count">1 🍅</span>
                </button>
              </div>
            </div>
            <button
              className="add-first-task-btn"
              onClick={() => setShowInput(true)}
            >
              + Add Your First Task
            </button>
          </div>
        ) : (
          tasks.map(task => (
            <div
              key={task.id}
              className={`task-item ${activeTaskId === task.id ? 'active' : ''} ${task.completed ? 'completed-task' : ''}`}
            >
              {editingTaskId === task.id ? (
                <div className="task-edit-container">
                  <input
                    type="text"
                    className="task-edit-input"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                    autoFocus
                  />
                  <div className="task-edit-pomodoros">
                    <label>Pomodoros:</label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={editPomodoros}
                      onChange={(e) => setEditPomodoros(Number(e.target.value))}
                      className="pomodoro-input"
                    />
                  </div>
                  <div className="task-edit-actions">
                    <button className="save-edit-btn" onClick={saveEdit}>Save</button>
                    <button className="cancel-edit-btn" onClick={cancelEdit}>Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="task-checkbox-container">
                    <button
                      className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                      onClick={() => toggleTask(task.id)}
                    >
                      {task.completed && <span className="checkmark">✓</span>}
                    </button>
                  </div>
                  <div
                    className="task-content"
                    onClick={() => handleTaskClick(task.id, task.completed)}
                    style={{ cursor: task.completed ? 'default' : 'pointer' }}
                  >
                    <div className={`task-title ${task.completed ? 'completed' : ''}`}>
                      {task.title}
                    </div>
                    <div className="task-meta">
                      {task.pomodorosCompleted || 0}/{task.pomodoros} pomodoro{task.pomodoros > 1 ? 's' : ''}
                    </div>
                  </div>
                  {!task.completed && (
                    <div className="task-actions">
                      <button
                        className="task-action-btn edit-btn"
                        onClick={() => startEditTask(task)}
                        title="Edit task"
                      >
                        ✏️
                      </button>
                      <button
                        className="task-action-btn delete-btn"
                        onClick={() => deleteTask(task.id)}
                        title="Delete task"
                      >
                        🗑️
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default TasksPanel
