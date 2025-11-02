import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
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

const AddProject = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { addProject } = useProjects()

  const validationRules = {
    title: [
      (v) => !!v || 'Title is required',
      (v) => (v && v.trim().length > 0) || 'Title cannot be empty'
    ],
    description: [
      (v) => !!v || 'Description is required',
      (v) => (v && v.trim().length > 0) || 'Description cannot be empty'
    ],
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

    // All validations passed, create project
    // If status is completed, set progress to 100%, otherwise 0%
    const progress = trimmedValues.status === 'completed' ? 100 : 0
    
    const project = {
      ...trimmedValues,
      userId: user.id,
      userName: user.name,
      progress: progress,
      milestones: []
    }

    try {
      const newProject = addProject(project)
      toast.success('Project created successfully!')
      navigate(`/projects/${newProject.id}`)
    } catch (error) {
      console.error('Error creating project:', error)
      toast.error('Failed to create project. Please try again.')
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          Add New Project
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Fill in the details to create a new project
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
                  onClick={() => navigate('/projects')}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<SaveIcon />}
                >
                  Create Project
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  )
}

export default AddProject

