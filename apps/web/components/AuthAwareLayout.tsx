'use client'

import { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import Header from './Header'
import BottomNav from './BottomNav'

interface AuthAwareLayoutProps {
  children: ReactNode
}

export default function AuthAwareLayout({ children }: AuthAwareLayoutProps) {
  const pathname = usePathname()
  const hideNavigation = pathname === '/login' || pathname === '/verify' || pathname === '/splash'

  return (
    <>
      {!hideNavigation && <Header />}
      <main>{children}</main>
      {!hideNavigation && <BottomNav />}
    </>
  )
}
