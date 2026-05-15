"use client"
import { useEffect, useState, useCallback, useRef } from 'react'
import { getToken, clearToken } from './auth'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001'
const STORAGE_KEY = 'auth_session'
const SESSION_CHECK_INTERVAL = 60000 // Check every minute

interface AuthContextType {
  user: any
  loading: boolean
  token: string | null
  logout: () => Promise<void>
  refreshAuth: () => Promise<void>
  isAuthenticated: boolean
}

export function useAuth(): AuthContextType {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState<string | null>(null)
  const sessionCheckRef = useRef<NodeJS.Timeout | null>(null)

  const clearSession = useCallback(() => {
    setUser(null)
    setToken(null)
    clearToken()
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  // Load auth from storage on mount
  useEffect(() => {
    async function loadStoredAuth() {
      try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
          try {
            const session = JSON.parse(stored)
            if (session.user && session.token) {
              setUser(session.user)
              setToken(session.token)
            }
          } catch (e) {
            console.warn('Failed to parse stored session')
          }
        }

        const tokenValue = getToken()
        const res = await fetch(`${API_BASE}/auth/me`, {
          credentials: 'include',
          headers: {
            Authorization: `Bearer ${tokenValue || ''}`,
          },
        })

        if (res.ok) {
          const data = await res.json()
          const currentUser = data?.user ?? data
          setUser(currentUser)
          setToken(tokenValue)
          localStorage.setItem(STORAGE_KEY, JSON.stringify({
            user: currentUser,
            token: tokenValue,
            timestamp: new Date().toISOString(),
          }))
        } else if (res.status === 401) {
          try {
            const refreshRes = await fetch(`${API_BASE}/auth/refresh`, {
              method: 'POST',
              credentials: 'include',
            })
            if (refreshRes.ok) {
              const refreshData = await refreshRes.json()
              const accessToken = refreshData?.access_token
              if (accessToken) {
                localStorage.setItem('access_token', accessToken)
                const retryRes = await fetch(`${API_BASE}/auth/me`, {
                  credentials: 'include',
                  headers: {
                    Authorization: `Bearer ${accessToken}`,
                  },
                })
                if (retryRes.ok) {
                  const retryData = await retryRes.json()
                  const currentUser = retryData?.user ?? retryData
                  setUser(currentUser)
                  setToken(accessToken)
                  localStorage.setItem(STORAGE_KEY, JSON.stringify({
                    user: currentUser,
                    token: accessToken,
                    timestamp: new Date().toISOString(),
                  }))
                }
              }
            }
          } catch (e) {
            console.warn('Failed to refresh token', e)
          }
          clearSession()
        } else {
          clearSession()
        }
      } catch (e) {
        console.warn('Auth check failed:', e)
        clearSession()
      } finally {
        setLoading(false)
      }
    }

    loadStoredAuth()
  }, [clearSession])

  useEffect(() => {
    sessionCheckRef.current = setInterval(async () => {
      if (user) {
        try {
          const tokenValue = token || getToken()
          const res = await fetch(`${API_BASE}/auth/me`, {
            credentials: 'include',
            headers: {
              Authorization: `Bearer ${tokenValue || ''}`,
            },
          })

          if (res.status === 401) {
            const refreshRes = await fetch(`${API_BASE}/auth/refresh`, {
              method: 'POST',
              credentials: 'include',
            })
            if (!refreshRes.ok) {
              clearSession()
            }
          }
        } catch (e) {
          console.warn('Session check failed:', e)
        }
      }
    }, SESSION_CHECK_INTERVAL)

    return () => {
      if (sessionCheckRef.current) {
        clearInterval(sessionCheckRef.current)
      }
    }
  }, [user, token, clearSession])

  const logout = useCallback(async () => {
    try {
      await fetch(`${API_BASE}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      })
    } catch (e) {
      console.warn('Logout request failed:', e)
    } finally {
      clearSession()
    }
  }, [clearSession])

  const refreshAuth = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
      })

      if (res.ok) {
        const refreshData = await res.json()
        const accessToken = refreshData?.access_token
        if (accessToken) {
          localStorage.setItem('access_token', accessToken)
          setToken(accessToken)

          const userRes = await fetch(`${API_BASE}/auth/me`, {
            credentials: 'include',
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          })

          if (userRes.ok) {
            const userData = await userRes.json()
            const currentUser = userData?.user ?? userData
            setUser(currentUser)
            localStorage.setItem(STORAGE_KEY, JSON.stringify({
              user: currentUser,
              token: accessToken,
              timestamp: new Date().toISOString(),
            }))
          }
        }
      }
    } catch (e) {
      console.warn('Token refresh failed:', e)
    }
  }, [])

  return {
    user,
    loading,
    token,
    logout,
    refreshAuth,
    isAuthenticated: !!user,
  }
}
