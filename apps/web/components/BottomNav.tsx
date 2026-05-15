"use client"
import { useState, useEffect } from 'react'
import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'
import GroupsIcon from '@mui/icons-material/Groups'
import AddCircleIcon from '@mui/icons-material/AddCircle'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import PersonIcon from '@mui/icons-material/Person'
import { useRouter } from 'next/navigation'
import { usePathname } from 'next/navigation'

export default function BottomNav() {
  const router = useRouter()
  const pathname = usePathname()

  const getNavValue = () => {
    if (pathname === '/leaders') return 1
    if (pathname === '/post/create') return 2
    if (pathname === '/voted-posts') return 3
    if (pathname === '/profile') return 4
    return 0
  }

  const [value, setValue] = useState(getNavValue())

  useEffect(() => {
    setValue(getNavValue())
  }, [pathname])

  const handleNavChange = (event: any, newValue: number) => {
    setValue(newValue)
    if (newValue === 0) router.push('/feed')
    if (newValue === 1) router.push('/leaders')
    if (newValue === 2) router.push('/post/create')
    if (newValue === 3) router.push('/voted-posts')
    if (newValue === 4) router.push('/profile')
  }

  return (
    <Paper
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        bgcolor: '#fff8f7',
      }}
      elevation={3}
    >
      <BottomNavigation
        value={value}
        onChange={handleNavChange}
        showLabels
        sx={{
          bgcolor: '#fff8f7',
          borderTop: '1px solid #ffe9e7',
          '& .MuiBottomNavigationAction-root': {
            color: '#5e3f3c',
            fontFamily: 'Be Vietnam Pro, sans-serif',
            fontWeight: 500,
            '&.Mui-selected': {
              color: '#b7001a',
              fontWeight: 600,
            },
          },
        }}
      >
        <BottomNavigationAction label="Home" icon={<HomeIcon />} />
        <BottomNavigationAction label="Leaders" icon={<GroupsIcon />} />
        <BottomNavigationAction label="Report" icon={<AddCircleIcon />} />
        <BottomNavigationAction label="Voted" icon={<CheckCircleIcon />} />
        <BottomNavigationAction label="Profile" icon={<PersonIcon />} />
      </BottomNavigation>
    </Paper>
  )
}
