"use client"
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  Box,
  Container,
  Card,
  Avatar,
  Typography,
  Button,
  Divider,
  TextField,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import SaveIcon from '@mui/icons-material/Save'
import CancelIcon from '@mui/icons-material/Cancel'
import LogoutIcon from '@mui/icons-material/Logout'
import VerifiedIcon from '@mui/icons-material/Verified'
import ShieldIcon from '@mui/icons-material/Shield'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import { useAuth } from '@/lib/useAuth'

export default function ProfilePage() {
  const router = useRouter()
  const { user, loading: authLoading, logout } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
  })
  const [logoutDialog, setLogoutDialog] = useState(false)

  useEffect(() => {
    if (user) {
      setEditData({
        name: user.name || '',
        email: user.email || '',
        address: user.address || '',
        phone: user.phone || '',
      })
    }
  }, [user])

  const handleEdit = () => {
    setIsEditing(true)
  }

  const handleSave = () => {
    // In a real app, this would call an API to update the profile
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
    if (user) {
      setEditData({
        name: user.name || '',
        email: user.email || '',
        address: user.address || '',
        phone: user.phone || '',
      })
    }
  }

  const handleLogout = async () => {
    await logout()
    router.push('/login')
  }

  if (authLoading) {
    return (
      <Box sx={{ pb: 12, textAlign: 'center', pt: 4 }}>
        <Typography sx={{ fontFamily: 'Be Vietnam Pro, sans-serif' }}>Loading profile...</Typography>
      </Box>
    )
  }

  if (!user) {
    return (
      <Box sx={{ pb: 12, pt: 4 }}>
        <Container maxWidth="sm">
          <Card sx={{ p: 3, textAlign: 'center', borderRadius: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', border: '1px solid #ffe9e7' }}>
            <Typography variant="h6" sx={{ mb: 2, fontFamily: 'Be Vietnam Pro, sans-serif', fontWeight: 700, color: '#2a1615' }}>
              Not signed in
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: '#5e3f3c', fontFamily: 'Be Vietnam Pro, sans-serif' }}>
              Please verify your identity to view and update your profile.
            </Typography>
            <Button
              fullWidth
              variant="contained"
              onClick={() => router.push('/verify')}
              sx={{
                backgroundColor: '#b7001a',
                '&:hover': { backgroundColor: '#8b0010' },
                fontFamily: 'Be Vietnam Pro, sans-serif',
                fontWeight: 700,
              }}
            >
              Verify Identity
            </Button>
          </Card>
        </Container>
      </Box>
    )
  }

  const getInitial = (name: string) => {
    return name ? name.charAt(0).toUpperCase() : 'U'
  }

  return (
    <Box sx={{ pb: 12, bgcolor: '#fff8f7', minHeight: '100vh', pt: 2 }}>
      <Container maxWidth="sm">
        {/* Profile Header */}
        <Box
          sx={{
            p: 3,
            textAlign: 'center',
            background: 'linear-gradient(135deg, #b7001a 0%, #8b0010 100%)',
            color: 'white',
            borderRadius: '12px',
            mb: 3,
            position: 'relative',
          }}
        >
          <Box sx={{ position: 'absolute', top: 16, right: 16 }}>
            <VerifiedIcon sx={{ fontSize: '1.5rem', color: '#005f90' }} />
          </Box>

          <Avatar
            sx={{
              width: 100,
              height: 100,
              bgcolor: 'rgba(255,255,255,0.3)',
              margin: '0 auto 1rem',
              fontSize: '2.5rem',
              fontWeight: 'bold',
              border: '3px solid rgba(255,255,255,0.5)',
            }}
          >
            {getInitial(user.name || 'User')}
          </Avatar>

          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 0.5 }}>
            {user.name || 'User Profile'}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            Ward {user.ward_number || 'N/A'}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mt: 2 }}>
            <ShieldIcon sx={{ fontSize: '0.9rem' }} />
            <Typography variant="caption">
              {user.approved ? 'Verified' : 'Pending Verification'}
            </Typography>
          </Box>
        </Box>

        {/* Profile Information */}
        <Card sx={{ mb: 3, overflow: 'hidden', borderRadius: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', border: '1px solid #ffe9e7' }}>
          <Box sx={{ p: 3 }}>
            {/* Name */}
            <Box sx={{ mb: 3 }}>
              <Typography
                variant="caption"
                sx={{ color: '#5e3f3c', fontWeight: 700, display: 'block', mb: 0.5, fontFamily: 'Be Vietnam Pro, sans-serif' }}
              >
                FULL NAME
              </Typography>
              {isEditing ? (
                <TextField
                  fullWidth
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#fff0ef',
                      borderRadius: '16px',
                      '& fieldset': { borderColor: '#ffe9e7' },
                      '&:hover fieldset': { borderColor: '#ffe9e7' },
                      '&.Mui-focused fieldset': { borderColor: '#b7001a' },
                    },
                  }}
                />
              ) : (
                <Typography variant="body1" sx={{ fontWeight: 700, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#2a1615' }}>
                  {user.name}
                </Typography>
              )}
            </Box>

            <Divider sx={{ my: 2, borderColor: '#ffe9e7' }} />

            {/* Ward */}
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                <LocationOnIcon sx={{ fontSize: '0.9rem', color: '#b7001a' }} />
                <Typography variant="caption" sx={{ color: '#5e3f3c', fontWeight: 700, fontFamily: 'Be Vietnam Pro, sans-serif' }}>
                  WARD
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ fontWeight: 700, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#2a1615' }}>
                Ward {user.ward_number}
              </Typography>
            </Box>

            <Divider sx={{ my: 2, borderColor: '#ffe9e7' }} />

            {/* Email */}
            <Box sx={{ mb: 3 }}>
              <Typography
                variant="caption"
                sx={{ color: '#5e3f3c', fontWeight: 700, display: 'block', mb: 0.5, fontFamily: 'Be Vietnam Pro, sans-serif' }}
              >
                EMAIL
              </Typography>
              {isEditing ? (
                <TextField
                  fullWidth
                  type="email"
                  value={editData.email}
                  onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#fff0ef',
                      borderRadius: '16px',
                      '& fieldset': { borderColor: '#ffe9e7' },
                      '&:hover fieldset': { borderColor: '#ffe9e7' },
                      '&.Mui-focused fieldset': { borderColor: '#b7001a' },
                    },
                  }}
                />
              ) : (
                <Typography variant="body1" sx={{ fontFamily: 'Be Vietnam Pro, sans-serif', color: '#2a1615' }}>
                  {user.email || 'Not provided'}
                </Typography>
              )}
            </Box>

            <Divider sx={{ my: 2, borderColor: '#ffe9e7' }} />

            {/* Phone */}
            <Box sx={{ mb: 3 }}>
              <Typography
                variant="caption"
                sx={{ color: '#5e3f3c', fontWeight: 700, display: 'block', mb: 0.5, fontFamily: 'Be Vietnam Pro, sans-serif' }}
              >
                PHONE
              </Typography>
              {isEditing ? (
                <TextField
                  fullWidth
                  value={editData.phone}
                  onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#fff0ef',
                      borderRadius: '16px',
                      '& fieldset': { borderColor: '#ffe9e7' },
                      '&:hover fieldset': { borderColor: '#ffe9e7' },
                      '&.Mui-focused fieldset': { borderColor: '#b7001a' },
                    },
                  }}
                />
              ) : (
                <Typography variant="body1" sx={{ fontFamily: 'Be Vietnam Pro, sans-serif', color: '#2a1615' }}>
                  {user.phone || 'Not provided'}
                </Typography>
              )}
            </Box>

            <Divider sx={{ my: 2, borderColor: '#ffe9e7' }} />

            {/* Address */}
            <Box>
              <Typography
                variant="caption"
                sx={{ color: '#5e3f3c', fontWeight: 700, display: 'block', mb: 0.5, fontFamily: 'Be Vietnam Pro, sans-serif' }}
              >
                ADDRESS
              </Typography>
              {isEditing ? (
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  value={editData.address}
                  onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#fff0ef',
                      borderRadius: '16px',
                      '& fieldset': { borderColor: '#ffe9e7' },
                      '&:hover fieldset': { borderColor: '#ffe9e7' },
                      '&.Mui-focused fieldset': { borderColor: '#b7001a' },
                    },
                  }}
                />
              ) : (
                <Typography variant="body2" sx={{ color: '#5e3f3c', fontFamily: 'Be Vietnam Pro, sans-serif' }}>
                  {user.address || 'Not provided'}
                </Typography>
              )}
            </Box>
          </Box>

          {/* Status Badge */}
          {user.approved && (
            <Box
              sx={{
                p: 2,
                background: 'linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)',
                borderTop: '1px solid #ffe9e7',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <VerifiedIcon sx={{ color: '#005f90', fontSize: '1.2rem' }} />
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#005f90', fontFamily: 'Be Vietnam Pro, sans-serif' }}>
                  Identity Verified
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ color: '#005f90', display: 'block', mt: 0.5, fontFamily: 'Be Vietnam Pro, sans-serif' }}>
                Your profile is verified and active
              </Typography>
            </Box>
          )}
        </Card>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
          {isEditing ? (
            <>
              <Button
                fullWidth
                variant="contained"
                startIcon={<SaveIcon />}
                onClick={handleSave}
                sx={{
                  backgroundColor: '#b7001a',
                  '&:hover': { backgroundColor: '#8b0010' },
                  textTransform: 'none',
                  fontWeight: 700,
                  fontFamily: 'Be Vietnam Pro, sans-serif',
                }}
              >
                Save Changes
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<CancelIcon />}
                onClick={handleCancel}
                sx={{
                  textTransform: 'none',
                  fontWeight: 700,
                  borderColor: '#ffe9e7',
                  color: '#5e3f3c',
                  fontFamily: 'Be Vietnam Pro, sans-serif',
                }}
              >
                Cancel
              </Button>
            </>
          ) : (
            <>
              <Button
                fullWidth
                variant="contained"
                startIcon={<EditIcon />}
                onClick={handleEdit}
                sx={{
                  backgroundColor: '#b7001a',
                  '&:hover': { backgroundColor: '#8b0010' },
                  textTransform: 'none',
                  fontWeight: 700,
                  fontFamily: 'Be Vietnam Pro, sans-serif',
                }}
              >
                Edit Profile
              </Button>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => router.push('/verify')}
                sx={{
                  textTransform: 'none',
                  fontWeight: 700,
                  borderColor: '#ffe9e7',
                  color: '#b7001a',
                  fontFamily: 'Be Vietnam Pro, sans-serif',
                  '&:hover': { bgcolor: '#fff8f7', borderColor: '#b7001a' },
                }}
              >
                Update Verification
              </Button>
            </>
          )}

          <Button
            fullWidth
            variant="outlined"
            startIcon={<LogoutIcon />}
            onClick={() => setLogoutDialog(true)}
            sx={{
              textTransform: 'none',
              fontWeight: 700,
              borderColor: '#ffe9e7',
              color: '#5e3f3c',
              fontFamily: 'Be Vietnam Pro, sans-serif',
              '&:hover': { bgcolor: '#fff8f7', borderColor: '#ffe9e7' },
            }}
          >
            Logout
          </Button>
        </Box>

        {/* Logout Confirmation Dialog */}
        <Dialog open={logoutDialog} onClose={() => setLogoutDialog(false)}>
          <DialogTitle>Confirm Logout</DialogTitle>
          <DialogContent>
            <Typography>Are you sure you want to logout?</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setLogoutDialog(false)}>Cancel</Button>
            <Button onClick={async () => {
              await logout()
              router.push('/login')
            }} variant="contained" color="error">
              Logout
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  )
}
