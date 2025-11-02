import { useState } from 'react'
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  TextField,
  InputAdornment,
  Button,
  Chip,
  MenuItem,
  Select,
  FormControl,
  InputLabel
} from '@mui/material'
import {
  Search as SearchIcon,
  Visibility as ViewIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { useProjects } from '../contexts/ProjectContext'
import { toast } from 'react-toastify'

const AdminPortfolios = () => {
  const navigate = useNavigate()
  const { portfolios, projects, updatePortfolio } = useProjects()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  // Filter out portfolios from deleted John Student account
  const validPortfolios = portfolios.filter(p => 
    p.userName !== 'John Student' && 
    p.contactEmail !== 'student@example.com' &&
    !p.contactEmail?.includes('student@example.com')
  )
  
  const filteredPortfolios = validPortfolios.filter((portfolio) => {
    const matchesSearch =
      portfolio.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      portfolio.bio?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      portfolio.skills?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || portfolio.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleApprove = (portfolioId) => {
    updatePortfolio(portfolioId, { status: 'approved' })
    toast.success('Portfolio approved successfully!')
  }

  const handleReject = (portfolioId) => {
    updatePortfolio(portfolioId, { status: 'rejected' })
    toast.success('Portfolio rejected')
  }

  const getUserProjectsCount = (userId) => {
    // Filter out projects from deleted John Student account
    const validProjects = projects.filter(p => 
      p.userName !== 'John Student' && 
      p.userId !== '2'
    )
    return validProjects.filter(p => p.userId === userId).length
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          Student Portfolios
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Review and manage student portfolio submissions
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Search portfolios by student name, bio, or skills..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
          sx={{ flex: 1 }}
        />
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Filter by Status</InputLabel>
          <Select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            label="Filter by Status"
          >
            <MenuItem value="all">All Status</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="approved">Approved</MenuItem>
            <MenuItem value="rejected">Rejected</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {filteredPortfolios.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            No portfolios found
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredPortfolios.map((portfolio) => {
            const projectsCount = getUserProjectsCount(portfolio.userId)
            const skillsArray = portfolio.skills ? portfolio.skills.split(',').slice(0, 5).map(s => s.trim()) : []

            return (
              <Grid item xs={12} md={6} key={portfolio.id}>
                <Card
                  elevation={3}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                      <Box>
                        <Typography variant="h6" gutterBottom fontWeight="bold">
                          {portfolio.userName || 'Unknown Student'}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {portfolio.contactEmail || 'No email'}
                        </Typography>
                      </Box>
                      <Chip
                        label={portfolio.status}
                        color={
                          portfolio.status === 'approved'
                            ? 'success'
                            : portfolio.status === 'rejected'
                            ? 'error'
                            : 'warning'
                        }
                        size="small"
                      />
                    </Box>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 2, minHeight: 60 }}
                    >
                      {portfolio.bio?.substring(0, 150)}
                      {portfolio.bio && portfolio.bio.length > 150 ? '...' : ''}
                    </Typography>

                    {skillsArray.length > 0 && (
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                          Skills:
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {skillsArray.map((skill, index) => (
                            <Chip
                              key={index}
                              label={skill}
                              size="small"
                              variant="outlined"
                              color="primary"
                            />
                          ))}
                          {portfolio.skills && portfolio.skills.split(',').length > 5 && (
                            <Chip
                              label={`+${portfolio.skills.split(',').length - 5} more`}
                              size="small"
                              variant="outlined"
                            />
                          )}
                        </Box>
                      </Box>
                    )}

                    <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Projects:</strong> {projectsCount}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Created:</strong> {new Date(portfolio.createdAt).toLocaleDateString()}
                      </Typography>
                    </Box>

                    {portfolio.linkedIn && (
                      <Typography variant="body2" color="primary" sx={{ mb: 1 }}>
                        <a href={portfolio.linkedIn} target="_blank" rel="noopener noreferrer">
                          LinkedIn Profile
                        </a>
                      </Typography>
                    )}
                    {portfolio.github && (
                      <Typography variant="body2" color="primary">
                        <a href={portfolio.github} target="_blank" rel="noopener noreferrer">
                          GitHub Profile
                        </a>
                      </Typography>
                    )}
                  </CardContent>

                  <Box sx={{ p: 2, pt: 0, display: 'flex', gap: 1 }}>
                    {portfolio.status === 'pending' && (
                      <>
                        <Button
                          fullWidth
                          variant="contained"
                          color="success"
                          startIcon={<CheckIcon />}
                          onClick={() => handleApprove(portfolio.id)}
                        >
                          Approve
                        </Button>
                        <Button
                          fullWidth
                          variant="outlined"
                          color="error"
                          startIcon={<CancelIcon />}
                          onClick={() => handleReject(portfolio.id)}
                        >
                          Reject
                        </Button>
                      </>
                    )}
                    <Button
                      fullWidth
                      variant={portfolio.status !== 'pending' ? 'contained' : 'outlined'}
                      startIcon={<ViewIcon />}
                      onClick={() => navigate(`/portfolio?userId=${portfolio.userId}`)}
                    >
                      View Details
                    </Button>
                  </Box>
                </Card>
              </Grid>
            )
          })}
        </Grid>
      )}

      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Total Portfolios: {validPortfolios.length} | Showing: {filteredPortfolios.length}
        </Typography>
      </Box>
    </Container>
  )
}

export default AdminPortfolios

