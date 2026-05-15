"use client"
import '../lib/i18nClient'
import { useTranslation } from 'react-i18next'

export function I18nProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

export function useT() {
  const { t, i18n } = useTranslation()
  return { t, i18n }
}
