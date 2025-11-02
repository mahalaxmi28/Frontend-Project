import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Badge,
  Box,
  useTheme,
  useMediaQuery
} from '@mui/material'
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Work as WorkIcon,
  Folder as FolderIcon,
  Person as PersonIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
  ExitToApp as ExitToAppIcon,
  AdminPanelSettings as AdminIcon
} from '@mui/icons-material'
import { useAuth } from '../contexts/AuthContext'
import { useProjects } from '../contexts/ProjectContext'

const Navigation = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout, toggleTheme, theme, isAdmin, isStudent } = useAuth()
  const { getProjectStats } = useProjects()
  const [anchorEl, setAnchorEl] = useState(null)
  const themeMUI = useTheme()
  const isMobile = useMediaQuery(themeMUI.breakpoints.down('md'))
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const stats = getProjectStats()

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
    handleMenuClose()
  }

  const navItems = [
    {
      label: 'Dashboard',
      path: '/',
      icon: <DashboardIcon />
    },
    ...(isStudent
      ? [
          {
            label: 'My Projects',
            path: '/projects',
            icon: <WorkIcon />
          },
          {
            label: 'My Portfolio',
            path: '/portfolio',
            icon: <FolderIcon />
          }
        ]
      : []),
    ...(isAdmin
      ? [
          {
            label: 'All Projects',
            path: '/admin/projects',
            icon: <WorkIcon />
          },
          {
            label: 'Portfolios',
            path: '/admin/portfolios',
            icon: <FolderIcon />
          }
        ]
      : [])
  ]

  return (
    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar>
        {isMobile && (
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
        )}

        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: { xs: 0, md: 1 }, mr: 2, cursor: 'pointer' }}
          onClick={() => navigate('/')}
        >
          Portfolio Platform
        </Typography>

        {!isMobile && (
          <Box sx={{ display: 'flex', gap: 1, flexGrow: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.path}
                component={Link}
                to={item.path}
                startIcon={item.icon}
                color="inherit"
                sx={{
                  backgroundColor:
                    location.pathname === item.path
                      ? 'rgba(255, 255, 255, 0.1)'
                      : 'transparent'
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton color="inherit" onClick={toggleTheme}>
            {theme === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>

          {user && (
            <>
              <IconButton color="inherit" onClick={handleMenuOpen}>
                <Badge badgeContent={stats.total} color="secondary">
                  <Avatar
                    sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </Avatar>
                </Badge>
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
              >
                <MenuItem disabled>
                  <Box>
                    <Typography variant="body2" fontWeight="bold">
                      {user.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {user.email}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {user.role === 'admin' && (
                        <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                          <AdminIcon fontSize="small" />
                          Admin
                        </Box>
                      )}
                    </Typography>
                  </Box>
                </MenuItem>
                <MenuItem component={Link} to="/profile" onClick={handleMenuClose}>
                  <PersonIcon sx={{ mr: 1 }} />
                  Profile
                </MenuItem>
                <MenuItem onClick={handleLogout}>
                  <ExitToAppIcon sx={{ mr: 1 }} />
                  Logout
                </MenuItem>
              </Menu>
            </>
          )}
        </Box>
      </Toolbar>

      {isMobile && mobileMenuOpen && (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            p: 2,
            backgroundColor: 'background.paper',
            borderTop: '1px solid',
            borderColor: 'divider'
          }}
        >
          {navItems.map((item) => (
            <Button
              key={item.path}
              component={Link}
              to={item.path}
              startIcon={item.icon}
              fullWidth
              variant={location.pathname === item.path ? 'contained' : 'text'}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Button>
          ))}
        </Box>
      )}
    </AppBar>
  )
}

export default Navigation

