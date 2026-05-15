import type { ReactNode } from 'react'
import Link from 'next/link'

interface ScreenFrameProps {
  title: string
  subtitle?: string
  description?: string
  badge?: string
  headless?: boolean
  children: ReactNode
  footerNote?: string
}

export default function ScreenFrame({
  title,
  subtitle,
  description,
  badge,
  headless,
  children,
  footerNote,
}: ScreenFrameProps) {
  return (
    <div className="min-h-screen bg-background text-on-surface pb-24">
      {!headless && (
        <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b border-outline-variant/60">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-[18px] bg-primary text-white flex items-center justify-center text-2xl font-bold">CV</span>
                <div>
                  <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-[0.2em]">Citizen Voice</p>
                  <h1 className="font-h2 text-h2 text-on-surface">{title}</h1>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {badge && (
                <span className="rounded-full bg-primary-container px-3 py-2 text-sm font-semibold text-on-primary-container">{badge}</span>
              )}
              <Link href="/screens" className="rounded-full border border-outline-variant px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/5 transition-colors">
                All Screens
              </Link>
            </div>
          </div>
        </header>
      )}

      <main className="max-w-5xl mx-auto px-4 pt-8">
        <div className="grid gap-6">
          {subtitle && <p className="font-body-lg text-on-surface-variant">{subtitle}</p>}
          {description && <div className="rounded-[24px] bg-surface-container-low p-6 shadow-sm border border-outline-variant"><p className="font-body-md text-on-surface">{description}</p></div>}
          {children}
        </div>
      </main>

      {footerNote && (
        <footer className="max-w-5xl mx-auto px-4 mt-10 text-center text-sm text-on-surface-variant">
          {footerNote}
        </footer>
      )}
    </div>
  )
}
