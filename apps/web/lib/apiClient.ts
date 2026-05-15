const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001'
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true'
import { authHeader } from './auth'
import { mockApi } from './mockData'
export { saveToken, getToken } from './auth'

function buildHeaders(base: Record<string, string> = {}) {
  return { ...base, ...authHeader() }
}

async function parseJson<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    const message = data?.detail || data?.message || `Request failed with status ${res.status}`
    throw new Error(message)
  }
  return data as T
}

function normalizePost(post: any) {
  if (!post || typeof post !== 'object') return post
  if (post.upvotes !== undefined && post.votes === undefined) {
    post.votes = post.upvotes
  }
  if (post.votes !== undefined && post.upvotes === undefined) {
    post.upvotes = post.votes
  }
  return post
}

function normalizePosts(posts: any[]) {
  return Array.isArray(posts) ? posts.map(normalizePost) : posts
}

function unwrapResponse<T>(data: any, key?: string): T {
  if (key && data?.[key] !== undefined) {
    return data[key]
  }
  if (data?.posts !== undefined) return normalizePosts(data.posts) as T
  if (data?.post !== undefined) return normalizePost(data.post) as T
  if (data?.user !== undefined && Object.keys(data).length === 1) return data.user as T
  if (data?.user !== undefined && key === 'user') return data.user as T
  if (data?.leaders !== undefined) return data.leaders as T
  if (data?.wards !== undefined) return data.wards as T
  return data as T
}

async function isApiAvailable(): Promise<boolean> {
  if (USE_MOCK) return false
  try {
    const res = await fetch(`${API_BASE}/health`, { method: 'GET' })
    return res.ok
  } catch {
    return false
  }
}

async function fetchWithFallback<T>(
  fetcher: () => Promise<T>,
  mockFn: () => Promise<T>,
  endpoint: string
): Promise<T> {
  if (USE_MOCK) {
    console.log(`[MOCK] Using mock for ${endpoint}`)
    return mockFn()
  }

  try {
    return await fetcher()
  } catch (error) {
    console.warn(`[API] Failed to fetch ${endpoint}, falling back to mock:`, error)
    return mockFn()
  }
}

export async function fetchPosts() {
  return fetchWithFallback(
    async () => {
      const res = await fetch(`${API_BASE}/posts`, { credentials: 'include' })
      const data = await parseJson<any>(res)
      return unwrapResponse<any[]>(data, 'posts')
    },
    () => mockApi.fetchPosts(),
    'fetchPosts'
  )
}

export async function aadhaarLogin(name: string, aadhaar: string, role = 'citizen') {
  return fetchWithFallback(
    async () => {
      const res = await fetch(`${API_BASE}/auth/aadhaar`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, aadhaar, role }),
      })
      const data = await parseJson<any>(res)
      return unwrapResponse<any>(data, 'user')
    },
    () => mockApi.aadhaarLogin(name, aadhaar, role),
    'aadhaarLogin'
  )
}

export async function uploadFile(file: File) {
  return fetchWithFallback(
    async () => {
      const form = new FormData()
      form.append('file', file)
      const res = await fetch(`${API_BASE}/upload`, {
        method: 'POST',
        body: form,
        credentials: 'include',
        headers: authHeader(),
      })
      return parseJson<any>(res)
    },
    () => mockApi.uploadFile(file),
    'uploadFile'
  )
}

export async function registerPolitician(name: string, aadhaar: string, leader_id?: string) {
  return fetchWithFallback(
    async () => {
      const res = await fetch(`${API_BASE}/politicians/register`, {
        method: 'POST',
        credentials: 'include',
        headers: buildHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ name, aadhaar, leader_id }),
      })
      return parseJson<any>(res)
    },
    () => mockApi.registerPolitician(name, aadhaar, leader_id),
    'registerPolitician'
  )
}

