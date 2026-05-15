import '../styles/globals.css'
import AuthAwareLayout from '../components/AuthAwareLayout'
import { I18nProvider } from '../lib/i18n'
import '../lib/i18nClient'

export const metadata = {
  title: 'Local Political Engagement',
  description: 'Connect citizens, observers, and politicians.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <I18nProvider>
          <AuthAwareLayout>{children}</AuthAwareLayout>
        </I18nProvider>
      </body>
    </html>
  )
}
