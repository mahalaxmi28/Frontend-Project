import { createContext, useContext, useState, useEffect } from 'react'
import { userStorage, themeStorage } from '../utils/storage'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [theme, setTheme] = useState('light')
  const [loading, setLoading] = useState(true)

  // Initialize auth state from storage
  useEffect(() => {
    const storedUser = userStorage.get()
    const storedTheme = themeStorage.get()
    
    if (storedUser) {
      setUser(storedUser)
    }
    setTheme(storedTheme || 'light')
    setLoading(false)
  }, [])

  // Login function
  const login = (email, password) => {
    // Demo users - in real app, this would be an API call
    const demoUsers = [
      {
        id: '1',
        email: 'admin@school.com',
        password: 'admin123',
        role: 'admin',
        name: 'Admin User',
        avatar: null
      },
      {
        id: '2',
        email: 'harshitha@student.com',
        password: 'student123',
        role: 'student',
        name: 'Harshitha',
        avatar: null
      },
      {
        id: '3',
        email: 'tejaswini@student.com',
        password: 'student123',
        role: 'student',
        name: 'Tejaswini',
        avatar: null
      },
      {
        id: '4',
        email: 'mahalaxmi@student.com',
        password: 'student123',
        role: 'student',
        name: 'Mahalaxmi',
        avatar: null
      }
    ]

    // Trim and lowercase email for comparison (case-insensitive)
    if (!email || !password) {
      return { success: false, error: 'Email and password are required' }
    }

    const normalizedEmail = email.trim().toLowerCase()
    const normalizedPassword = password.trim()

    console.log('Login attempt:', { normalizedEmail, normalizedPassword })

    const foundUser = demoUsers.find(
      u => u.email.toLowerCase() === normalizedEmail && u.password === normalizedPassword
    )

    if (foundUser) {
      const userData = { ...foundUser }
      delete userData.password // Don't store password
      
      // Set user in storage and state
      userStorage.set(userData)
      setUser(userData)
      
      console.log('Login successful:', userData)
      return { success: true, user: userData }
    }

    console.log('Login failed: User not found')
    return { success: false, error: 'Invalid email or password. Please check your credentials.' }
  }

  // Logout function
  const logout = () => {
    userStorage.remove()
    setUser(null)
  }

  // Update user function
  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates }
    userStorage.set(updatedUser)
    setUser(updatedUser)
  }

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    themeStorage.set(newTheme)
    setTheme(newTheme)
  }

  const value = {
    user,
    theme,
    loading,
    login,
    logout,
    updateUser,
    toggleTheme,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isStudent: user?.role === 'student'
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

