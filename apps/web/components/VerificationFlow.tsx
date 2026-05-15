"use client"
import { useState, useRef } from 'react'
import {
  Box,
  Card,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  InputAdornment,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material'
import LockIcon from '@mui/icons-material/Lock'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { aadhaarLogin } from '@/lib/apiClient'

interface VerificationStep1Props {
  onNext: (aadhaar: string, name: string) => void
  loading?: boolean
}

export function VerificationStep1({ onNext, loading = false }: VerificationStep1Props) {
  const [aadhaar, setAadhaar] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const handleVerify = async () => {
    if (!aadhaar || !name) {
      setError('Please enter both Aadhaar number and name')
      return
    }

    if (aadhaar.replace(/\s/g, '').length !== 12) {
      setError('Aadhaar number must be 12 digits')
      return
    }

    setError('')
    onNext(aadhaar, name)
  }

  const formatAadhaar = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    if (cleaned.length <= 4) return cleaned
    if (cleaned.length <= 8) return cleaned.slice(0, 4) + ' ' + cleaned.slice(4)
    return cleaned.slice(0, 4) + ' ' + cleaned.slice(4, 8) + ' ' + cleaned.slice(8, 12)
  }

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
        STEP 1
      </Typography>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, color: '#5e3f3c', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
        Verify Identity
      </Typography>

      <Card sx={{ p: 3, mb: 3 }}>
        <Typography variant="body2" sx={{ color: '#5e3f3c', mb: 2, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
          Enter your 12-digit Aadhaar number to proceed with secure verification.
        </Typography>

        <TextField
          fullWidth
          placeholder="XXXX XXXX XXXX"
          value={aadhaar}
          onChange={(e) => setAadhaar(formatAadhaar(e.target.value))}
          disabled={loading}
          sx={{ mb: 2, '& .MuiOutlinedInput-root': { backgroundColor: '#fff0ef', '& fieldset': { borderColor: '#ffe9e7' }, '&:hover fieldset': { borderColor: '#ffe9e7' }, '&.Mui-focused fieldset': { borderColor: '#b7001a' } }, '& .MuiInputBase-input': { fontFamily: "'Be Vietnam Pro', sans-serif" } }}
        />

        <TextField
          fullWidth
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={loading}
          sx={{ mb: 3, '& .MuiOutlinedInput-root': { backgroundColor: '#fff0ef', '& fieldset': { borderColor: '#ffe9e7' }, '&:hover fieldset': { borderColor: '#ffe9e7' }, '&.Mui-focused fieldset': { borderColor: '#b7001a' } }, '& .MuiInputBase-input': { fontFamily: "'Be Vietnam Pro', sans-serif" } }}
        />

        {error && (
          <Alert severity="error" sx={{ mb: 2, color: '#b7001a', '& .MuiAlert-icon': { color: '#b7001a' } }}>
            {error}
          </Alert>
        )}

        <Alert severity="info" sx={{ mb: 3, display: 'flex', alignItems: 'flex-start', gap: 1, color: '#005f90', '& .MuiAlert-icon': { color: '#005f90' } }}>
          <LockIcon sx={{ mt: 0.5, fontSize: '1rem' }} />
          <Box>
            <Typography variant="caption" sx={{ fontWeight: 700, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              256-BIT SSL ENCRYPTED CONNECTION
            </Typography>
            <Typography variant="caption" sx={{ display: 'block', mt: 0.5, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              Your data is encrypted and handled according to national security standards. We do not store your full Aadhaar number.
            </Typography>
          </Box>
        </Alert>

        <Button
          fullWidth
          variant="contained"
          onClick={handleVerify}
          disabled={loading || !aadhaar || !name}
          sx={{
            backgroundColor: '#b7001a',
            '&:hover': { backgroundColor: '#8b0010' },
            textTransform: 'none',
            fontWeight: 700,
            py: 1.5,
            fontFamily: "'Be Vietnam Pro', sans-serif",
          }}
        >
          {loading ? <CircularProgress size={24} sx={{ color: 'white' }} /> : 'Verify'}
        </Button>
      </Card>
    </Box>
  )
}

interface ConfirmationCardProps {
  userData: {
    name: string
    dob?: string
    ward_number: number
    address?: string
    aadhaar: string
  }
  onConfirm: () => void
  loading?: boolean
}

export function ConfirmationCard({ userData, onConfirm, loading = false }: ConfirmationCardProps) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
        STEP 2
      </Typography>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, color: '#5e3f3c', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
        Confirmation Card
      </Typography>

      <Card sx={{ p: 3, mb: 3, background: 'linear-gradient(135deg, #f5f5f5 0%, #fff 100%)' }}>
        {/* Personal Data Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3, pb: 2, borderBottom: '1px solid #eee' }}>
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #b7001a 0%, #8b0010 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '1.8rem',
              fontWeight: 700,
            }}
          >
            {userData.name.charAt(0).toUpperCase()}
          </Box>
          <Box>
            <Typography variant="caption" sx={{ color: '#5e3f3c', fontWeight: 700, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              PERSONAL DATA
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#5e3f3c', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              {userData.name}
            </Typography>
          </Box>
        </Box>

        {/* Details Grid */}
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 3 }}>
          <Box>
            <Typography variant="caption" sx={{ color: '#5e3f3c', fontWeight: 700, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              DOB
            </Typography>
            <Typography variant="body2" sx={{ color: '#5e3f3c', fontWeight: 700, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              {userData.dob || '15/05/1990'}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" sx={{ color: '#5e3f3c', fontWeight: 700, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              WARD
            </Typography>
            <Typography variant="body2" sx={{ color: '#5e3f3c', fontWeight: 700, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              Ward {userData.ward_number}
            </Typography>
          </Box>
        </Box>

        {/* Address */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="caption" sx={{ color: '#5e3f3c', fontWeight: 700, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
            ADDRESS
          </Typography>
          <Typography variant="body2" sx={{ color: '#5e3f3c', fontSize: '0.9rem', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
            {userData.address || 'Green Valley Apts, North Sector, District Cannel'}
          </Typography>
        </Box>

        {/* Aadhaar Preview */}
        <Box sx={{ p: 2, backgroundColor: '#000', borderRadius: '8px', mb: 3 }}>
          <Typography variant="caption" sx={{ color: '#5e3f3c', fontWeight: 700, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
            MASKED AADHAAR
          </Typography>
          <Typography variant="body2" sx={{ color: '#fff', fontWeight: 700, letterSpacing: '2px', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
            {userData.aadhaar.substring(0, 8).replace(/./g, 'X')} {userData.aadhaar.substring(8)}
          </Typography>
        </Box>

        {/* Message */}
        <Box sx={{ p: 2, backgroundColor: '#f0f0f0', borderRadius: '8px', mb: 3 }}>
          <Typography variant="caption" sx={{ color: '#5e3f3c', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
            Your digital identity empowers the community. All data is secure and will be used only for voter verification.
          </Typography>
        </Box>

        <Button
          fullWidth
          variant="contained"
          onClick={onConfirm}
          disabled={loading}
          endIcon={<CheckCircleIcon />}
          sx={{
            backgroundColor: '#b7001a',
            '&:hover': { backgroundColor: '#8b0010' },
            textTransform: 'none',
            fontWeight: 700,
            py: 1.5,
            mb: 2,
            fontFamily: "'Be Vietnam Pro', sans-serif",
          }}
        >
          {loading ? <CircularProgress size={24} sx={{ color: 'white' }} /> : 'Confirm & Proceed →'}
        </Button>
      </Card>

      <Alert severity="info" icon={<LockIcon />} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, color: '#005f90', '& .MuiAlert-icon': { color: '#005f90' } }}>
        <Typography variant="caption" sx={{ fontWeight: 700, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
          256-BIT SSL ENCRYPTED CONNECTION
        </Typography>
      </Alert>
    </Box>
  )
}

interface VerificationCompleteProps {
  userData: {
    name: string
    ward_number: number
  }
  onContinue: () => void
}

export function VerificationComplete({ userData, onContinue }: VerificationCompleteProps) {
  return (
    <Box sx={{ textAlign: 'center', py: 4 }}>
      <Box sx={{ mb: 3 }}>
        <CheckCircleIcon sx={{ fontSize: '4rem', color: '#005f90' }} />
      </Box>

      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: '#5e3f3c', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
        Verification Successful!
      </Typography>

      <Typography variant="body2" sx={{ color: '#5e3f3c', mb: 3, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
        Welcome, <strong>{userData.name}</strong>!
        <br />
        Your identity has been verified for Ward {userData.ward_number}.
      </Typography>

      <Card sx={{ p: 3, mb: 3, background: 'linear-gradient(135deg, #f0f0f0 0%, #fff 100%)' }}>
        <Typography variant="body2" sx={{ color: '#5e3f3c', mb: 2, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
          You can now:
        </Typography>
        <Box component="ul" sx={{ textAlign: 'left', display: 'inline-block', color: '#5e3f3c', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
          <Typography component="li" variant="body2" sx={{ mb: 1, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
            View and rate local politicians
          </Typography>
          <Typography component="li" variant="body2" sx={{ mb: 1, fontFamily: "'Be Vietnam Pro', sans-serif" }}>
            Report civic issues in your ward
          </Typography>
          <Typography component="li" variant="body2" sx={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
            Join community discussions
          </Typography>
        </Box>
      </Card>

      <Button
        fullWidth
        variant="contained"
        onClick={onContinue}
        sx={{
          backgroundColor: '#b7001a',
          '&:hover': { backgroundColor: '#8b0010' },
          textTransform: 'none',
          fontWeight: 700,
          py: 1.5,
          fontFamily: "'Be Vietnam Pro', sans-serif",
        }}
      >
        Continue to Dashboard
      </Button>
    </Box>
  )
}
