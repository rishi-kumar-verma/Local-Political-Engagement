'use client'
import { Box, CircularProgress, Backdrop } from '@mui/material'

export interface LoaderProps {
  open?: boolean
  fullScreen?: boolean
}

export default function Loader({ open = false, fullScreen = false }: LoaderProps) {
  if (fullScreen) {
    return (
      <Backdrop
        sx={{
          color: '#fff',
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        }}
        open={open}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <CircularProgress color="inherit" size={60} />
        </Box>
      </Backdrop>
    )
  }

  return (
    <Box
      sx={{
        display: open ? 'flex' : 'none',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '200px',
      }}
    >
      <CircularProgress size={40} />
    </Box>
  )
}
