import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Grid,
  MenuItem
} from '@mui/material'
import { Save as SaveIcon, Cancel as CancelIcon } from '@mui/icons-material'
import { useAuth } from '../contexts/AuthContext'
import { useProjects } from '../contexts/ProjectContext'
import { useFormValidation } from '../hooks/useFormValidation'
import { toast } from 'react-toastify'

const EditProject = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { getProjectById, updateProject } = useProjects()
  const [project, setProject] = useState(null)

  const validationRules = {
    title: [(v) => !!v || 'Title is required'],
    description: [(v) => !!v || 'Description is required'],
    status: [(v) => !!v || 'Status is required']
  }

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    setValues,
    setErrors,
    setTouched
  } = useFormValidation(
    {
      title: '',
      description: '',
      status: 'in-progress',
      category: ''
    },
    validationRules
  )

  useEffect(() => {
    const foundProject = getProjectById(id)
    if (foundProject) {
      if (foundProject.userId !== user?.id) {
        toast.error('You do not have permission to edit this project')
        navigate('/projects')
        return
      }
      setProject(foundProject)
      setValues({
        title: foundProject.title || '',
        description: foundProject.description || '',
        status: foundProject.status || 'in-progress',
        category: foundProject.category || ''
      })
    }
  }, [id, getProjectById, user, navigate, setValues])

  const handleSubmit = (e) => {
    e.preventDefault()

    // Trim all string values before validation
    const trimmedValues = {
      ...values,
      title: values.title?.trim() || '',
      description: values.description?.trim() || '',
      category: values.category?.trim() || ''
    }

    // Manual validation check with trimmed values
    let hasErrors = false
    const validationErrors = {}

    // Validate title
    if (!trimmedValues.title || trimmedValues.title.length === 0) {
      validationErrors.title = 'Title is required'
      hasErrors = true
    }

    // Validate description
    if (!trimmedValues.description || trimmedValues.description.length === 0) {
      validationErrors.description = 'Description is required'
      hasErrors = true
    }

    // Validate status
    if (!trimmedValues.status || trimmedValues.status.length === 0) {
      validationErrors.status = 'Status is required'
      hasErrors = true
    }

    // If there are errors, show them and return
    if (hasErrors) {
      // Update errors state to show validation messages
      setErrors(validationErrors)
      // Mark all fields as touched
      setTouched({
        title: true,
        description: true,
        status: true,
        category: false
      })
      
      const errorFields = Object.keys(validationErrors)
      toast.error(`Please fill all required fields: ${errorFields.join(', ')}`)
      return
    }

    // Update values to trimmed versions
    setValues(trimmedValues)

    // Calculate progress based on status
    // If status is completed, set progress to 100%
    // Otherwise, calculate based on milestones if they exist
    let progress = project.progress || 0
    
    if (trimmedValues.status === 'completed') {
      progress = 100
    } else if (project.milestones && project.milestones.length > 0) {
      // Recalculate based on completed milestones
      const completedCount = project.milestones.filter(m => m.completed).length
      progress = Math.round((completedCount / project.milestones.length) * 100)
    }

    try {
      updateProject(id, {
        ...trimmedValues,
        progress: progress
      })
      toast.success('Project updated successfully!')
      navigate(`/projects/${id}`)
    } catch (error) {
      console.error('Error updating project:', error)
      toast.error('Failed to update project. Please try again.')
    }
  }

  if (!project) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography>Project not found</Typography>
      </Container>
    )
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          Edit Project
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Update project details
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Project Title"
                name="title"
                value={values.title}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.title && !!errors.title}
                helperText={touched.title && errors.title}
                required
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={6}
                label="Description"
                name="description"
                value={values.description}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.description && !!errors.description}
                helperText={touched.description && errors.description}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Status"
                name="status"
                value={values.status}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.status && !!errors.status}
                helperText={touched.status && errors.status}
                required
              >
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="in-progress">In Progress</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Category (Optional)"
                name="category"
                value={values.category}
                onChange={handleChange}
                placeholder="e.g., Web Development, Mobile App"
              />
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                <Button
                  variant="outlined"
                  startIcon={<CancelIcon />}
                  onClick={() => navigate(`/projects/${id}`)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<SaveIcon />}
                >
                  Save Changes
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  )
}

export default EditProject