export async function ratePolitician(politician_id: string, score: number, comment?: string) {
  return fetchWithFallback(
    async () => {
      const res = await fetch(`${API_BASE}/politicians/${politician_id}/rate`, {
        method: 'POST',
        credentials: 'include',
        headers: buildHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ politician_id, score, comment }),
      })
      return parseJson<any>(res)
    },
    () => mockApi.ratePolitician(politician_id, score, comment),
    'ratePolitician'
  )
}

export async function approvePolitician(user_id: string) {
  return fetchWithFallback(
    async () => {
      const res = await fetch(`${API_BASE}/admin/approve-politician/${user_id}`, {
        method: 'POST',
        credentials: 'include',
        headers: authHeader(),
      })
      return parseJson<any>(res)
    },
    () => mockApi.approvePolitician(user_id),
    'approvePolitician'
  )
}

export async function createPost(payload: any) {
  return fetchWithFallback(
    async () => {
      const res = await fetch(`${API_BASE}/posts`, {
        method: 'POST',
        credentials: 'include',
        headers: buildHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(payload),
      })
      const data = await parseJson<any>(res)
      return unwrapResponse<any>(data, 'post')
    },
    () => mockApi.createPost(payload),
    'createPost'
  )
}

export async function getPendingPoliticians() {
  return fetchWithFallback(
    async () => {
      const res = await fetch(`${API_BASE}/admin/pending-politicians`, {
        credentials: 'include',
        headers: authHeader(),
      })
      return parseJson<any>(res)
    },
    () => mockApi.getPendingPoliticians(),
    'getPendingPoliticians'
  )
}

// Check if currently using mock API
export function isUsingMock(): boolean {
  return USE_MOCK
}

export async function updateProfile(updates: any) {
  return fetchWithFallback(
    async () => {
      const res = await fetch(`${API_BASE}/auth/profile`, {
        method: 'PUT',
        credentials: 'include',
        headers: buildHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(updates),
      })
      if (!res.ok) throw new Error('Failed to update profile')
      return parseJson<any>(res)
    },
    () => mockApi.updateProfile(updates),
    'updateProfile'
  )
}

