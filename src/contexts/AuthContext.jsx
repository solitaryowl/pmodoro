import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Initialize users database with admin user
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')

    // Check if admin exists, if not create it
    const adminExists = users.some(u => u.email === 'atshhonor5@gmail.com')
    if (!adminExists) {
      users.push({
        id: 'admin-001',
        email: 'atshhonor5@gmail.com',
        password: 'admin',
        role: 'admin',
        name: 'Admin User',
        createdAt: new Date().toISOString(),
        subscription: 'enterprise',
        hasCompletedOnboarding: true
      })
      localStorage.setItem('users', JSON.stringify(users))
    }

    // Check if user is logged in
    const currentUserData = JSON.parse(localStorage.getItem('currentUser') || 'null')
    if (currentUserData) {
      setCurrentUser(currentUserData)
    }

    setLoading(false)
  }, [])

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const user = users.find(u => u.email === email && u.password === password)

    if (user) {
      const userData = { ...user }
      delete userData.password // Don't store password in session
      setCurrentUser(userData)
      localStorage.setItem('currentUser', JSON.stringify(userData))
      return { success: true, user: userData }
    }

    return { success: false, error: 'Invalid email or password' }
  }

  const signup = (email, password, name) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')

    // Check if user already exists
    if (users.some(u => u.email === email)) {
      return { success: false, error: 'Email already exists' }
    }

    const newUser = {
      id: `user-${Date.now()}`,
      email,
      password,
      name,
      role: 'user',
      createdAt: new Date().toISOString(),
      subscription: 'free',
      hasCompletedOnboarding: false,
      weeklyGoal: 20
    }

    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))

    const userData = { ...newUser }
    delete userData.password
    setCurrentUser(userData)
    localStorage.setItem('currentUser', JSON.stringify(userData))

    return { success: true, user: userData }
  }

  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem('currentUser')
  }

  const updateUser = (updates) => {
    if (!currentUser) return

    // Update in users array
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const userIndex = users.findIndex(u => u.id === currentUser.id)
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updates }
      localStorage.setItem('users', JSON.stringify(users))
    }

    // Update current user
    const updatedUser = { ...currentUser, ...updates }
    setCurrentUser(updatedUser)
    localStorage.setItem('currentUser', JSON.stringify(updatedUser))
  }

  const value = {
    currentUser,
    login,
    signup,
    logout,
    updateUser,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}
