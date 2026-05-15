"use client"
import { isUsingMock } from '@/lib/apiClient'

/**
 * Optional component to display when mock API is being used
 * Add this to your layout or pages to show users that API is unavailable
 * 
 * Usage:
 * <MockIndicator />
 */
export default function MockIndicator() {
  const isMocked = isUsingMock()

  if (!isMocked) return null

  return (
    <div
      className="bg-yellow-50 border border-yellow-200 px-4 py-3 text-sm text-yellow-800"
      role="alert"
    >
      <div className="flex items-center gap-2">
        <span className="text-lg">⚠️</span>
        <span>
          <strong>Demo Mode:</strong> Using sample data because the API is unavailable
        </span>
      </div>
    </div>
  )
}
