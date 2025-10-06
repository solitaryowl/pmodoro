import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import './AdminDashboard.css'

function AdminDashboard() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()
  const [users, setUsers] = useState([])

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = () => {
    const allUsers = JSON.parse(localStorage.getItem('users') || '[]')
    setUsers(allUsers)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const getTotalPomodoros = () => {
    let total = 0
    users.forEach(user => {
      const userStats = JSON.parse(localStorage.getItem(`stats_${user.id}`) || '{"pomodoros":0}')
      total += userStats.pomodoros || 0
    })
    return total
  }

  const getUserPomodoros = (userId) => {
    const userStats = JSON.parse(localStorage.getItem(`stats_${userId}`) || '{"pomodoros":0}')
    return userStats.pomodoros || 0
  }

  return (
    <div className="admin-container">
      <header className="admin-header">
        <div className="admin-header-left">
          <h1>Admin Dashboard</h1>
          <p className="admin-subtitle">Manage users and view system analytics</p>
        </div>
        <div className="admin-header-right">
          <div className="user-info">
            <span className="user-name">👤 {currentUser.name}</span>
            <span className="user-role">{currentUser.role}</span>
          </div>
          <button className="nav-btn" onClick={() => navigate('/dashboard')}>
            My Dashboard
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="admin-content">
        <div className="stats-cards">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <div className="stat-value">{users.length}</div>
              <div className="stat-label">Total Users</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🍅</div>
            <div className="stat-info">
              <div className="stat-value">{getTotalPomodoros()}</div>
              <div className="stat-label">Total Pomodoros</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">👑</div>
            <div className="stat-info">
              <div className="stat-value">{users.filter(u => u.role === 'admin').length}</div>
              <div className="stat-label">Admins</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💎</div>
            <div className="stat-info">
              <div className="stat-value">{users.filter(u => u.subscription !== 'free').length}</div>
              <div className="stat-label">Paid Users</div>
            </div>
          </div>
        </div>

        <div className="users-section">
          <h2>Users Management</h2>
          <div className="users-table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Subscription</th>
                  <th>Pomodoros</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge ${user.role}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span className={`subscription-badge ${user.subscription}`}>
                        {user.subscription}
                      </span>
                    </td>
                    <td>{getUserPomodoros(user.id)}</td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
