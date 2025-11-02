import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Card,
  CardContent
} from '@mui/material'
import { School as SchoolIcon } from '@mui/icons-material'
import { useAuth } from '../contexts/AuthContext'
import { useFormValidation } from '../hooks/useFormValidation'

const Login = () => {
  const navigate = useNavigate()
  const { login, isAuthenticated } = useAuth()
  const [loginError, setLoginError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const validationRules = {
    email: [
      (v) => !!v || 'Email is required',
      (v) => /.+@.+\..+/.test(v) || 'Email must be valid'
    ],
    password: [
      (v) => !!v || 'Password is required',
      (v) => (v && v.length >= 6) || 'Password must be at least 6 characters'
    ]
  }

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll
  } = useFormValidation(
    { email: '', password: '' },
    validationRules
  )

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/')
    }
  }, [isAuthenticated, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoginError('')

    const trimmedEmail = values.email.trim()
    const trimmedPassword = values.password.trim()

    if (!trimmedEmail) {
      setLoginError('Email is required')
      return
    }

    if (!trimmedPassword) {
      setLoginError('Password is required')
      return
    }

    if (!/.+@.+\..+/.test(trimmedEmail)) {
      setLoginError('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    
    try {
      const result = login(trimmedEmail, trimmedPassword)
      console.log('Login result:', result)

      setTimeout(() => {
        setIsLoading(false)
        if (result && result.success) {
          const targetRoute = result.user?.role === 'admin' ? '/admin' : '/student'
          console.log('Login successful, navigating to:', targetRoute)
          navigate(targetRoute, { replace: true })
        } else {
          setLoginError(result?.error || 'Invalid email or password. Please check your credentials.')
        }
      }, 300)
    } catch (error) {
      console.error('Login error:', error)
      setIsLoading(false)
      setLoginError('An error occurred during login. Please try again.')
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: 2
      }}
    >
      <Container maxWidth="sm">
        <Card elevation={24} sx={{ borderRadius: 3, overflow: 'hidden' }}>
          <Box
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              p: 3,
              textAlign: 'center'
            }}
          >
            <SchoolIcon sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h4" component="h1" gutterBottom>
              Student Portfolio Platform
            </Typography>
            <Typography variant="body1">
              Sign in to continue
            </Typography>
          </Box>

          <CardContent sx={{ p: 4 }}>
            <form onSubmit={handleSubmit}>
              {loginError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {loginError}
                </Alert>
              )}

              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email && !!errors.email}
                helperText={touched.email && errors.email}
                margin="normal"
                autoComplete="email"
              />

              <TextField
                fullWidth
                label="Password"
                name="password"
                type="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.password && !!errors.password}
                helperText={touched.password && errors.password}
                margin="normal"
                autoComplete="current-password"
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 3, mb: 2 }}
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}

export default Login
