/**
 * Push notification utilities for the app
 */

export interface PushNotificationSubscription {
  endpoint: string
  keys: {
    p256dh: string
    auth: string
  }
}

export interface NotificationPreferences {
  email_notifications: boolean
  push_notifications: boolean
  sms_notifications: boolean
}

/**
 * Check if push notifications are supported
 */
export function isPushNotificationsSupported(): boolean {
  return 'serviceWorker' in navigator && 'PushManager' in window
}

/**
 * Request notification permission
 */
export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!('Notification' in window)) {
    throw new Error('Notifications not supported')
  }

  if (Notification.permission === 'granted') {
    return 'granted'
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission()
    return permission
  }

  return 'denied'
}

/**
 * Register service worker for push notifications
 */
export async function registerServiceWorker(swPath: string = '/sw.js'): Promise<ServiceWorkerRegistration> {
  if (!isPushNotificationsSupported()) {
    throw new Error('Push notifications not supported')
  }

  try {
    const registration = await navigator.serviceWorker.register(swPath)
    console.log('Service Worker registered:', registration)
    return registration
  } catch (e) {
    console.error('Service Worker registration failed:', e)
    throw e
  }
}

/**
 * Subscribe to push notifications
 */
export async function subscribeToPushNotifications(
  vapidPublicKey: string
): Promise<PushNotificationSubscription> {
  try {
    const registration = await navigator.serviceWorker.ready

    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
    })

    return subscription.toJSON() as any
  } catch (e) {
    console.error('Push subscription failed:', e)
    throw e
  }
}

/**
 * Unsubscribe from push notifications
 */
export async function unsubscribeFromPushNotifications(): Promise<boolean> {
  try {
    const registration = await navigator.serviceWorker.ready
    const subscription = await registration.pushManager.getSubscription()

    if (subscription) {
      await subscription.unsubscribe()
      return true
    }

    return false
  } catch (e) {
    console.error('Unsubscribe failed:', e)
    throw e
  }
}

/**
 * Get current push subscription
 */
export async function getPushSubscription(): Promise<PushNotificationSubscription | null> {
  try {
    const registration = await navigator.serviceWorker.ready
    const subscription = await registration.pushManager.getSubscription()

    if (subscription) {
      return subscription.toJSON() as any
    }

    return null
  } catch (e) {
    console.error('Failed to get subscription:', e)
    return null
  }
}

/**
 * Send push subscription to server
 */
export async function sendSubscriptionToServer(
  subscription: PushNotificationSubscription,
  apiBase: string,
  token: string
): Promise<void> {
  try {
    const res = await fetch(`${apiBase}/notifications/subscribe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ subscription }),
      credentials: 'include',
    })

    if (!res.ok) {
      throw new Error(`Failed to send subscription: ${res.status}`)
    }

    console.log('Subscription sent to server')
  } catch (e) {
    console.error('Failed to send subscription to server:', e)
    throw e
  }
}

/**
 * Set notification preferences
 */
export async function setNotificationPreferences(
  preferences: NotificationPreferences,
  apiBase: string,
  token: string
): Promise<void> {
  try {
    const res = await fetch(`${apiBase}/notifications/preferences`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(preferences),
      credentials: 'include',
    })

    if (!res.ok) {
      throw new Error(`Failed to set preferences: ${res.status}`)
    }

    console.log('Notification preferences updated')
  } catch (e) {
    console.error('Failed to set preferences:', e)
    throw e
  }
}

/**
 * Get notification preferences
 */
export async function getNotificationPreferences(
  apiBase: string,
  token: string
): Promise<NotificationPreferences> {
  try {
    const res = await fetch(`${apiBase}/notifications/preferences`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      credentials: 'include',
    })

    if (!res.ok) {
      throw new Error(`Failed to get preferences: ${res.status}`)
    }

    return await res.json()
  } catch (e) {
    console.error('Failed to get preferences:', e)
    return {
      email_notifications: true,
      push_notifications: true,
      sms_notifications: false,
    }
  }
}

/**
 * Show local notification
 */
export function showNotification(
  title: string,
  options?: NotificationOptions
): Notification | null {
  if (!('Notification' in window)) {
    console.warn('Notifications not supported')
    return null
  }

  if (Notification.permission === 'granted') {
    return new Notification(title, {
      icon: '/icon-192x192.png',
      badge: '/badge-72x72.png',
      ...options,
    })
  }

  return null
}

/**
 * Helper to convert VAPID key
 */
function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding)
    .replace(/\-/g, '+')
    .replace(/_/g, '/')

  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }

  return outputArray
}

/**
 * Setup push notification system
 */
export async function setupPushNotifications(
  apiBase: string,
  token: string,
  vapidPublicKey?: string
): Promise<void> {
  try {
    // Request permission
    const permission = await requestNotificationPermission()
    if (permission !== 'granted') {
      console.log('Notification permission not granted')
      return
    }

    // Register service worker
    await registerServiceWorker('/sw.js')

    // Subscribe to push
    if (vapidPublicKey) {
      const subscription = await subscribeToPushNotifications(vapidPublicKey)
      await sendSubscriptionToServer(subscription, apiBase, token)
    }

    console.log('Push notifications setup complete')
  } catch (e) {
    console.error('Push notification setup failed:', e)
  }
}
