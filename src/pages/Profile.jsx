import { useState } from 'react'
import {
  Container,
  Paper,
  Typography,
  Box,
  Avatar,
  Grid,
  TextField,
  Button,
  Card,
  CardContent,
  Divider,
  Chip
} from '@mui/material'
import { Save as SaveIcon } from '@mui/icons-material'
import { useAuth } from '../contexts/AuthContext'
import { useProjects } from '../contexts/ProjectContext'
import { toast } from 'react-toastify'

const Profile = () => {
  const { user, updateUser } = useAuth()
  const { getProjectsByUserId, portfolios, getPortfolioByUserId } = useProjects()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  })

  const userProjects = getProjectsByUserId(user?.id)
  const portfolio = getPortfolioByUserId(user?.id)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    updateUser(formData)
    setIsEditing(false)
    toast.success('Profile updated successfully!')
  }

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || ''
    })
    setIsEditing(false)
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ mb: 4 }}>
        My Profile
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
            <Avatar
              sx={{
                width: 120,
                height: 120,
                mx: 'auto',
                mb: 2,
                bgcolor: 'primary.main',
                fontSize: '3rem'
              }}
            >
              {user?.name?.charAt(0).toUpperCase()}
            </Avatar>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              {user?.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {user?.email}
            </Typography>
            <Chip
              label={user?.role === 'admin' ? 'Admin' : 'Student'}
              color={user?.role === 'admin' ? 'primary' : 'secondary'}
              sx={{ mt: 2 }}
            />
          </Paper>

          <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Quick Stats
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Total Projects
              </Typography>
              <Typography variant="h5" fontWeight="bold">
                {userProjects.length}
              </Typography>
            </Box>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Portfolio Status
              </Typography>
              <Typography variant="h5" fontWeight="bold">
                {portfolio ? portfolio.status : 'Not Created'}
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">
                Completed Projects
              </Typography>
              <Typography variant="h5" fontWeight="bold">
                {userProjects.filter(p => p.status === 'completed').length}
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" fontWeight="bold">
                Profile Information
              </Typography>
              {!isEditing && (
                <Button
                  variant="outlined"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </Button>
              )}
            </Box>

            {isEditing ? (
              <form onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled
                      helperText="Email cannot be changed"
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                      <Button variant="outlined" onClick={handleCancel}>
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
            ) : (
              <Box>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">
                      Full Name
                    </Typography>
                    <Typography variant="h6" sx={{ mt: 0.5 }}>
                      {user?.name}
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="h6" sx={{ mt: 0.5 }}>
                      {user?.email}
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">
                      Role
                    </Typography>
                    <Typography variant="h6" sx={{ mt: 0.5 }}>
                      {user?.role === 'admin' ? 'Administrator' : 'Student'}
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            )}
          </Paper>

          {portfolio && (
            <Paper elevation={3} sx={{ p: 4, mt: 3 }}>
              <Typography variant="h5" gutterBottom fontWeight="bold">
                Portfolio Overview
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {portfolio.bio?.substring(0, 200)}
                {portfolio.bio && portfolio.bio.length > 200 ? '...' : ''}
              </Typography>
              <Button
                variant="outlined"
                onClick={() => window.location.href = '/portfolio'}
              >
                View Full Portfolio
              </Button>
            </Paper>
          )}
        </Grid>
      </Grid>
    </Container>
  )
}

export default Profile

