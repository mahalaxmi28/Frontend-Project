import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Container, Typography, Box } from '@mui/material'
import { useAuth } from '../contexts/AuthContext'

const Dashboard = () => {
  const navigate = useNavigate()
  const { user, isAdmin, isStudent } = useAuth()

  useEffect(() => {
    if (isAdmin) {
      navigate('/admin', { replace: true })
    } else if (isStudent) {
      navigate('/student', { replace: true })
    }
  }, [isAdmin, isStudent, navigate])

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome, {user?.name}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Redirecting to your dashboard...
        </Typography>
      </Box>
    </Container>
  )
}

export default Dashboard

