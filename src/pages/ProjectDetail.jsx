import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  LinearProgress,
  Chip,
  Divider,
  Grid,
  Card,
  CardContent,
  TextField,
  IconButton
} from '@mui/material'
import {
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  Add as AddIcon,
  Delete as DeleteIcon
} from '@mui/icons-material'
import { useAuth } from '../contexts/AuthContext'
import { useProjects } from '../contexts/ProjectContext'
import { toast } from 'react-toastify'

const ProjectDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAdmin } = useAuth()
  const { getProjectById, updateProject, addFeedback, getFeedbackByProjectId } = useProjects()
  const [project, setProject] = useState(null)
  const [feedback, setFeedback] = useState([])
  const [newMilestone, setNewMilestone] = useState('')
  const [feedbackText, setFeedbackText] = useState('')

  useEffect(() => {
    const foundProject = getProjectById(id)
    if (foundProject) {
      setProject(foundProject)
      setFeedback(getFeedbackByProjectId(id))
    }
  }, [id, getProjectById, getFeedbackByProjectId])

  const handleAddMilestone = () => {
    if (!newMilestone.trim()) {
      toast.error('Milestone description is required')
      return
    }

    const milestones = [...(project.milestones || []), {
      id: Date.now().toString(),
      description: newMilestone,
      completed: false,
      createdAt: new Date().toISOString()
    }]

    const updatedProject = updateProject(id, { milestones })
    setProject(updatedProject)
    setNewMilestone('')
    toast.success('Milestone added successfully')
  }

  const handleToggleMilestone = (milestoneId) => {
    const milestones = project.milestones.map(m =>
      m.id === milestoneId ? { ...m, completed: !m.completed } : m
    )
    const completedCount = milestones.filter(m => m.completed).length
    const progress = milestones.length > 0 ? Math.round((completedCount / milestones.length) * 100) : 0

    const updatedProject = updateProject(id, { milestones, progress })
    setProject(updatedProject)
    toast.success('Milestone updated')
  }

  const handleDeleteMilestone = (milestoneId) => {
    const milestones = project.milestones.filter(m => m.id !== milestoneId)
    const completedCount = milestones.filter(m => m.completed).length
    const progress = milestones.length > 0 ? Math.round((completedCount / milestones.length) * 100) : 0

    const updatedProject = updateProject(id, { milestones, progress })
    setProject(updatedProject)
    toast.success('Milestone deleted')
  }

  const handleSubmitFeedback = () => {
    if (!feedbackText.trim()) {
      toast.error('Feedback text is required')
      return
    }

    addFeedback({
      projectId: id,
      userId: user.id,
      userName: user.name,
      text: feedbackText,
      role: user.role
    })

    setFeedback(getFeedbackByProjectId(id))
    setFeedbackText('')
    toast.success('Feedback submitted successfully')
  }

  if (!project) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography>Project not found</Typography>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 2 }}
      >
        Back
      </Button>

      <Paper elevation={3} sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 3 }}>
          <Box>
            <Typography variant="h4" gutterBottom fontWeight="bold">
              {project.title}
            </Typography>
            <Chip
              label={project.status}
              color={
                project.status === 'completed'
                  ? 'success'
                  : project.status === 'in-progress'
                  ? 'info'
                  : 'warning'
              }
              sx={{ mt: 1 }}
            />
          </Box>
          {user?.id === project.userId && (
            <Button
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={() => navigate(`/projects/edit/${id}`)}
            >
              Edit
            </Button>
          )}
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom fontWeight="bold">
          Description
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          {project.description || 'No description provided'}
        </Typography>

        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Progress
            </Typography>
            <Typography variant="h6" fontWeight="bold">
              {project.progress || 0}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={project.progress || 0}
            sx={{ height: 10, borderRadius: 5 }}
          />
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ mb: 2 }}>
          Milestones
        </Typography>

        {project.milestones && project.milestones.length > 0 ? (
          <Box sx={{ mb: 4 }}>
            {project.milestones.map((milestone) => (
              <Card
                key={milestone.id}
                elevation={2}
                sx={{
                  mb: 2,
                  bgcolor: milestone.completed ? 'action.selected' : 'background.paper'
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
                      <input
                        type="checkbox"
                        checked={milestone.completed || false}
                        onChange={() => handleToggleMilestone(milestone.id)}
                        style={{ width: 20, height: 20, cursor: 'pointer' }}
                      />
                      <Typography
                        variant="body1"
                        sx={{
                          textDecoration: milestone.completed ? 'line-through' : 'none',
                          opacity: milestone.completed ? 0.7 : 1
                        }}
                      >
                        {milestone.description}
                      </Typography>
                    </Box>
                    {user?.id === project.userId && (
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDeleteMilestone(milestone.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    )}
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            No milestones yet
          </Typography>
        )}

        {user?.id === project.userId && (
          <Box sx={{ mb: 4 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={8}>
                <TextField
                  fullWidth
                  label="Add Milestone"
                  value={newMilestone}
                  onChange={(e) => setNewMilestone(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddMilestone()}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={handleAddMilestone}
                >
                  Add Milestone
                </Button>
              </Grid>
            </Grid>
          </Box>
        )}

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ mb: 2 }}>
          Feedback
        </Typography>

        {isAdmin && (
          <Box sx={{ mb: 3 }}>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Provide Feedback"
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              sx={{ mb: 2 }}
            />
            <Button
              variant="contained"
              onClick={handleSubmitFeedback}
            >
              Submit Feedback
            </Button>
          </Box>
        )}

        {feedback.length > 0 ? (
          <Box>
            {feedback.map((item) => (
              <Card key={item.id} elevation={1} sx={{ mb: 2 }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="subtitle2" fontWeight="bold">
                      {item.userName}
                    </Typography>
                    <Chip label={item.role} size="small" color={item.role === 'admin' ? 'primary' : 'default'} />
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {item.text}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                    {new Date(item.createdAt).toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary">
            No feedback yet
          </Typography>
        )}
      </Paper>
    </Container>
  )
}

export default ProjectDetail

