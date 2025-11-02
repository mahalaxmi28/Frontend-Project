import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Chip,
  Divider
} from '@mui/material'
import { Save as SaveIcon, Edit as EditIcon } from '@mui/icons-material'
import { useAuth } from '../contexts/AuthContext'
import { useProjects } from '../contexts/ProjectContext'
import { useFormValidation } from '../hooks/useFormValidation'
import { toast } from 'react-toastify'

const Portfolio = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { user, isAdmin } = useAuth()
  const { portfolios, getPortfolioByUserId, addPortfolio, updatePortfolio, getProjectsByUserId } = useProjects()
  const [portfolio, setPortfolio] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  
  // Get userId from URL params (for admin viewing student portfolio) or use logged-in user's ID
  const viewUserId = searchParams.get('userId') || user?.id
  const isViewingOtherUser = isAdmin && viewUserId !== user?.id

  const userProjects = getProjectsByUserId(viewUserId)

  const validationRules = {
    bio: [(v) => !!v || 'Bio is required'],
    skills: [(v) => !!v || 'Skills are required']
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
      bio: '',
      skills: '',
      contactEmail: user?.email || '',
      contactPhone: '',
      linkedIn: '',
      github: ''
    },
    validationRules
  )

  useEffect(() => {
    const foundPortfolio = getPortfolioByUserId(viewUserId)
    if (foundPortfolio) {
      setPortfolio(foundPortfolio)
      if (!isViewingOtherUser) {
        setValues({
          bio: foundPortfolio.bio || '',
          skills: foundPortfolio.skills || '',
          contactEmail: foundPortfolio.contactEmail || user?.email || '',
          contactPhone: foundPortfolio.contactPhone || '',
          linkedIn: foundPortfolio.linkedIn || '',
          github: foundPortfolio.github || ''
        })
      }
    } else {
      if (!isViewingOtherUser) {
        setIsEditing(true)
      }
    }
  }, [viewUserId, user, getPortfolioByUserId, setValues, isViewingOtherUser])

  const handleSubmit = (e) => {
    e.preventDefault()

    // Trim all string values before validation
    const trimmedValues = {
      ...values,
      bio: values.bio?.trim() || '',
      skills: values.skills?.trim() || '',
      contactEmail: values.contactEmail?.trim() || '',
      contactPhone: values.contactPhone?.trim() || '',
      linkedIn: values.linkedIn?.trim() || '',
      github: values.github?.trim() || ''
    }

    // Manual validation check with trimmed values
    let hasErrors = false
    const validationErrors = {}

    // Validate bio
    if (!trimmedValues.bio || trimmedValues.bio.length === 0) {
      validationErrors.bio = 'Bio is required'
      hasErrors = true
    }

    // Validate skills
    if (!trimmedValues.skills || trimmedValues.skills.length === 0) {
      validationErrors.skills = 'Skills are required'
      hasErrors = true
    }

    // If there are errors, show them and return
    if (hasErrors) {
      // Update errors state to show validation messages
      setErrors(validationErrors)
      // Mark all fields as touched
      setTouched({
        bio: true,
        skills: true,
        contactEmail: false,
        contactPhone: false,
        linkedIn: false,
        github: false
      })
      
      const errorFields = Object.keys(validationErrors)
      toast.error(`Please fill all required fields: ${errorFields.join(', ')}`)
      return
    }

    // Update values to trimmed versions
    setValues(trimmedValues)

    // All validations passed, create/update portfolio
    const portfolioData = {
      ...trimmedValues,
      userId: user.id,
      userName: user.name
    }

    try {
      if (portfolio) {
        updatePortfolio(portfolio.id, portfolioData)
        setPortfolio({ ...portfolio, ...portfolioData })
        toast.success('Portfolio updated successfully!')
      } else {
        const newPortfolio = addPortfolio(portfolioData)
        setPortfolio(newPortfolio)
        toast.success('Portfolio created successfully!')
      }
      setIsEditing(false)
    } catch (error) {
      console.error('Error saving portfolio:', error)
      toast.error('Failed to save portfolio. Please try again.')
    }
  }

  const skillsArray = portfolio?.skills ? portfolio.skills.split(',').map(s => s.trim()) : []

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" fontWeight="bold">
          {isViewingOtherUser ? 'Student Portfolio' : 'My Portfolio'}
        </Typography>
        {!isViewingOtherUser && portfolio && !isEditing && (
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            onClick={() => setIsEditing(true)}
          >
            Edit Portfolio
          </Button>
        )}
        {isViewingOtherUser && (
          <Button
            variant="outlined"
            onClick={() => navigate('/admin/portfolios')}
          >
            Back to Portfolios
          </Button>
        )}
      </Box>

      {isEditing ? (
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h5" gutterBottom fontWeight="bold">
            {portfolio ? 'Edit Portfolio' : 'Create Portfolio'}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            Showcase your skills and achievements
          </Typography>

          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={6}
                  label="Bio"
                  name="bio"
                  value={values.bio}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.bio && !!errors.bio}
                  helperText={touched.bio && errors.bio}
                  placeholder="Tell us about yourself, your interests, and your goals..."
                  required
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Skills (comma-separated)"
                  name="skills"
                  value={values.skills}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.skills && !!errors.skills}
                  helperText={touched.skills ? errors.skills : 'e.g., React, JavaScript, Python, Node.js'}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Contact Email"
                  name="contactEmail"
                  type="email"
                  value={values.contactEmail}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Contact Phone (Optional)"
                  name="contactPhone"
                  value={values.contactPhone}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="LinkedIn URL (Optional)"
                  name="linkedIn"
                  value={values.linkedIn}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/in/username"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="GitHub URL (Optional)"
                  name="github"
                  value={values.github}
                  onChange={handleChange}
                  placeholder="https://github.com/username"
                />
              </Grid>

              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                  <Button
                    variant="outlined"
                    onClick={() => {
                      setIsEditing(false)
                      if (portfolio) {
                        setValues({
                          bio: portfolio.bio || '',
                          skills: portfolio.skills || '',
                          contactEmail: portfolio.contactEmail || user?.email || '',
                          contactPhone: portfolio.contactPhone || '',
                          linkedIn: portfolio.linkedIn || '',
                          github: portfolio.github || ''
                        })
                      }
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={<SaveIcon />}
                  >
                    {portfolio ? 'Update Portfolio' : 'Create Portfolio'}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper elevation={3} sx={{ p: 4 }}>
              <Typography variant="h5" gutterBottom fontWeight="bold">
                About Me
              </Typography>
              <Typography variant="body1" sx={{ mt: 2, mb: 4, whiteSpace: 'pre-wrap' }}>
                {portfolio?.bio || 'No bio available'}
              </Typography>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom fontWeight="bold">
                Skills
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                {skillsArray.length > 0 ? (
                  skillsArray.map((skill, index) => (
                    <Chip key={index} label={skill} color="primary" variant="outlined" />
                  ))
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    No skills added yet
                  </Typography>
                )}
              </Box>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom fontWeight="bold">
                Contact Information
              </Typography>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                {portfolio?.contactEmail && (
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">
                      Email: {portfolio.contactEmail}
                    </Typography>
                  </Grid>
                )}
                {portfolio?.contactPhone && (
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">
                      Phone: {portfolio.contactPhone}
                    </Typography>
                  </Grid>
                )}
                {portfolio?.linkedIn && (
                  <Grid item xs={12}>
                    <Typography variant="body2">
                      <a href={portfolio.linkedIn} target="_blank" rel="noopener noreferrer">
                        LinkedIn Profile
                      </a>
                    </Typography>
                  </Grid>
                )}
                {portfolio?.github && (
                  <Grid item xs={12}>
                    <Typography variant="body2">
                      <a href={portfolio.github} target="_blank" rel="noopener noreferrer">
                        GitHub Profile
                      </a>
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Portfolio Status
              </Typography>
              <Chip
                label={portfolio?.status || 'pending'}
                color={portfolio?.status === 'approved' ? 'success' : 'warning'}
                sx={{ mt: 2 }}
              />
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                Created: {portfolio ? new Date(portfolio.createdAt).toLocaleDateString() : 'N/A'}
              </Typography>
            </Paper>

            <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Featured Projects
              </Typography>
              {userProjects.length > 0 ? (
                <Box sx={{ mt: 2 }}>
                  {userProjects.slice(0, 3).map((project) => (
                    <Card
                      key={project.id}
                      elevation={1}
                      sx={{ mb: 2, cursor: 'pointer' }}
                      onClick={() => navigate(`/projects/${project.id}`)}
                    >
                      <CardContent>
                        <Typography variant="subtitle2" fontWeight="bold">
                          {project.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {project.status}
                        </Typography>
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                  No projects yet
                </Typography>
              )}
            </Paper>
          </Grid>
        </Grid>
      )}
    </Container>
  )
}

export default Portfolio

