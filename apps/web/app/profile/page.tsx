"use client"
import { useRouter } from 'next/navigation'
import { Box, Card, Avatar, Typography, Button, Divider, Chip, Grid, IconButton } from '@mui/material'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import LogoutIcon from '@mui/icons-material/Logout'
import VerifiedIcon from '@mui/icons-material/Verified'
import { useAuth } from '@/lib/useAuth'

export default function Profile() {
  const router = useRouter()
  const { user, loading, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    router.push('/login')
  }

  const maskedAadhaar = user?.aadhaar
    ? `AADHAAR: xxxx-xxxx-${user.aadhaar.slice(-4)}`
    : 'AADHAAR: xxxx-xxxx-xxxx'

  const areaLabel = user?.address ? user.address.split(',')[1]?.trim() || user.address : 'South Zone'
  const isVerified = Boolean(user?.approved)

  if (loading) {
    return (
      <Box sx={{ pb: 12, textAlign: 'center', pt: 4, px: 2 }}>
        <Typography sx={{ fontFamily: 'Be Vietnam Pro, sans-serif' }}>Loading profile...</Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ minHeight: '100vh', pb: 12, px: { xs: 2, sm: 3 }, pt: 2, bgcolor: '#fff7f5' }}>
      <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <IconButton
          onClick={() => router.back()}
          sx={{ bgcolor: '#fff', color: '#b7001a', border: '1px solid #ffe9e7', boxShadow: '0 8px 20px rgba(183,0,26,0.08)' }}
        >
          <ArrowBackIosNewIcon fontSize="small" />
        </IconButton>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#5e3f3c' }}>
          Citizen Voice
        </Typography>
        <Avatar
          sx={{ width: 34, height: 34, bgcolor: '#fde5e4', color: '#b7001a', fontSize: '1rem', fontWeight: 700, border: '1px solid #ffe9e7' }}
        >
          {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
        </Avatar>
      </Box>

      <Card sx={{ borderRadius: '30px', p: 3, mb: 3, boxShadow: '0 16px 40px rgba(183,0,26,0.12)', border: '1px solid rgba(183, 0, 26, 0.12)', bgcolor: '#fff' }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <Avatar
            sx={{
              width: 100,
              height: 100,
              bgcolor: '#fde5e4',
              color: '#b7001a',
              fontSize: '2.25rem',
              fontWeight: 700,
              border: '6px solid rgba(183, 0, 26, 0.14)',
            }}
          >
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </Avatar>
        </Box>
        <Typography
          variant="h5"
          align="center"
          sx={{ fontWeight: 700, mb: 0.5, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#2a1615' }}
        >
          {user?.name || 'Arjun Sharma'}
        </Typography>
        <Typography
          align="center"
          variant="body2"
          sx={{ color: '#7a5b55', fontFamily: 'Be Vietnam Pro, sans-serif', mb: 1 }}
        >
          {maskedAadhaar}
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 1 }}>
          <Chip
            icon={<VerifiedIcon sx={{ color: '#0e4c7f' }} />}
            label={isVerified ? 'Verified' : 'Pending Verification'}
            sx={{
              bgcolor: isVerified ? '#e8f3ff' : '#fff4e5',
              color: isVerified ? '#0e4c7f' : '#a45c00',
              border: isVerified ? '1px solid #c7e0f4' : '1px solid #f5d5a9',
              fontWeight: 700,
              fontFamily: 'Be Vietnam Pro, sans-serif',
            }}
          />
        </Box>
      </Card>

      <Card sx={{ borderRadius: '28px', p: 3, mb: 3, boxShadow: '0 12px 30px rgba(183,0,26,0.08)', border: '1px solid #ffe9e7', bgcolor: '#fff' }}>
        <Typography sx={{ fontWeight: 700, mb: 2, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#5e3f3c' }}>
          Citizen Information
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Box sx={{ px: 1, py: 2, borderRadius: '20px', bgcolor: '#fff4f2', border: '1px solid #ffe5e3' }}>
              <Typography variant="caption" sx={{ color: '#5e3f3c', fontWeight: 700, fontFamily: 'Be Vietnam Pro, sans-serif' }}>
                Ward / Area Number
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 700, mt: 0.5, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#2a1615' }}>
                {user?.ward_number ? `Ward ${user.ward_number}, ${areaLabel}` : 'Ward 42, South Zone'}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ px: 1, py: 2, borderRadius: '20px', bgcolor: '#fff4f2', border: '1px solid #ffe5e3' }}>
              <Typography variant="caption" sx={{ color: '#5e3f3c', fontWeight: 700, fontFamily: 'Be Vietnam Pro, sans-serif' }}>
                Date of Birth
              </Typography>
              <Typography variant="body1" sx={{ fontFamily: 'Be Vietnam Pro, sans-serif', color: '#2a1615', mt: 0.5 }}>
                {user?.dob || '14 August 1992'}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ px: 1, py: 2, borderRadius: '20px', bgcolor: '#fff4f2', border: '1px solid #ffe5e3' }}>
              <Typography variant="caption" sx={{ color: '#5e3f3c', fontWeight: 700, fontFamily: 'Be Vietnam Pro, sans-serif' }}>
                Political Party Supporter
              </Typography>
              <Typography variant="body1" sx={{ fontFamily: 'Be Vietnam Pro, sans-serif', color: '#2a1615', mt: 0.5 }}>
                Not disclosed (Optional)
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Card>

      <Card sx={{ borderRadius: '28px', p: 3, mb: 3, boxShadow: '0 12px 30px rgba(183,0,26,0.08)', border: '1px solid #ffe9e7', bgcolor: '#fff' }}>
        <Typography sx={{ fontWeight: 700, mb: 2, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#5e3f3c' }}>
          App Preferences
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          {['English', 'Hindi', 'Hinglish'].map((language) => (
            <Button
              key={language}
              size="small"
              variant={language === 'English' ? 'contained' : 'outlined'}
              sx={{
                textTransform: 'none',
                borderRadius: '999px',
                px: 3,
                py: 1,
                fontWeight: 700,
                fontFamily: 'Be Vietnam Pro, sans-serif',
                ...(language === 'English'
                  ? { backgroundColor: '#b7001a', color: '#fff', '&:hover': { backgroundColor: '#8b0010' } }
                  : { borderColor: '#ffe5e3', color: '#5e3f3c', backgroundColor: '#fff7f5' }),
              }}
            >
              {language}
            </Button>
          ))}
        </Box>
      </Card>

      <Card sx={{ borderRadius: '28px', p: 3, mb: 3, boxShadow: '0 12px 30px rgba(183,0,26,0.08)', border: '1px solid #ffe9e7', bgcolor: '#fff' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography sx={{ fontWeight: 700, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#5e3f3c' }}>
            Previously Rated
          </Typography>
          <Button
            size="small"
            sx={{
              textTransform: 'none',
              color: '#b7001a',
              fontWeight: 700,
              fontFamily: 'Be Vietnam Pro, sans-serif',
            }}
          >
            View All
          </Button>
        </Box>

        <Box sx={{ display: 'grid', gap: 2 }}>
          <Card sx={{ borderRadius: '22px', p: 2, bgcolor: '#fff7f5', border: '1px solid #ffe9e7' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1, mb: 1 }}>
              <Chip
                label="POTHOLE FIX"
                size="small"
                sx={{
                  bgcolor: '#b7001a',
                  color: '#fff',
                  fontWeight: 700,
                  fontFamily: 'Be Vietnam Pro, sans-serif',
                }}
              />
              <Typography sx={{ fontWeight: 700, color: '#b7001a', fontFamily: 'Be Vietnam Pro, sans-serif' }}>
                5
              </Typography>
            </Box>
            <Typography sx={{ fontWeight: 700, mb: 0.75, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#2a1615' }}>
              Main Street Resurfacing
            </Typography>
            <Typography variant="caption" sx={{ color: '#7a5b55', fontFamily: 'Be Vietnam Pro, sans-serif' }}>
              Completed ahead of schedule · Rated 2 days ago
            </Typography>
          </Card>

          <Card sx={{ borderRadius: '22px', p: 2, bgcolor: '#fff7f5', border: '1px solid #ffe9e7' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1, mb: 1 }}>
              <Chip
                label="STREET LIGHTING"
                size="small"
                sx={{
                  bgcolor: '#b7001a',
                  color: '#fff',
                  fontWeight: 700,
                  fontFamily: 'Be Vietnam Pro, sans-serif',
                }}
              />
              <Typography sx={{ fontWeight: 700, color: '#b7001a', fontFamily: 'Be Vietnam Pro, sans-serif' }}>
                3
              </Typography>
            </Box>
            <Typography sx={{ fontWeight: 700, mb: 0.75, fontFamily: 'Be Vietnam Pro, sans-serif', color: '#2a1615' }}>
              LED Upgrade Warning
            </Typography>
            <Typography variant="caption" sx={{ color: '#7a5b55', fontFamily: 'Be Vietnam Pro, sans-serif' }}>
              Light is too bright for lower lane · Rated 1 week ago
            </Typography>
          </Card>
        </Box>
      </Card>

      <Button
        fullWidth
        variant="contained"
        onClick={handleLogout}
        sx={{
          textTransform: 'none',
          backgroundColor: '#b7001a',
          color: '#fff',
          fontFamily: 'Be Vietnam Pro, sans-serif',
          fontWeight: 700,
          py: 1.5,
          borderRadius: '18px',
          '&:hover': { backgroundColor: '#8b0010' },
        }}
      >
        Sign Out
      </Button>
    </Box>
  )
}
