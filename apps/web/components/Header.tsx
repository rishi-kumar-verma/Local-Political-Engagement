"use client"
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Select,
  MenuItem,
  Typography,
  Menu,
  Avatar,
  ListItemIcon,
  Divider,
  CircularProgress,
} from '@mui/material'
import LogoutIcon from '@mui/icons-material/Logout'
import PersonIcon from '@mui/icons-material/Person'
import SettingsIcon from '@mui/icons-material/Settings'
import { useAuth } from '../lib/useAuth'
import { useT } from '../lib/i18n'
import { useState } from 'react'

export default function Header() {
  const { user, loading, isAuthenticated, logout } = useAuth()
  const router = useRouter()
  const { t, i18n } = useT()
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [loggingOut, setLoggingOut] = useState(false)

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  const handleLogout = async () => {
    setLoggingOut(true)
    handleMenuClose()
    try {
      await logout()
      router.push('/login')
    } catch (error) {
      console.error('Logout failed:', error)
      await logout()
      router.push('/login')
    } finally {
      setLoggingOut(false)
    }
  }

  const handleNavigateToProfile = () => {
    handleMenuClose()
    router.push('/profile')
  }

  const handleNavigateToSettings = () => {
    handleMenuClose()
    router.push('/settings')
  }

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          mb: 0,
          background: 'linear-gradient(135deg, #b7001a 0%, #8b0010 100%)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        }}
      >
        <Toolbar
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            py: 1,
          }}
        >
          {/* Left: Branding */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                fontSize: '1.25rem',
                color: 'white',
                textDecoration: 'none',
                cursor: 'pointer',
                fontFamily: 'Be Vietnam Pro, sans-serif',
              }}
              component={Link}
              href="/"
            >
              Citizen Voice
            </Typography>
          </Box>

          {/* Right: Language Selector & User Menu */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Select
              value={i18n.language}
              onChange={(e) => i18n.changeLanguage(e.target.value)}
              size="small"
              sx={{
                color: 'white',
                bgcolor: 'rgba(255,255,255,0.15)',
                borderRadius: '8px',
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'rgba(255,255,255,0.25)',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'rgba(255,255,255,0.4)',
                },
                '& .MuiSvgIcon-root': {
                  color: 'white',
                },
              }}
            >
              <MenuItem value="en">EN</MenuItem>
              <MenuItem value="hi">हिंदी</MenuItem>
            </Select>

            {/* User Menu */}
            {!loading && isAuthenticated && user ? (
              <>
                <Button
                  onClick={handleMenuOpen}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    backgroundColor: 'rgba(255,255,255,0.15)',
                    borderRadius: '12px',
                    padding: '6px 12px',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.25)',
                    },
                  }}
                >
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      backgroundColor: 'rgba(255,255,255,0.3)',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                    }}
                  >
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </Avatar>
                  <Typography
                    sx={{
                      color: 'white',
                      fontFamily: 'Be Vietnam Pro, sans-serif',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      maxWidth: '120px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {user?.name || 'User'}
                  </Typography>
                </Button>

                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  sx={{
                    '& .MuiPaper-root': {
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    },
                  }}
                >
                  <Box sx={{ px: 2, py: 1 }}>
                    <Typography
                      sx={{
                        fontFamily: 'Be Vietnam Pro, sans-serif',
                        fontWeight: 600,
                        color: '#2a1615',
                      }}
                    >
                      {user?.name || 'User'}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: '0.85rem',
                        color: '#5e3f3c',
                        fontFamily: 'Be Vietnam Pro, sans-serif',
                      }}
                    >
                      Ward {user?.ward_number || '-'}
                    </Typography>
                  </Box>
                  <Divider />
                  <MenuItem onClick={handleNavigateToProfile}>
                    <ListItemIcon>
                      <PersonIcon fontSize="small" sx={{ color: '#b7001a' }} />
                    </ListItemIcon>
                    <Typography sx={{ fontFamily: 'Be Vietnam Pro, sans-serif' }}>Profile</Typography>
                  </MenuItem>
                  <MenuItem onClick={handleNavigateToSettings}>
                    <ListItemIcon>
                      <SettingsIcon fontSize="small" sx={{ color: '#b7001a' }} />
                    </ListItemIcon>
                    <Typography sx={{ fontFamily: 'Be Vietnam Pro, sans-serif' }}>Settings</Typography>
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={handleLogout} disabled={loggingOut}>
                    <ListItemIcon>
                      {loggingOut ? (
                        <CircularProgress size={20} sx={{ color: '#b7001a' }} />
                      ) : (
                        <LogoutIcon fontSize="small" sx={{ color: '#b7001a' }} />
                      )}
                    </ListItemIcon>
                    <Typography sx={{ fontFamily: 'Be Vietnam Pro, sans-serif', color: '#b7001a' }}>
                      {loggingOut ? 'Logging out...' : 'Logout'}
                    </Typography>
                  </MenuItem>
                </Menu>
              </>
            ) : null}
          </Box>
        </Toolbar>
      </AppBar>
    </>
  )
}
