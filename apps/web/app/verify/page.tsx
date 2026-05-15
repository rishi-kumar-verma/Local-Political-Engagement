"use client"
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Box, Container, Stepper, Step, StepLabel, Alert } from '@mui/material'
import {
  VerificationStep1,
  ConfirmationCard,
  VerificationComplete,
} from '@/components/VerificationFlow'
import { aadhaarLogin, saveToken, isUsingMock } from '@/lib/apiClient'
import InfoIcon from '@mui/icons-material/Info'

type VerificationStep = 'input' | 'confirm' | 'complete'

export default function ProfileVerification() {
  const router = useRouter()
  const [step, setStep] = useState<VerificationStep>('input')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [userData, setUserData] = useState({
    name: '',
    aadhaar: '',
    ward_number: 0,
    dob: '',
    address: '',
  })

  const handleStep1Submit = async (aadhaar: string, name: string) => {
    setLoading(true)
    setError('')
    try {
      const result = await aadhaarLogin(name, aadhaar, 'citizen')
      if (result.user) {
        setUserData({
          ...result.user,
          aadhaar,
        })
        setStep('confirm')
      } else {
        setError('Verification failed. Please try again.')
      }
    } catch (err) {
      console.error('Verification error:', err)
      setError('An error occurred during verification. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleConfirm = async () => {
    setLoading(true)
    setError('')
    try {
      // Save user data and token
      const token = `token_${Date.now()}`
      saveToken(token)

      // Move to complete step
      setStep('complete')
    } catch (err) {
      console.error('Confirmation error:', err)
      setError('Failed to confirm. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleContinue = () => {
    router.push('/profile')
  }

  const getStepIndex = (): number => {
    switch (step) {
      case 'input':
        return 0
      case 'confirm':
        return 1
      case 'complete':
        return 2
      default:
        return 0
    }
  }

  const isMocked = isUsingMock()

  return (
    <Box sx={{ pb: 12, bgcolor: '#fff8f7', minHeight: '100vh', pt: 2 }}>
      <Container maxWidth="sm">
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box
            sx={{
              display: 'inline-block',
              px: 2,
              py: 1,
              backgroundColor: '#fedad7',
              borderRadius: '20px',
              mb: 2,
            }}
          >
            <span style={{ color: '#b7001a', fontWeight: 700, fontSize: '0.85rem', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              CITIZEN VOICE
            </span>
          </Box>
        </Box>

        {/* Mock Indicator */}
        {isMocked && (
          <Alert
            severity="info"
            icon={<InfoIcon />}
            sx={{ mb: 3, '& .MuiAlert-icon': { color: '#005f90' }, color: '#005f90' }}
          >
            Using demo data - you can verify with any 12-digit number
          </Alert>
        )}

        {/* Stepper */}
        <Box sx={{ mb: 4 }}>
          <Stepper activeStep={getStepIndex()} sx={{ mb: 3, '& .MuiStepLabel-label': { fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 500, color: '#5e3f3c' }, '& .MuiStepIcon-root.Mui-completed': { color: '#005f90' }, '& .MuiStepIcon-root.Mui-active': { color: '#b7001a' } }}>
            <Step completed={step === 'complete' || step === 'confirm' || step === 'input'}>
              <StepLabel>Identity</StepLabel>
            </Step>
            <Step completed={step === 'complete'}>
              <StepLabel>Confirm</StepLabel>
            </Step>
            <Step>
              <StepLabel>Complete</StepLabel>
            </Step>
          </Stepper>
        </Box>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 3, '& .MuiAlert-icon': { color: '#b7001a' }, color: '#b7001a' }}>
            {error}
          </Alert>
        )}

        {/* Content */}
        {step === 'input' && (
          <VerificationStep1 onNext={handleStep1Submit} loading={loading} />
        )}

        {step === 'confirm' && (
          <ConfirmationCard userData={userData} onConfirm={handleConfirm} loading={loading} />
        )}

        {step === 'complete' && (
          <VerificationComplete userData={userData} onContinue={handleContinue} />
        )}
      </Container>
    </Box>
  )
}
