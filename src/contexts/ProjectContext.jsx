import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'
import { 
  projectsStorage, 
  portfoliosStorage, 
  feedbackStorage 
} from '../utils/storage'

const ProjectContext = createContext()

export const useProjects = () => {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider')
  }
  return context
}

export const ProjectProvider = ({ children }) => {
  const { user } = useAuth()
  const [projects, setProjects] = useState([])
  const [portfolios, setPortfolios] = useState([])
  const [feedback, setFeedback] = useState([])

  // Load data from storage on mount and when user changes (login/logout)
  useEffect(() => {
    const loadData = () => {
      setProjects(projectsStorage.get())
      setPortfolios(portfoliosStorage.get())
      setFeedback(feedbackStorage.get())
    }
    
    loadData()
  }, [user]) // Reload when user changes (login/logout)

  // Project operations
  const addProject = (project) => {
    // Determine progress based on status
    // If status is completed, progress must be 100%
    // Otherwise use provided progress or default to 0
    const finalProgress = project.status === 'completed' 
      ? 100 
      : (project.progress !== undefined ? project.progress : 0)
    
    // Use the provided project data, only add missing required fields
    const newProject = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      milestones: project.milestones || [],
      progress: finalProgress,
      status: project.status || 'in-progress',
      ...project, // Spread all provided data
      // Ensure progress matches status (completed = 100%) - override with calculated value
      progress: finalProgress,
      // Ensure milestones array exists
      milestones: project.milestones || []
    }
    const updatedProjects = projectsStorage.add(newProject)
    setProjects(updatedProjects)
    return newProject
  }

  const updateProject = (id, updates) => {
    // Get the current project to check status
    const currentProjects = projectsStorage.get()
    const currentProject = currentProjects.find(p => p.id === id)
    
    // If status is being changed to 'completed', set progress to 100%
    // If status is being changed from 'completed', recalculate progress from milestones
    let finalUpdates = { ...updates }
    
    if (updates.status === 'completed') {
      // If status is completed, progress must be 100%
      finalUpdates.progress = 100
    } else if (currentProject && currentProject.status === 'completed' && updates.status && updates.status !== 'completed') {
      // If changing from completed to another status, recalculate from milestones
      if (currentProject.milestones && currentProject.milestones.length > 0) {
        const completedCount = currentProject.milestones.filter(m => m.completed).length
        finalUpdates.progress = Math.round((completedCount / currentProject.milestones.length) * 100)
      } else {
        finalUpdates.progress = 0
      }
    }
    
    const updatedProjects = projectsStorage.update(id, finalUpdates)
    setProjects(updatedProjects)
    return updatedProjects.find(p => p.id === id)
  }

  const deleteProject = (id) => {
    const updatedProjects = projectsStorage.delete(id)
    setProjects(updatedProjects)
  }

  const getProjectById = (id) => {
    // Always check storage to ensure we have the latest data
    const allProjects = projectsStorage.get()
    return allProjects.find(p => p.id === id) || projects.find(p => p.id === id)
  }

  const getProjectsByUserId = (userId) => {
    // Always check storage to ensure we have the latest data
    const allProjects = projectsStorage.get()
    // Update state if storage has more projects than state
    if (allProjects.length !== projects.length) {
      setProjects(allProjects)
    }
    return allProjects.filter(p => p.userId === userId)
  }

  // Portfolio operations
  const addPortfolio = (portfolio) => {
    const newPortfolio = {
      ...portfolio,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'pending'
    }
    const updatedPortfolios = portfoliosStorage.add(newPortfolio)
    setPortfolios(updatedPortfolios)
    return newPortfolio
  }

  const updatePortfolio = (id, updates) => {
    const updatedPortfolios = portfoliosStorage.update(id, updates)
    setPortfolios(updatedPortfolios)
    return updatedPortfolios.find(p => p.id === id)
  }

  const getPortfolioByUserId = (userId) => {
    // Always check storage to ensure we have the latest data
    const allPortfolios = portfoliosStorage.get()
    // Update state if storage has more portfolios than state
    if (allPortfolios.length !== portfolios.length) {
      setPortfolios(allPortfolios)
    }
    return allPortfolios.find(p => p.userId === userId) || portfolios.find(p => p.userId === userId)
  }

  // Feedback operations
  const addFeedback = (feedbackData) => {
    const newFeedback = {
      ...feedbackData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    }
    const updatedFeedback = feedbackStorage.add(newFeedback)
    setFeedback(updatedFeedback)
    return newFeedback
  }

  const getFeedbackByProjectId = (projectId) => {
    // Always check storage to ensure we have the latest data
    const allFeedback = feedbackStorage.get()
    // Update state if storage has more feedback than state
    if (allFeedback.length !== feedback.length) {
      setFeedback(allFeedback)
    }
    return allFeedback.filter(f => f.projectId === projectId)
  }

  // Statistics
  const getProjectStats = () => {
    return {
      total: projects.length,
      inProgress: projects.filter(p => p.status === 'in-progress').length,
      completed: projects.filter(p => p.status === 'completed').length,
      pending: projects.filter(p => p.status === 'pending').length
    }
  }

  const value = {
    projects,
    portfolios,
    feedback,
    addProject,
    updateProject,
    deleteProject,
    getProjectById,
    getProjectsByUserId,
    addPortfolio,
    updatePortfolio,
    getPortfolioByUserId,
    addFeedback,
    getFeedbackByProjectId,
    getProjectStats
  }

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  )
}

