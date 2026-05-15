'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { sendOTP, verifyOTP } from '../../lib/apiClient'
import Loader from '../../components/Loader'

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [demoOtp, setDemoOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!phone.trim()) {
      setError('Phone number is required')
      return
    }

    setLoading(true)
    setError('')
    setMessage('')

    try {
      const result = await sendOTP(phone)
      const demo = result?.demo_otp || '123456'
      setDemoOtp(demo)
      setOtpSent(true)
      setMessage(`OTP sent to ${phone}. Demo OTP: ${demo}`)
    } catch (err) {
      setError('Failed to send OTP. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!otp.trim()) {
      setError('OTP is required')
      return
    }

    setLoading(true)
    setError('')
    setMessage('')

    try {
      const result = await verifyOTP(phone, otp)
      if (result?.user) {
        setMessage('Login successful! Redirecting...')
        setTimeout(() => router.push('/feed'), 1000)
      } else {
        setError(result?.detail || 'OTP verification failed')
      }
    } catch (err) {
      setError('OTP verification failed. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-on-background font-body-md overflow-x-hidden">
      <Loader open={loading} fullScreen />

      <main className="flex flex-col items-center px-margin pt-xl pb-lg">
        <header className="w-full flex flex-col items-center mt-xl mb-xl">
          <div className="w-24 h-24 mb-md flex items-center justify-center bg-primary-container rounded-card shadow-lg">
            <span className="material-symbols-outlined text-on-primary-container !text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              campaign
            </span>
          </div>
          <h1 className="font-h1 text-h1 text-primary tracking-tight">Citizen Voice</h1>
          <p className="font-body-md text-on-surface-variant mt-xs">Empowering communal change</p>
        </header>

        <div className="w-full max-w-sm mb-xl">
          <div className="relative rounded-card overflow-hidden h-48 shadow-sm">
            <img
              className="w-full h-full object-cover"
              alt="Community members talking in a sunlit garden with a community board"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwzJLa6RUBF7jYJQdglaCqzAtmDmMvQBek4KTq3nqVHaoVE5LL_Ptj0BrxFhxT_JrHrioqbRT6XFKrgd8er3p6HfJ69zG4QiuhhkKxFdXlwHC-kpsYRlyxI-df288nCzBrKSHfstlkm5wUgUXCQs9tExkQyvg_zJRUhlG0GQm0QFQHU9SFHU-4rdLO3YiC0hWpAsXfwuosoAzGsw7uWXiJJWqt9IPVY-Vkha9fNyiHVp01WXD_0FLa5hhBb6M-y-1pvGMby5V2XQ"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-md left-md text-white">
              <span className="font-label-caps text-label-caps bg-primary/80 backdrop-blur-sm px-sm py-xs rounded-full">
                Community First
              </span>
            </div>
          </div>
        </div>

        <div className="w-full max-w-sm bg-surface-container-lowest p-lg rounded-card shadow-sm">
          <div className="mb-lg text-center">
            <h2 className="font-h3 text-h3 text-on-surface">Welcome Back</h2>
            <p className="font-body-sm text-on-surface-variant">Verify your identity to continue</p>
          </div>

          {message && (
            <div className="mb-md rounded-xl bg-primary-container px-md py-sm text-on-primary-container text-body-sm">
              {message}
            </div>
          )}
          {error && (
            <div className="mb-md rounded-xl bg-error-container px-md py-sm text-on-error text-body-sm">
              {error}
            </div>
          )}

          <div className="space-y-md">
            {!otpSent ? (
              <form onSubmit={handleSendOTP} className="space-y-md">
                <div className="relative group">
                  <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs block ml-unit">
                    MOBILE NUMBER
                  </label>
                  <div className="flex items-center bg-surface-container border border-outline-variant rounded-xl overflow-hidden focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                    <div className="flex items-center px-md border-r border-outline-variant bg-surface-container-low">
                      <span className="font-body-md text-on-surface font-bold">+91</span>
                      <span className="material-symbols-outlined text-on-surface-variant ml-xs !text-sm" style={{ fontVariationSettings: "'FILL' 0" }}>
                        keyboard_arrow_down
                      </span>
                    </div>
                    <input
                      className="w-full bg-transparent border-none focus:ring-0 font-body-md text-on-surface px-md py-md placeholder:text-outline"
                      placeholder="Enter 10 digit number"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-on-primary font-h3 text-h3 h-[56px] rounded-full shadow-md hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span>{loading ? 'Sending...' : 'Get OTP'}</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOTP} className="space-y-md">
                <div className="rounded-xl bg-surface p-md border border-outline-variant">
                  <p className="text-sm text-on-surface-variant">OTP sent to {phone}</p>
                </div>
                <input
                  className="w-full px-md py-md border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none bg-surface text-on-surface font-body-md placeholder:text-outline"
                  placeholder="Enter 6 digit OTP"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                />
                {demoOtp && (
                  <div className="rounded-xl bg-surface-container p-sm text-center text-primary font-semibold">
                    Demo OTP: {demoOtp}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-on-primary font-h3 text-h3 h-[56px] rounded-full shadow-md hover:bg-primary-container active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? 'Verifying...' : 'Verify OTP'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(false)
                    setOtp('')
                    setPhone('')
                    setMessage('')
                    setError('')
                  }}
                  className="w-full border border-outline-variant text-primary font-h3 text-h3 h-[56px] rounded-full hover:bg-surface-container transition-all"
                >
                  Back
                </button>
              </form>
            )}
          </div>

          <div className="mt-xl text-center">
            <button className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors">
              ALREADY HAVE AN ACCOUNT? <span className="text-primary border-b border-primary/30 pb-px">LOG IN</span>
            </button>
          </div>
        </div>
      </main>

      <footer className="w-full px-margin pb-xl flex flex-col items-center">
        <div className="flex items-center gap-xs px-md py-sm bg-surface-container-high rounded-full border border-outline-variant/30 mb-lg">
          <span className="material-symbols-outlined text-tertiary !text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
            verified_user
          </span>
          <span className="font-label-caps text-label-caps text-on-tertiary-fixed-variant">Secure & Private</span>
        </div>
        <div className="flex gap-lg">
          <a className="font-label-caps text-label-caps text-outline hover:text-primary transition-colors" href="#">
            PRIVACY POLICY
          </a>
          <a className="font-label-caps text-label-caps text-outline hover:text-primary transition-colors" href="#">
            TERMS OF SERVICE
          </a>
        </div>
      </footer>
    </div>
  )
}
