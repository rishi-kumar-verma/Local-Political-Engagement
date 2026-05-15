# API Integration & Implementation Guide

## Overview
This guide covers the complete implementation of authentication, image uploads, real data integration, geolocation, push notifications, and auth persistence in the Local Political Engagement application.

---

## Table of Contents
1. [Backend API Setup](#backend-api-setup)
2. [Authentication Implementation](#authentication-implementation)
3. [Image Upload & Storage](#image-upload--storage)
4. [Real Data Integration](#real-data-integration)
5. [Geolocation & Ward Selection](#geolocation--ward-selection)
6. [Push Notifications](#push-notifications)
7. [Auth Persistence](#auth-persistence)
8. [Frontend Integration](#frontend-integration)
9. [Environment Setup](#environment-setup)
10. [Testing & Deployment](#testing--deployment)

---

## Backend API Setup

### Overview
The production API is implemented in `apps/api/app/main.py` with complete CRUD operations in `apps/api/app/crud.py`.

### Key Features
- **FastAPI** framework for high-performance async APIs
- **Motor** for async MongoDB operations
- **JWT** authentication with access & refresh tokens
- **S3** integration for image storage
- **CORS** support for frontend communication

### Running the Backend
```bash
cd apps/api

# Install dependencies
pip install -r requirements.txt

# Set up environment
cp .env.example .env
# Edit .env with your configuration

# Run server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Database Indexes
Create these indexes for optimal performance:
```javascript
// MongoDB commands
db.users.createIndex({ phone: 1 })
db.users.createIndex({ aadhaar: 1 })
db.users.createIndex({ name: "text" })
db.users.createIndex({ ward_number: 1 })

db.posts.createIndex({ created_at: -1 })
db.posts.createIndex({ ward_number: 1 })
db.posts.createIndex({ category: 1 })
db.posts.createIndex({ status: 1 })
db.posts.createIndex({ title: "text", description: "text" })
db.posts.createIndex({ creator_id: 1 })

db.votes.createIndex({ post_id: 1, user_id: 1 }, { unique: true })
db.ratings.createIndex({ user_id: 1 })
db.ratings.createIndex({ created_at: -1 })

db.wards.createIndex({ ward_number: 1 }, { unique: true })
db.wards.createIndex({ "location": "2dsphere" })

db.refresh_tokens.createIndex({ expires_at: 1 }, { expireAfterSeconds: 0 })
```

---

## Authentication Implementation

### Endpoints Overview

#### 1. OTP-Based Authentication
```bash
# Send OTP
POST /auth/send-otp
{
  "phone_number": "+91-xxxx-xxxx-xxxx"
}

# Verify OTP
POST /auth/verify-otp
{
  "phone_number": "+91-xxxx-xxxx-xxxx",
  "otp": "123456"
}
```

#### 2. Aadhaar-Based Authentication
```bash
# Verify Aadhaar
POST /auth/verify-aadhaar
{
  "aadhaar": "1234 5678 9012 3456",
  "name": "John Doe",
  "phone_number": "+91-xxxx-xxxx-xxxx",
  "role": "citizen"
}
```

#### 3. Token Management
```bash
# Get current user
GET /auth/me
Headers: Authorization: Bearer <access_token>

# Refresh token
POST /auth/refresh
Cookies: refresh_token=<token>

# Logout
POST /auth/logout
Headers: Authorization: Bearer <access_token>
```

### Frontend Integration
```typescript
// In your Next.js app
import { useAuth } from '@/lib/useAuth'
import { verifyOTP, verifyAadhaar, logout } from '@/lib/apiClient'

export default function LoginPage() {
  const { user, loading, isAuthenticated } = useAuth()

  const handleOTPLogin = async (phone: string, otp: string) => {
    const result = await verifyOTP(phone, otp)
    // Token is automatically saved in localStorage
  }

  const handleAadhaarLogin = async (aadhaar: string, name: string) => {
    const result = await verifyAadhaar(aadhaar, name)
  }

  const handleLogout = async () => {
    await logout()
  }

  if (isAuthenticated) {
    return <div>Welcome, {user.name}!</div>
  }

  return <LoginForm />
}
```

---

## Image Upload & Storage

### S3 Configuration
```bash
# Set up AWS credentials in .env
S3_BUCKET=local-political-engagement-uploads
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
```

### Upload Endpoint
```bash
POST /upload
Headers: 
  - Authorization: Bearer <token>
  - Content-Type: multipart/form-data
Body:
  - file: <binary>

Response:
{
  "status": "success",
  "url": "https://bucket.s3.amazonaws.com/uploads/...",
  "filename": "photo.jpg"
}
```

### Frontend Usage
```typescript
import { uploadFile } from '@/lib/apiClient'

async function handleImageUpload(file: File) {
  try {
    const result = await uploadFile(file)
    console.log('Image URL:', result.url)
    return result.url
  } catch (error) {
    console.error('Upload failed:', error)
  }
}
```

### Best Practices
1. **Validate file type**: Only accept images (jpeg, png, webp)
2. **Size limits**: Maximum 10MB per file
3. **Unique names**: Files are stored with UUID prefix
4. **Public access**: Files are made publicly accessible via S3
5. **CDN**: Consider CloudFront for faster delivery

---

## Real Data Integration

### Posts/Issues Endpoints

#### Create Post
```bash
POST /posts
Headers: Authorization: Bearer <token>
Body:
{
  "title": "Pothole on Main Street",
  "description": "Large pothole that needs repair",
  "category": "infrastructure",
  "image_url": "https://...",
  "latitude": 12.345,
  "longitude": 67.890,
  "ward_number": 5
}
```

#### List Posts
```bash
GET /posts?ward=5&category=infrastructure&status=open&limit=50&skip=0
Response: Array of posts with full details
```

#### Get Post Details
```bash
GET /posts/{post_id}
Response:
{
  "_id": "...",
  "title": "...",
  "description": "...",
  "creator": { name, avatar },
  "votes": 150,
  "comments": [...],
  "status": "open",
  "created_at": "...",
  "updated_at": "..."
}
```

#### Update Post
```bash
PUT /posts/{post_id}
Headers: Authorization: Bearer <token>
Body:
{
  "status": "in_progress",
  "title": "Updated title",
  "description": "Updated description"
}
```

#### Delete Post
```bash
DELETE /posts/{post_id}
Headers: Authorization: Bearer <token>
```

### Frontend Integration
```typescript
import { 
  createPost, 
  getPostsByWard, 
  votePost, 
  addComment,
  searchPosts 
} from '@/lib/apiClient'

// Create new post
const post = await createPost({
  title: 'Issue title',
  description: 'Detailed description',
  category: 'infrastructure',
  image_url: uploadedUrl,
  latitude: userLat,
  longitude: userLng,
  ward_number: userWardNumber
})

// Fetch posts for user's ward
const posts = await getPostsByWard(wardNumber)

// Vote for a post
await votePost(postId)

// Add comment
await addComment(postId, 'Great initiative!')

// Search posts
const results = await searchPosts('pothole')
```

### Data Categories
```typescript
const categories = [
  'infrastructure',  // Roads, drains, etc.
  'health',         // Hospitals, clinics
  'education',      // Schools, colleges
  'sanitation',     // Garbage, water
  'electricity',    // Power supply
  'public_safety',  // Police, security
  'environment',    // Trees, pollution
  'other'
]

const statuses = [
  'open',           // Newly created
  'in_progress',    // Being worked on
  'completed',      // Finished
  'rejected',       // Not valid
  'on_hold'         // Suspended
]
```

---

## Geolocation & Ward Selection

### Geolocation Utilities
```typescript
import { 
  getUserLocation, 
  findWardByLocation, 
  getAllWards,
  selectUserWard,
  calculateDistance
} from '@/lib/geolocation'

// Get user's current location
const location = await getUserLocation()
console.log(`Latitude: ${location.latitude}, Longitude: ${location.longitude}`)

// Find ward by location
const ward = await findWardByLocation(
  location.latitude, 
  location.longitude,
  apiBase
)

// Get all wards
const wards = await getAllWards(apiBase)

// Select ward for user
await selectUserWard(ward.ward_number, apiBase, token)

// Calculate distance
const distance = calculateDistance(lat1, lon1, lat2, lon2)
```

### Ward Selection Flow
```typescript
export function WardSelectionComponent() {
  const [location, setLocation] = useState<Location | null>(null)
  const [ward, setWard] = useState<Ward | null>(null)
  const [wards, setWards] = useState<Ward[]>([])

  useEffect(() => {
    // Attempt automatic location detection
    getUserLocation()
      .then(async (loc) => {
        setLocation(loc)
        const foundWard = await findWardByLocation(
          loc.latitude, 
          loc.longitude,
          API_BASE
        )
        setWard(foundWard)
      })
      .catch((error) => {
        console.error('Location access denied:', error)
        // Show manual selection
      })

    // Load all wards as fallback
    getAllWards(API_BASE).then(setWards)
  }, [])

  const handleSelectWard = async (wardNumber: number) => {
    await selectUserWard(wardNumber, API_BASE, token)
    // Redirect to next step
  }

  return (
    <div>
      {ward ? (
        <div>
          <p>Detected Ward: {ward.name}</p>
          <button onClick={() => handleSelectWard(ward.ward_number)}>
            Confirm
          </button>
        </div>
      ) : (
        <div>
          <p>Select your ward:</p>
          <select onChange={(e) => handleSelectWard(parseInt(e.target.value))}>
            {wards.map((w) => (
              <option key={w.ward_number} value={w.ward_number}>
                {w.name} (Ward {w.ward_number})
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  )
}
```

### Ward Data Structure
```typescript
interface Ward {
  ward_number: number
  name: string
  location: {
    type: 'Point'
    coordinates: [number, number]  // [longitude, latitude]
  }
  boundary?: {
    type: 'Polygon'
    coordinates: number[][][]
  }
  description?: string
  total_population?: number
  area_sq_km?: number
  council_members?: string[]
}
```

---

## Push Notifications

### Setup

#### 1. Generate VAPID Keys
```bash
# Install web-push globally
npm install -g web-push

# Generate keys
web-push generate-vapid-keys

# Add to .env
VAPID_PUBLIC_KEY=...
VAPID_PRIVATE_KEY=...
```

#### 2. Service Worker
The service worker is located at `public/sw.js` and handles:
- Push notification events
- Notification clicks
- Background sync for offline posts

#### 3. Backend Endpoints
```bash
# Subscribe to notifications
POST /notifications/subscribe
Headers: Authorization: Bearer <token>
Body: {
  "subscription": { /* PushSubscription object */ }
}

# Set preferences
POST /notifications/preferences
Headers: Authorization: Bearer <token>
Body: {
  "email_notifications": true,
  "push_notifications": true,
  "sms_notifications": false
}

# Get preferences
GET /notifications/preferences
Headers: Authorization: Bearer <token>
```

### Frontend Implementation
```typescript
import { 
  setupPushNotifications,
  getNotificationPreferences,
  setNotificationPreferences 
} from '@/lib/notifications'

// Setup on app load
useEffect(() => {
  const vapidKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
  if (vapidKey && user) {
    setupPushNotifications(API_BASE, token, vapidKey)
      .catch(console.error)
  }
}, [user, token])

// Manage preferences
async function updateNotificationSettings() {
  const currentPrefs = await getNotificationPreferences(API_BASE, token)
  
  await setNotificationPreferences({
    ...currentPrefs,
    push_notifications: true,
    email_notifications: true
  }, API_BASE, token)
}
```

### Sending Notifications (Backend)
```python
# In your backend notification service
from pywebpush import webpush, WebPushException

async def send_notification_to_user(user_id: str, notification_data: dict):
    subscription = await crud.get_push_subscription(user_id)
    
    if not subscription:
        return
    
    try:
        webpush(
            subscription_info=subscription['subscription'],
            data=json.dumps(notification_data),
            vapid_private_key=os.getenv('VAPID_PRIVATE_KEY'),
            vapid_claims={
                "sub": f"mailto:{os.getenv('ADMIN_EMAIL')}"
            }
        )
    except WebPushException as e:
        if e.response.status_code == 410:
            # Subscription expired
            await crud.delete_push_subscription(user_id)
        else:
            raise
```

### Notification Events
Push notifications can be triggered for:
- New posts in user's ward
- Votes on user's posts
- Comments on user's posts
- Post status changes
- Rating updates
- System announcements

---

## Auth Persistence

### useAuth Hook
The enhanced `useAuth` hook provides:
- Automatic session restoration on page reload
- Periodic session validation
- Token refresh on expiry
- Logout with cleanup

```typescript
import { useAuth } from '@/lib/useAuth'

export function ProtectedComponent() {
  const { 
    user, 
    loading, 
    token, 
    isAuthenticated,
    logout, 
    refreshAuth 
  } = useAuth()

  if (loading) return <Spinner />

  if (!isAuthenticated) {
    return <Redirect to="/login" />
  }

  return (
    <div>
      <h1>Welcome, {user.name}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
```

### Local Storage Keys
```typescript
// Session data
localStorage.setItem('auth_session', JSON.stringify({
  user: userObject,
  token: accessToken,
  timestamp: isoDateString
}))

// Individual tokens
localStorage.setItem('access_token', accessToken)
localStorage.setItem('refresh_token', refreshToken)
```

### Session Validation
The hook automatically:
1. Checks session validity on mount
2. Verifies with backend every 60 seconds
3. Refreshes token if expired
4. Clears session if refresh fails

---

## Frontend Integration

### Complete Login Flow
```typescript
'use client'
import { useState } from 'react'
import { useAuth } from '@/lib/useAuth'
import { verifyOTP, verifyAadhaar } from '@/lib/apiClient'
import { getUserLocation, findWardByLocation } from '@/lib/geolocation'
import { useRouter } from 'next/navigation'

export default function OnboardingFlow() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const [step, setStep] = useState('auth') // auth -> ward -> complete
  const [location, setLocation] = useState(null)

  const handleAuthSuccess = async (userData) => {
    // Try to get location for ward selection
    try {
      const loc = await getUserLocation()
      setLocation(loc)
      const ward = await findWardByLocation(loc.latitude, loc.longitude, API_BASE)
      if (ward) {
        // Auto-select ward
        setStep('complete')
        router.push('/feed')
      } else {
        setStep('ward')
      }
    } catch (e) {
      // Skip to ward selection
      setStep('ward')
    }
  }

  if (isAuthenticated) {
    return <div>Already logged in. <Link href="/feed">Go to Feed</Link></div>
  }

  return (
    <div>
      {step === 'auth' && <AuthForm onSuccess={handleAuthSuccess} />}
      {step === 'ward' && <WardSelection location={location} />}
      {step === 'complete' && <CompleteProfile />}
    </div>
  )
}
```

### Protected Routes
```typescript
// middleware.ts
import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('access_token')?.value

  // Routes that require authentication
  const protectedRoutes = ['/feed', '/post', '/profile', '/settings']
  
  if (protectedRoutes.some(route => request.nextUrl.pathname.startsWith(route))) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
}
```

---

## Environment Setup

### Backend (.env)
```bash
# Database
MONGO_URL=mongodb://localhost:27017/local_political_engagement

# JWT
JWT_SECRET=dev-secret-key-change-in-prod

# AWS S3
S3_BUCKET=my-bucket
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=***
AWS_SECRET_ACCESS_KEY=***

# CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:3001

# VAPID Keys
VAPID_PUBLIC_KEY=***
VAPID_PRIVATE_KEY=***
```

### Frontend (.env.local)
```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_USE_MOCK=false
NEXT_PUBLIC_VAPID_PUBLIC_KEY=***
```

### Development Setup
```bash
# 1. Start MongoDB
mongod

# 2. Start Backend
cd apps/api
python -m uvicorn app.main:app --reload

# 3. Start Frontend
cd apps/web
npm run dev

# Access at http://localhost:3000
```

---

## Testing & Deployment

### Testing Authentication
```bash
# Test OTP flow
curl -X POST http://localhost:8000/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone_number": "+91-9999999999"}'

# Verify with OTP (default: 123456)
curl -X POST http://localhost:8000/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone_number": "+91-9999999999", "otp": "123456"}'
```

### Testing Image Upload
```bash
# Upload image
curl -X POST http://localhost:8000/upload \
  -H "Authorization: Bearer <token>" \
  -F "file=@image.jpg"
```

### Production Checklist
- [ ] Update `JWT_SECRET` to strong value
- [ ] Configure S3 bucket with CORS
- [ ] Set `CORS_ORIGINS` to production domain
- [ ] Generate VAPID keys for push notifications
- [ ] Configure email service for notifications
- [ ] Set up MongoDB backups
- [ ] Enable HTTPS
- [ ] Configure error tracking (Sentry)
- [ ] Set up monitoring and logging
- [ ] Configure rate limiting
- [ ] Test all authentication flows
- [ ] Test image upload and storage
- [ ] Test push notifications
- [ ] Load test the API

### Deployment (Docker)
```bash
# Build containers
docker-compose build

# Run
docker-compose up -d

# Check logs
docker-compose logs -f api
docker-compose logs -f web
```

---

## Troubleshooting

### Common Issues

#### 1. CORS Errors
**Problem**: Requests from frontend fail with CORS error
**Solution**: 
- Check `CORS_ORIGINS` in backend .env
- Ensure frontend URL matches exactly (including protocol)

#### 2. Token Expiration
**Problem**: User gets logged out unexpectedly
**Solution**:
- Check `ACCESS_TOKEN_EXPIRE_MINUTES` in auth.py
- Implement token refresh before expiry
- Clear old tokens from localStorage

#### 3. Image Upload Fails
**Problem**: S3 upload returns error
**Solution**:
- Verify S3 bucket name and region
- Check AWS credentials
- Ensure bucket has public-read ACL
- Verify CORS config on S3 bucket

#### 4. Push Notifications Not Working
**Problem**: Notifications not received
**Solution**:
- Verify VAPID keys are correct
- Check service worker registration
- Enable notifications permission in browser
- Check browser console for errors

#### 5. Geolocation Not Working
**Problem**: Location detection fails
**Solution**:
- Use HTTPS (required for geolocation)
- Check browser location permission
- Implement fallback to manual selection
- Test with different browsers

---

## API Documentation

Full API documentation available at:
- `/docs` - Swagger UI (when running backend)
- `/redoc` - ReDoc UI

---

## Support
For issues or questions, refer to:
- [Project Requirements](../appRequirementDocument.md)
- [Implementation Summary](../IMPLEMENTATION_SUMMARY.md)
- Backend API docs at `http://localhost:8000/docs`
