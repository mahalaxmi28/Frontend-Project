import { Container, Grid, Paper, Typography, Box, Card, CardContent, Button } from '@mui/material'
import {
  People as PeopleIcon,
  Work as WorkIcon,
  Folder as FolderIcon,
  RateReview as ReviewIcon
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useProjects } from '../contexts/ProjectContext'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

const AdminDashboard = () => {
  const navigate = useNavigate()
  const { projects, portfolios, feedback, getProjectStats } = useProjects()

  // Filter out data from deleted John Student account
  const validProjects = projects.filter(p => 
    p.userName !== 'John Student' && 
    p.userId !== '2' // Old John Student user ID
  )
  const validPortfolios = portfolios.filter(p => 
    p.userName !== 'John Student' && 
    p.contactEmail !== 'student@example.com' &&
    !p.contactEmail?.includes('student@example.com') &&
    p.userId !== '2' // Old John Student user ID
  )
  
  // Recalculate stats with filtered projects
  const stats = {
    total: validProjects.length,
    inProgress: validProjects.filter(p => p.status === 'in-progress').length,
    completed: validProjects.filter(p => p.status === 'completed').length,
    pending: validProjects.filter(p => p.status === 'pending').length
  }

  const pieData = [
    { name: 'In Progress', value: stats.inProgress, color: '#1976d2' },
    { name: 'Completed', value: stats.completed, color: '#4caf50' },
    { name: 'Pending', value: stats.pending, color: '#ff9800' }
  ]

  const pendingPortfolios = validPortfolios.filter(p => p.status === 'pending').length
  const approvedPortfolios = validPortfolios.filter(p => p.status === 'approved').length

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Overview of all projects and portfolios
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
                    {stats.total}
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
                <FolderIcon color="secondary" sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    {validPortfolios.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Portfolios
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
                <ReviewIcon color="warning" sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    {pendingPortfolios}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pending Reviews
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
                <PeopleIcon color="success" sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    {feedback.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Feedback
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Project Status Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Quick Actions
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
              <Button
                variant="contained"
                startIcon={<WorkIcon />}
                onClick={() => navigate('/admin/projects')}
                fullWidth
              >
                Manage Projects
              </Button>
              <Button
                variant="outlined"
                startIcon={<FolderIcon />}
                onClick={() => navigate('/admin/portfolios')}
                fullWidth
              >
                Review Portfolios
              </Button>
            </Box>

            <Box sx={{ mt: 4 }}>
              <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                Status Summary
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Completed</Typography>
                  <Typography variant="body2" fontWeight="bold">
                    {stats.completed}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">In Progress</Typography>
                  <Typography variant="body2" fontWeight="bold">
                    {stats.inProgress}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Pending</Typography>
                  <Typography variant="body2" fontWeight="bold">
                    {stats.pending}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Approved Portfolios</Typography>
                  <Typography variant="body2" fontWeight="bold">
                    {approvedPortfolios}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" fontWeight="bold">
                Recent Projects
              </Typography>
              <Button onClick={() => navigate('/admin/projects')} size="small">
                View All
              </Button>
            </Box>
            {validProjects.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="body1" color="text.secondary">
                  No projects to display
                </Typography>
              </Box>
            ) : (
              <Grid container spacing={2}>
                {validProjects.slice(0, 4).map((project) => (
                  <Grid item xs={12} sm={6} md={3} key={project.id}>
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
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          {project.description?.substring(0, 80)}...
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

export default AdminDashboard

