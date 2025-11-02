// Local Storage utility functions for data persistence

export const storageKeys = {
  USER: 'portfolio_user',
  PROJECTS: 'portfolio_projects',
  PORTFOLIOS: 'portfolio_portfolios',
  FEEDBACK: 'portfolio_feedback',
  THEME: 'portfolio_theme'
}

export const storage = {
  // Generic get method
  get: (key) => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error('Error getting from storage:', error)
      return null
    }
  },

  // Generic set method
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.error('Error setting to storage:', error)
      return false
    }
  },

  // Generic remove method
  remove: (key) => {
    try {
      localStorage.removeItem(key)
      return true
    } catch (error) {
      console.error('Error removing from storage:', error)
      return false
    }
  },

  // Clear all storage
  clear: () => {
    try {
      localStorage.clear()
      return true
    } catch (error) {
      console.error('Error clearing storage:', error)
      return false
    }
  }
}

// User-specific storage functions
export const userStorage = {
  get: () => storage.get(storageKeys.USER),
  set: (user) => storage.set(storageKeys.USER, user),
  remove: () => storage.remove(storageKeys.USER)
}

// Projects storage functions
export const projectsStorage = {
  get: () => storage.get(storageKeys.PROJECTS) || [],
  set: (projects) => storage.set(storageKeys.PROJECTS, projects),
  add: (project) => {
    const projects = projectsStorage.get()
    projects.push(project)
    projectsStorage.set(projects)
    return projects
  },
  update: (id, updates) => {
    const projects = projectsStorage.get()
    const index = projects.findIndex(p => p.id === id)
    if (index !== -1) {
      projects[index] = { ...projects[index], ...updates }
      projectsStorage.set(projects)
    }
    return projects
  },
  delete: (id) => {
    const projects = projectsStorage.get().filter(p => p.id !== id)
    projectsStorage.set(projects)
    return projects
  }
}

// Portfolios storage functions
export const portfoliosStorage = {
  get: () => storage.get(storageKeys.PORTFOLIOS) || [],
  set: (portfolios) => storage.set(storageKeys.PORTFOLIOS, portfolios),
  add: (portfolio) => {
    const portfolios = portfoliosStorage.get()
    portfolios.push(portfolio)
    portfoliosStorage.set(portfolios)
    return portfolios
  },
  update: (id, updates) => {
    const portfolios = portfoliosStorage.get()
    const index = portfolios.findIndex(p => p.id === id)
    if (index !== -1) {
      portfolios[index] = { ...portfolios[index], ...updates }
      portfoliosStorage.set(portfolios)
    }
    return portfolios
  }
}

// Feedback storage functions
export const feedbackStorage = {
  get: () => storage.get(storageKeys.FEEDBACK) || [],
  set: (feedback) => storage.set(storageKeys.FEEDBACK, feedback),
  add: (feedback) => {
    const feedbackList = feedbackStorage.get()
    feedbackList.push(feedback)
    feedbackStorage.set(feedbackList)
    return feedbackList
  }
}

// Theme storage
export const themeStorage = {
  get: () => storage.get(storageKeys.THEME) || 'light',
  set: (theme) => storage.set(storageKeys.THEME, theme)
}

