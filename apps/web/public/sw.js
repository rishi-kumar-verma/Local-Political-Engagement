/**
 * Service Worker for handling push notifications
 * Place this file at the root of your Next.js public directory: public/sw.js
 */

// Handle push notification events
self.addEventListener('push', function (event) {
  if (!event.data) {
    console.log('Push event but no data')
    return
  }

  let notificationData
  try {
    notificationData = event.data.json()
  } catch (e) {
    notificationData = {
      title: 'New Notification',
      body: event.data.text(),
    }
  }

  const options = {
    body: notificationData.body,
    icon: '/icon-192x192.png',
    badge: '/badge-72x72.png',
    tag: notificationData.tag || 'notification',
    requireInteraction: false,
    actions: notificationData.actions || [],
    ...notificationData.options,
  }

  event.waitUntil(
    self.registration.showNotification(notificationData.title || 'Notification', options)
  )
})

// Handle notification click events
self.addEventListener('notificationclick', function (event) {
  event.notification.close()

  const urlToOpen = event.notification.data?.url || '/'

  event.waitUntil(
    clients
      .matchAll({
        type: 'window',
        includeUncontrolled: true,
      })
      .then(function (clientList) {
        // Check if app is already open
        for (let i = 0; i < clientList.length; i++) {
          const client = clientList[i]
          if (client.url === urlToOpen && 'focus' in client) {
            return client.focus()
          }
        }
        // If not open, open new window
        if (clients.openWindow) {
          return clients.openWindow(urlToOpen)
        }
      })
  )
})

// Handle notification close events
self.addEventListener('notificationclose', function (event) {
  console.log('Notification closed:', event.notification.tag)
})

// Handle background sync for failed requests
self.addEventListener('sync', function (event) {
  if (event.tag === 'sync-posts') {
    event.waitUntil(
      // Retry failed post creations
      syncFailedPosts()
    )
  }
})

async function syncFailedPosts() {
  try {
    const db = await openIndexedDB()
    const failedPosts = await getFailedPosts(db)

    for (const post of failedPosts) {
      try {
        const response = await fetch('/api/posts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(post.data),
        })

        if (response.ok) {
          await removeFailedPost(db, post.id)
        }
      } catch (e) {
        console.error('Failed to sync post:', e)
      }
    }
  } catch (e) {
    console.error('Sync failed:', e)
  }
}

function openIndexedDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('LocalPoliticalEngagement', 1)

    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)

    request.onupgradeneeded = (event) => {
      const db = event.target.result
      if (!db.objectStoreNames.contains('failedPosts')) {
        db.createObjectStore('failedPosts', { keyPath: 'id' })
      }
    }
  })
}

function getFailedPosts(db) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction('failedPosts', 'readonly')
    const store = tx.objectStore('failedPosts')
    const request = store.getAll()

    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
  })
}

function removeFailedPost(db, id) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction('failedPosts', 'readwrite')
    const store = tx.objectStore('failedPosts')
    const request = store.delete(id)

    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve()
  })
}