export async function sendOTP(phoneNumber: string) {
  const res = await fetch(`${API_BASE}/auth/send-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone_number: phoneNumber }),
  })
  return parseJson<any>(res)
}

export async function verifyOTP(phoneNumber: string, otp: string) {
  const res = await fetch(`${API_BASE}/auth/verify-otp`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone_number: phoneNumber, otp }),
  })
  const data = await parseJson<any>(res)
  if (data.access_token) {
    localStorage.setItem('access_token', data.access_token)
  }
  return data
}

export async function verifyAadhaar(aadhaar: string, name: string, phoneNumber?: string, role: string = 'citizen') {
  const res = await fetch(`${API_BASE}/auth/verify-aadhaar`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ aadhaar, name, phone_number: phoneNumber, role }),
  })
  const data = await parseJson<any>(res)
  if (data.access_token) {
    localStorage.setItem('access_token', data.access_token)
  }
  return data
}

export async function logout() {
  try {
    await fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
      headers: authHeader(),
    })
  } catch (e) {
    console.warn('Logout failed:', e)
  }
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
}

export async function refreshAccessToken() {
  const res = await fetch(`${API_BASE}/auth/refresh`, {
    method: 'POST',
    credentials: 'include',
  })
  const data = await parseJson<any>(res)
  if (data.access_token) {
    localStorage.setItem('access_token', data.access_token)
  }
  return data
}

export async function getPost(postId: string) {
  const res = await fetch(`${API_BASE}/posts/${postId}`)
  const data = await parseJson<any>(res)
  return unwrapResponse<any>(data, 'post')
}

export async function updatePost(postId: string, updates: any) {
  const res = await fetch(`${API_BASE}/posts/${postId}`, {
    method: 'PUT',
    credentials: 'include',
    headers: buildHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(updates),
  })
  const data = await parseJson<any>(res)
  return unwrapResponse<any>(data, 'post')
}

export async function deletePost(postId: string) {
  const res = await fetch(`${API_BASE}/posts/${postId}`, {
    method: 'DELETE',
    credentials: 'include',
    headers: authHeader(),
  })
  const data = await parseJson<any>(res)
  return data
}

export async function getPostsByWard(wardNumber: number, limit: number = 50, skip: number = 0) {
  const res = await fetch(`${API_BASE}/posts?ward=${wardNumber}&limit=${limit}&skip=${skip}`)
  const data = await parseJson<any>(res)
  return unwrapResponse<any>(data, 'posts')
}

export async function searchPosts(query: string, limit: number = 50) {
  const res = await fetch(`${API_BASE}/search/posts?q=${encodeURIComponent(query)}&limit=${limit}`)
  return parseJson<any>(res)
}

export async function votePost(postId: string) {
  const res = await fetch(`${API_BASE}/posts/${postId}/vote`, {
    method: 'POST',
    credentials: 'include',
    headers: authHeader(),
  })
  return parseJson<any>(res)
}

export async function unvotePost(postId: string) {
  const res = await fetch(`${API_BASE}/posts/${postId}/vote`, {
    method: 'DELETE',
    credentials: 'include',
    headers: authHeader(),
  })
  return parseJson<any>(res)
}

export async function addComment(postId: string, text: string) {
  const res = await fetch(`${API_BASE}/posts/${postId}/comments`, {
    method: 'POST',
    credentials: 'include',
    headers: buildHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ text }),
  })
  return parseJson<any>(res)
}

export async function getComments(postId: string, limit: number = 50, skip: number = 0) {
  const res = await fetch(`${API_BASE}/posts/${postId}/comments?limit=${limit}&skip=${skip}`)
  return parseJson<any>(res)
}

export async function rateUser(userId: string, score: number, comment?: string) {
  const res = await fetch(`${API_BASE}/users/${userId}/rate`, {
    method: 'POST',
    credentials: 'include',
    headers: buildHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ score, comment }),
  })
  return parseJson<any>(res)
}

export async function getUserRatings(userId: string, limit: number = 50) {
  const res = await fetch(`${API_BASE}/users/${userId}/ratings?limit=${limit}`)
  return parseJson<any>(res)
}

export async function getUserProfile(userId: string) {
  const res = await fetch(`${API_BASE}/users/${userId}`)
  return parseJson<any>(res)
}

export async function searchUsers(query: string, limit: number = 50) {
  const res = await fetch(`${API_BASE}/search/users?q=${encodeURIComponent(query)}&limit=${limit}`)
  return parseJson<any>(res)
}

export async function getWards() {
  const res = await fetch(`${API_BASE}/wards`)
  return unwrapResponse<any>(await parseJson<any>(res), 'wards')
}

export async function findWardByLocation(latitude: number, longitude: number) {
  const res = await fetch(`${API_BASE}/wards/find-by-location?latitude=${latitude}&longitude=${longitude}`)
  return parseJson<any>(res)
}

export async function selectWard(wardNumber: number) {
  const res = await fetch(`${API_BASE}/users/select-ward`, {
    method: 'PUT',
    credentials: 'include',
    headers: buildHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ ward_number: wardNumber }),
  })
  return parseJson<any>(res)
}

export async function subscribeToNotifications(subscription: any) {
  const res = await fetch(`${API_BASE}/notifications/subscribe`, {
    method: 'POST',
    credentials: 'include',
    headers: buildHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ subscription }),
  })
  return parseJson<any>(res)
}

export async function setNotificationPreferences(preferences: any) {
  const res = await fetch(`${API_BASE}/notifications/preferences`, {
    method: 'POST',
    credentials: 'include',
    headers: buildHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(preferences),
  })
  return parseJson<any>(res)
}

export async function getNotificationPreferences() {
  const res = await fetch(`${API_BASE}/notifications/preferences`, {
    credentials: 'include',
    headers: authHeader(),
  })
  return parseJson<any>(res)
}
