import { Container, Grid, Paper, Typography, Box, Card, CardContent, Button, LinearProgress } from '@mui/material'
import { Add as AddIcon, Work as WorkIcon, TrendingUp as TrendingUpIcon, Folder as FolderIcon } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useProjects } from '../contexts/ProjectContext'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const StudentDashboard = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { projects, portfolios, getProjectsByUserId, getProjectStats } = useProjects()

  const studentProjects = getProjectsByUserId(user?.id)
  const stats = getProjectStats()
  const portfolio = portfolios.find(p => p.userId === user?.id)

  const projectData = [
    { name: 'Completed', value: studentProjects.filter(p => p.status === 'completed').length },
    { name: 'In Progress', value: studentProjects.filter(p => p.status === 'in-progress').length },
    { name: 'Pending', value: studentProjects.filter(p => p.status === 'pending').length }
  ]

  const averageProgress =
    studentProjects.length > 0
      ? Math.round(
          studentProjects.reduce((sum, p) => sum + (p.progress || 0), 0) /
            studentProjects.length
        )
      : 0

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          Welcome back, {user?.name}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your projects and portfolio
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3} sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <WorkIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    {studentProjects.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Projects
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3} sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <TrendingUpIcon color="success" sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    {averageProgress}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Avg. Progress
                  </Typography>
                </Box>
              </Box>
              <LinearProgress
                variant="determinate"
                value={averageProgress}
                sx={{ mt: 1, height: 8, borderRadius: 4 }}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3} sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <FolderIcon color="secondary" sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    {portfolio ? 'Active' : 'None'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Portfolio Status
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3} sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <WorkIcon color="warning" sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    {studentProjects.filter(p => p.status === 'completed').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Completed
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Project Status Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={projectData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#1976d2" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Quick Actions
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => navigate('/projects/add')}
                fullWidth
              >
                Add New Project
              </Button>
              <Button
                variant="outlined"
                startIcon={<FolderIcon />}
                onClick={() => navigate('/portfolio')}
                fullWidth
              >
                Manage Portfolio
              </Button>
              <Button
                variant="outlined"
                startIcon={<WorkIcon />}
                onClick={() => navigate('/projects')}
                fullWidth
              >
                View All Projects
              </Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" fontWeight="bold">
                Recent Projects
              </Typography>
              <Button onClick={() => navigate('/projects')} size="small">
                View All
              </Button>
            </Box>
            {studentProjects.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="body1" color="text.secondary" gutterBottom>
                  No projects yet
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => navigate('/projects/add')}
                  sx={{ mt: 2 }}
                >
                  Create Your First Project
                </Button>
              </Box>
            ) : (
              <Grid container spacing={2}>
                {studentProjects.slice(0, 3).map((project) => (
                  <Grid item xs={12} sm={6} md={4} key={project.id}>
                    <Card
                      elevation={2}
                      sx={{
                        cursor: 'pointer',
                        '&:hover': { boxShadow: 6 },
                        transition: 'box-shadow 0.3s'
                      }}
                      onClick={() => navigate(`/projects/${project.id}`)}
                    >
                      <CardContent>
                        <Typography variant="h6" gutterBottom noWrap>
                          {project.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          {project.description?.substring(0, 100)}...
                        </Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                          <Typography variant="caption" color="text.secondary">
                            Progress: {project.progress || 0}%
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              px: 1,
                              py: 0.5,
                              borderRadius: 1,
                              bgcolor:
                                project.status === 'completed'
                                  ? 'success.light'
                                  : project.status === 'in-progress'
                                  ? 'info.light'
                                  : 'warning.light',
                              color: 'white'
                            }}
                          >
                            {project.status}
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={project.progress || 0}
                          sx={{ mt: 1, height: 6, borderRadius: 3 }}
                        />
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}

export default StudentDashboard

