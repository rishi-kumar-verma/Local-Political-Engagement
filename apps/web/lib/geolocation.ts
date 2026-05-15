/**
 * Geolocation utilities for ward selection and location-based features
 */

export interface Ward {
  ward_number: number
  name: string
  location: {
    type: string
    coordinates: [number, number] // [longitude, latitude]
  }
  boundary?: any
  description?: string
}

export interface Location {
  latitude: number
  longitude: number
  accuracy?: number
}

/**
 * Get current user location
 */
export async function getUserLocation(): Promise<Location> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'))
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        })
      },
      (error) => {
        reject(new Error(`Geolocation error: ${error.message}`))
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      }
    )
  })
}

/**
 * Get ward by geolocation
 */
export async function findWardByLocation(
  latitude: number,
  longitude: number,
  apiBase: string
): Promise<Ward | null> {
  try {
    const res = await fetch(
      `${apiBase}/wards/find-by-location?latitude=${latitude}&longitude=${longitude}`,
      { method: 'GET' }
    )

    if (!res.ok) {
      console.warn('Ward lookup failed:', res.status)
      return null
    }

    return await res.json()
  } catch (e) {
    console.error('Ward lookup error:', e)
    return null
  }
}

/**
 * Get all available wards
 */
export async function getAllWards(apiBase: string): Promise<Ward[]> {
  try {
    const res = await fetch(`${apiBase}/wards`, { method: 'GET' })
    if (!res.ok) return []
    return await res.json()
  } catch (e) {
    console.error('Failed to fetch wards:', e)
    return []
  }
}

/**
 * Select ward for user
 */
export async function selectUserWard(
  wardNumber: number,
  apiBase: string,
  token: string
): Promise<any> {
  try {
    const res = await fetch(`${apiBase}/users/select-ward`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ ward_number: wardNumber }),
      credentials: 'include',
    })

    if (!res.ok) {
      throw new Error(`Failed to select ward: ${res.status}`)
    }

    return await res.json()
  } catch (e) {
    console.error('Ward selection error:', e)
    throw e
  }
}

/**
 * Watch user location
 */
export function watchUserLocation(
  callback: (location: Location) => void,
  onError?: (error: Error) => void
): number {
  if (!navigator.geolocation) {
    const err = new Error('Geolocation not supported')
    onError?.(err)
    return -1
  }

  return navigator.geolocation.watchPosition(
    (position) => {
      callback({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
      })
    },
    (error) => {
      onError?.(new Error(`Geolocation error: ${error.message}`))
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 300000,
    }
  )
}

/**
 * Stop watching location
 */
export function stopWatchingLocation(watchId: number): void {
  navigator.geolocation.clearWatch(watchId)
}

/**
 * Calculate distance between two coordinates (Haversine formula)
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371 // Earth's radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180)
  const dLon = (lon2 - lon1) * (Math.PI / 180)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

/**
 * Format location as coordinates string
 */
export function formatCoordinates(lat: number, lon: number): string {
  return `${lat.toFixed(4)}, ${lon.toFixed(4)}`
}

/**
 * Get Google Maps URL for location
 */
export function getGoogleMapsUrl(latitude: number, longitude: number): string {
  return `https://maps.google.com/?q=${latitude},${longitude}`
}
