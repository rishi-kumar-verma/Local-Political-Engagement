# Testing Guide - Backend API & Frontend Integration

## Overview
This guide covers testing all implemented features for the Local Political Engagement application.

---

## Table of Contents
1. [Setup for Testing](#setup-for-testing)
2. [Backend API Testing](#backend-api-testing)
3. [Frontend Testing](#frontend-testing)
4. [Integration Testing](#integration-testing)
5. [Performance Testing](#performance-testing)
6. [Security Testing](#security-testing)

---

## Setup for Testing

### Prerequisites
- Python 3.8+
- Node.js 18+
- MongoDB running locally
- Postman or similar API testing tool
- Browser DevTools

### Start Test Environment
```bash
# Terminal 1: MongoDB
mongod --dbpath ./data

# Terminal 2: Backend
cd apps/api
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000

# Terminal 3: Frontend
cd apps/web
npm run dev
# Access at http://localhost:3000

# Terminal 4: Testing terminal
# Use for running test commands
```

---

## Backend API Testing

### 1. Health Check
```bash
# Test endpoint availability
curl -X GET http://localhost:8000/health

# Expected Response:
# {"status":"ok","timestamp":"...","version":"1.0.0"}
```

### 2. Authentication Testing

#### Test OTP Send
```bash
curl -X POST http://localhost:8000/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{
    "phone_number": "+91-9999999999"
  }'

# Expected Response:
# {
#   "status": "success",
#   "message": "OTP sent successfully",
#   "phone": "+91-9999999999",
#   "demo_otp": "123456"
# }
```

#### Test OTP Verify
```bash
# Note: Use the demo_otp from response above
curl -X POST http://localhost:8000/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{
    "phone_number": "+91-9999999999",
    "otp": "123456"
  }'

# Expected Response includes:
# {
#   "status": "success",
#   "user": {...},
#   "access_token": "eyJ...",
#   "refresh_token": "eyJ..."
# }

# Save the access_token for subsequent requests
export TOKEN="eyJ..."
```

#### Test Aadhaar Verification
```bash
curl -X POST http://localhost:8000/auth/verify-aadhaar \
  -H "Content-Type: application/json" \
  -d '{
    "aadhaar": "1234 5678 9012 3456",
    "name": "John Doe",
    "phone_number": "+91-9999999999",
    "role": "citizen"
  }'

# Expected Response:
# {
#   "status": "success",
#   "user": {
#     "_id": "...",
#     "name": "John Doe",
#     "aadhaar": "1234 5678 9012 3456",
#     "ward_number": 5,
#     "verified": true
#   },
#   "access_token": "...",
#   "token_type": "bearer"
# }
```

#### Test Get Current User
```bash
curl -X GET http://localhost:8000/auth/me \
  -H "Authorization: Bearer $TOKEN"

# Expected: User object with all fields
```

#### Test Token Refresh
```bash
curl -X POST http://localhost:8000/auth/refresh \
  -b "refresh_token=$REFRESH_TOKEN"

# Expected: New access_token
```

#### Test Logout
```bash
curl -X POST http://localhost:8000/auth/logout \
  -H "Authorization: Bearer $TOKEN" \
  -b "refresh_token=$REFRESH_TOKEN"

# Expected:
# {"status": "success", "message": "Logged out"}
```

### 3. Upload Testing

#### Upload Image
```bash
# Create a test image
echo "fake image data" > test.jpg

curl -X POST http://localhost:8000/upload \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@test.jpg"

# Expected Response:
# {
#   "status": "success",
#   "url": "https://bucket.s3.amazonaws.com/uploads/...",
#   "filename": "test.jpg"
# }

# Save URL for post creation
export IMAGE_URL="https://bucket.s3.amazonaws.com/..."
```

#### Test Upload Validation
```bash
# Test file type rejection
echo "<?php echo 'hello'; ?>" > script.php

curl -X POST http://localhost:8000/upload \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@script.php"

# Expected: 400 Bad Request - Invalid file type
```

### 4. Posts/Issues Testing

#### Create Post
```bash
curl -X POST http://localhost:8000/posts \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Post",
    "description": "This is a test post",
    "category": "infrastructure",
    "image_url": "'$IMAGE_URL'",
    "latitude": 12.345,
    "longitude": 67.890,
    "ward_number": 5
  }'

# Expected Response includes:
# {
#   "_id": "...",
#   "title": "Test Post",
#   "status": "open",
#   "votes": 0,
#   "creator_id": "..."
# }

# Save the _id
export POST_ID="..."
```

#### List Posts
```bash
curl -X GET "http://localhost:8000/posts?ward=5&limit=10&skip=0"

# Expected: Array of posts
```

#### Get Post Details
```bash
curl -X GET http://localhost:8000/posts/$POST_ID

# Expected: Full post object with comments
```

#### Update Post
```bash
curl -X PUT http://localhost:8000/posts/$POST_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "in_progress",
    "title": "Updated Title"
  }'

# Expected: Updated post object
```

#### Vote on Post
```bash
curl -X POST http://localhost:8000/posts/$POST_ID/vote \
  -H "Authorization: Bearer $TOKEN"

# Expected: Incremented vote count
```

#### Duplicate Vote Test (should fail)
```bash
curl -X POST http://localhost:8000/posts/$POST_ID/vote \
  -H "Authorization: Bearer $TOKEN"

# Expected: 400 Bad Request - Already voted
```

#### Remove Vote
```bash
curl -X DELETE http://localhost:8000/posts/$POST_ID/vote \
  -H "Authorization: Bearer $TOKEN"

# Expected: Decremented vote count
```

#### Add Comment
```bash
curl -X POST http://localhost:8000/posts/$POST_ID/comments \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Great initiative!"
  }'

# Expected: Comment object with timestamp
```

#### Get Comments
```bash
curl -X GET http://localhost:8000/posts/$POST_ID/comments?limit=10&skip=0

# Expected: Array of comments
```

#### Search Posts
```bash
curl -X GET "http://localhost:8000/search/posts?q=infrastructure&limit=50"

# Expected: Array of matching posts
```

#### Delete Post
```bash
curl -X DELETE http://localhost:8000/posts/$POST_ID \
  -H "Authorization: Bearer $TOKEN"

# Expected:
# {"status": "success", "message": "Post deleted"}
```

### 5. Ward Testing

#### Get All Wards
```bash
curl -X GET http://localhost:8000/wards

# Expected: Array of ward objects
```

#### Find Ward by Location
```bash
curl -X GET "http://localhost:8000/wards/find-by-location?latitude=12.345&longitude=67.890"

# Expected: Ward object or error if not found
```

#### Select Ward
```bash
curl -X PUT http://localhost:8000/users/select-ward \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"ward_number": 5}'

# Expected: Updated user object with ward_number
```

### 6. Notifications Testing

#### Subscribe to Notifications
```bash
curl -X POST http://localhost:8000/notifications/subscribe \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "subscription": {
      "endpoint": "https://...",
      "keys": {"p256dh": "...", "auth": "..."}
    }
  }'

# Expected:
# {"status": "success", "message": "Subscribed to notifications"}
```

#### Set Preferences
```bash
curl -X POST http://localhost:8000/notifications/preferences \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "email_notifications": true,
    "push_notifications": true,
    "sms_notifications": false
  }'

# Expected:
# {"status": "success", "preferences": {...}}
```

#### Get Preferences
```bash
curl -X GET http://localhost:8000/notifications/preferences \
  -H "Authorization: Bearer $TOKEN"

# Expected: Current preferences object
```

### 7. Ratings Testing

#### Rate User
```bash
curl -X POST http://localhost:8000/users/$USER_ID/rate \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "score": 5,
    "comment": "Excellent work!"
  }'

# Expected: Rating object
```

#### Get Ratings
```bash
curl -X GET "http://localhost:8000/users/$USER_ID/ratings?limit=50"

# Expected: Array of ratings with average
```

---

## Frontend Testing

### 1. Authentication Testing

#### Test useAuth Hook
```typescript
import { useAuth } from '@/lib/useAuth'

export function TestAuthHook() {
  const { user, loading, isAuthenticated, token } = useAuth()

  console.log('User:', user)
  console.log('Authenticated:', isAuthenticated)
  console.log('Token exists:', !!token)
  console.log('Loading:', loading)

  return (
    <div>
      <p>Status: {isAuthenticated ? 'Logged In' : 'Logged Out'}</p>
      <p>User: {user?.name || 'N/A'}</p>
    </div>
  )
}
```

#### Test OTP Flow
```typescript
import { useState } from 'react'
import { sendOTP, verifyOTP } from '@/lib/apiClient'

export function TestOTPFlow() {
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState('phone')
  const [demoOtp, setDemoOtp] = useState('')

  const handleSendOTP = async () => {
    const result = await sendOTP(phone)
    setDemoOtp(result.demo_otp)
    setStep('otp')
  }

  const handleVerifyOTP = async () => {
    const result = await verifyOTP(phone, otp)
    console.log('Logged in:', result.user)
  }

  return (
    <div>
      {step === 'phone' ? (
        <>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} />
          <button onClick={handleSendOTP}>Send OTP</button>
          {demoOtp && <p>Demo OTP: {demoOtp}</p>}
        </>
      ) : (
        <>
          <input value={otp} onChange={(e) => setOtp(e.target.value)} />
          <button onClick={handleVerifyOTP}>Verify OTP</button>
        </>
      )}
    </div>
  )
}
```

### 2. Geolocation Testing

#### Test Location Detection
```typescript
import { getUserLocation, findWardByLocation } from '@/lib/geolocation'
import { useEffect, useState } from 'react'

export function TestGeolocation() {
  const [location, setLocation] = useState(null)
  const [ward, setWard] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    getUserLocation()
      .then(async (loc) => {
        setLocation(loc)
        const foundWard = await findWardByLocation(
          loc.latitude,
          loc.longitude,
          'http://localhost:8000'
        )
        setWard(foundWard)
      })
      .catch(setError)
  }, [])

  return (
    <div>
      {error && <p>Error: {error.message}</p>}
      {location && (
        <p>
          Location: {location.latitude.toFixed(4)},
          {location.longitude.toFixed(4)}
        </p>
      )}
      {ward && <p>Ward: {ward.name}</p>}
    </div>
  )
}
```

### 3. Image Upload Testing

#### Test File Upload
```typescript
import { uploadFile } from '@/lib/apiClient'
import { useState } from 'react'

export function TestImageUpload() {
  const [url, setUrl] = useState(null)
  const [error, setError] = useState(null)

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      const result = await uploadFile(file)
      setUrl(result.url)
      console.log('Uploaded:', result.url)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleUpload} />
      {error && <p>Error: {error}</p>}
      {url && <img src={url} alt="Uploaded" />}
    </div>
  )
}
```

### 4. Push Notifications Testing

#### Test Notification Setup
```typescript
import { setupPushNotifications } from '@/lib/notifications'
import { useEffect } from 'react'

export function TestNotifications() {
  useEffect(() => {
    setupPushNotifications(
      'http://localhost:8000',
      'your-token-here',
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
    )
      .then(() => console.log('Notifications ready'))
      .catch(console.error)
  }, [])

  return <p>Check console for notification setup status</p>
}
```

---

## Integration Testing

### Complete User Flow

#### 1. Onboarding Flow
```bash
# Step 1: Send OTP
curl -X POST http://localhost:8000/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone_number": "+91-9999999999"}'

# Step 2: Verify OTP (in browser)
# Use returned demo_otp

# Step 3: Check if user is detected (browser dev tools)
# localStorage.getItem('auth_session')

# Step 4: Select ward (in browser app)
# Should auto-detect location

# Step 5: Complete profile
# User should be redirected to dashboard
```

#### 2. Post Creation Flow
```bash
# Step 1: User authenticated

# Step 2: Upload image
curl -X POST http://localhost:8000/upload \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@image.jpg"

# Step 3: Create post with image
curl -X POST http://localhost:8000/posts \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Issue",
    "description": "Description",
    "category": "infrastructure",
    "image_url": "...",
    "ward_number": 5
  }'

# Step 4: Verify post appears in feed
# Check http://localhost:3000/feed

# Step 5: Vote on post (frontend)
# Vote count should increment
```

---

## Performance Testing

### Load Testing Posts
```bash
# Create multiple posts
for i in {1..100}; do
  curl -X POST http://localhost:8000/posts \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d "{
      \"title\": \"Post $i\",
      \"description\": \"Description $i\",
      \"category\": \"infrastructure\",
      \"ward_number\": 5
    }"
done
```

### Pagination Test
```bash
# Test different limits
curl -X GET "http://localhost:8000/posts?limit=10&skip=0"
curl -X GET "http://localhost:8000/posts?limit=10&skip=10"
curl -X GET "http://localhost:8000/posts?limit=50&skip=0"

# Verify response times are acceptable
```

---

## Security Testing

### 1. Authentication Security

#### Test Expired Token
```bash
# Get a valid token, wait for expiration
# Then try to use old token
curl -X POST http://localhost:8000/posts \
  -H "Authorization: Bearer $EXPIRED_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title": "Test"}'

# Expected: 401 Unauthorized
```

#### Test Invalid Token
```bash
curl -X GET http://localhost:8000/auth/me \
  -H "Authorization: Bearer invalid-token"

# Expected: 401 Unauthorized
```

#### Test Missing Token
```bash
curl -X POST http://localhost:8000/posts \
  -H "Content-Type: application/json" \
  -d '{"title": "Test"}'

# Expected: 401 Unauthorized
```

### 2. File Upload Security

#### Test Invalid File Type
```bash
# Create malicious file
echo "<?php system('ls'); ?>" > shell.php

curl -X POST http://localhost:8000/upload \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@shell.php"

# Expected: 400 Bad Request - Invalid file type
```

#### Test File Size Limit
```bash
# Create large file (>10MB)
dd if=/dev/zero of=large.bin bs=1M count=20

curl -X POST http://localhost:8000/upload \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@large.bin"

# Expected: 400 Bad Request - File too large
```

### 3. CORS Testing

#### Test CORS from Different Origin
```bash
# In browser console
fetch('http://localhost:8000/posts', {
  method: 'GET',
  credentials: 'include'
}).then(r => r.json()).then(console.log).catch(console.error)

# Should work if origin is in CORS_ORIGINS
```

### 4. Vote Deduplication

#### Test Duplicate Voting Prevention
```bash
# Vote once
curl -X POST http://localhost:8000/posts/$POST_ID/vote \
  -H "Authorization: Bearer $TOKEN"

# Try to vote again
curl -X POST http://localhost:8000/posts/$POST_ID/vote \
  -H "Authorization: Bearer $TOKEN"

# Expected: 400 Bad Request - Already voted
```

---

## Checklist

### Backend Tests
- [ ] Health endpoint responds
- [ ] OTP send works
- [ ] OTP verify works and returns token
- [ ] Aadhaar verify works
- [ ] Token refresh works
- [ ] Logout works
- [ ] Image upload succeeds
- [ ] Invalid files rejected
- [ ] File size limit enforced
- [ ] Create post works
- [ ] List posts works
- [ ] Get post details works
- [ ] Update post works
- [ ] Delete post works
- [ ] Vote on post works
- [ ] Duplicate vote prevented
- [ ] Remove vote works
- [ ] Add comment works
- [ ] Get comments works
- [ ] Search posts works
- [ ] Search users works
- [ ] Get all wards works
- [ ] Find ward by location works
- [ ] Select ward works
- [ ] Subscribe to notifications works
- [ ] Get notification preferences works
- [ ] Rate user works
- [ ] Get ratings works

### Frontend Tests
- [ ] useAuth loads user on mount
- [ ] useAuth refreshes expired token
- [ ] Login flow works
- [ ] Logout clears data
- [ ] Geolocation requests permission
- [ ] Geolocation gets coordinates
- [ ] Ward selection works
- [ ] Image upload works
- [ ] Image displays after upload
- [ ] Create post works
- [ ] Posts list displays
- [ ] Vote on post works
- [ ] Add comment works
- [ ] Search works
- [ ] Notifications permission requested
- [ ] Service worker registers
- [ ] Protected routes redirect

### Security Tests
- [ ] Invalid tokens rejected
- [ ] Expired tokens refreshed
- [ ] CORS properly configured
- [ ] Invalid file types rejected
- [ ] Large files rejected
- [ ] Duplicate votes prevented
- [ ] Cross-site requests blocked

---

## Performance Benchmarks

Expected response times:

- Health check: < 50ms
- Authentication: < 500ms
- List posts (50): < 200ms
- Get post: < 100ms
- Create post: < 300ms
- Image upload (2MB): < 2s
- Search posts: < 300ms
- Rate user: < 200ms

---

## Report Issues

If you find any issues during testing:

1. Check backend logs for error details
2. Check browser console for client errors
3. Check MongoDB for data consistency
4. Review environment variables
5. Check file permissions
6. Restart services if needed

---

For support, refer to:
- INTEGRATION_GUIDE.md
- IMPLEMENTATION_COMPLETE.md
- API docs at http://localhost:8000/docs
