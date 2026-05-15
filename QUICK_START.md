# Quick Start Guide - Backend API & Frontend Integration

## 🚀 Quick Setup (5 minutes)

### 1. Backend Setup
```bash
cd apps/api

# Install dependencies
pip install -r requirements.txt

# Create .env file (copy from .env.example)
cp .env.example .env

# Start server
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend Setup
```bash
cd apps/web

# Install dependencies
npm install

# Create .env.local
cat > .env.local << EOF
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_USE_MOCK=false
EOF

# Start dev server
npm run dev
```

### 3. MongoDB Setup
```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Or locally
mongod
```

---

## 🔐 Authentication

### Login with OTP
```typescript
import { sendOTP, verifyOTP } from '@/lib/apiClient'

// Step 1: Send OTP
await sendOTP('+91-9999999999')
// Returns: { status: 'success', demo_otp: '123456' }

// Step 2: Verify OTP
const result = await verifyOTP('+91-9999999999', '123456')
// Returns: { user: {...}, access_token: '...', token_type: 'bearer' }
```

### Login with Aadhaar
```typescript
import { verifyAadhaar } from '@/lib/apiClient'

const result = await verifyAadhaar(
  '1234 5678 9012 3456',  // aadhaar
  'John Doe',              // name
  '+91-9999999999'         // phone (optional)
)
// Returns: { user: {...}, access_token: '...', ward_number: 5 }
```

### Get Current User
```typescript
import { useAuth } from '@/lib/useAuth'

const { user, isAuthenticated, loading } = useAuth()

if (isAuthenticated) {
  console.log(user.name, user.ward_number)
}
```

---

## 📤 Image Upload

```typescript
import { uploadFile } from '@/lib/apiClient'

const handleImageUpload = async (file: File) => {
  const result = await uploadFile(file)
  console.log(result.url)  // S3 URL
  return result.url
}
```

---

## 📝 Posts (Issues)

### Create Post
```typescript
import { createPost } from '@/lib/apiClient'

const post = await createPost({
  title: 'Pothole on Main Street',
  description: 'Large pothole that needs repair',
  category: 'infrastructure',
  image_url: 'https://...',
  latitude: 12.345,
  longitude: 67.890,
  ward_number: 5
})
```

### List Posts
```typescript
import { getPostsByWard, fetchPosts } from '@/lib/apiClient'

// Get posts for specific ward
const posts = await getPostsByWard(5, limit = 50, skip = 0)

// Get all posts
const allPosts = await fetchPosts()
```

### Search Posts
```typescript
import { searchPosts } from '@/lib/apiClient'

const results = await searchPosts('pothole', limit = 50)
```

### Vote on Post
```typescript
import { votePost, unvotePost } from '@/lib/apiClient'

// Vote
await votePost(postId)

// Unvote
await unvotePost(postId)
```

### Add Comment
```typescript
import { addComment, getComments } from '@/lib/apiClient'

// Add comment
await addComment(postId, 'This is urgent!')

// Get comments
const comments = await getComments(postId)
```

---

## 📍 Geolocation & Ward Selection

### Auto-Detect Ward
```typescript
import { getUserLocation, findWardByLocation } from '@/lib/geolocation'

const location = await getUserLocation()
const ward = await findWardByLocation(
  location.latitude,
  location.longitude,
  'http://localhost:8000'
)

console.log(`You are in ${ward.name} (Ward ${ward.ward_number})`)
```

### Manual Ward Selection
```typescript
import { getAllWards, selectUserWard } from '@/lib/geolocation'

const wards = await getAllWards('http://localhost:8000')

// User selects ward from list
const selectedWard = wards[0]
await selectUserWard(selectedWard.ward_number, apiBase, token)
```

---

## 🔔 Push Notifications

### Setup Push Notifications
```typescript
import { setupPushNotifications } from '@/lib/notifications'

const vapidKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY

useEffect(() => {
  setupPushNotifications(
    'http://localhost:8000',
    token,
    vapidKey
  ).catch(console.error)
}, [token])
```

### Get Notification Preferences
```typescript
import { 
  getNotificationPreferences,
  setNotificationPreferences 
} from '@/lib/notifications'

const prefs = await getNotificationPreferences(apiBase, token)

await setNotificationPreferences({
  email_notifications: true,
  push_notifications: true,
  sms_notifications: false
}, apiBase, token)
```

---

## 👤 User Profiles & Ratings

### Get User Profile
```typescript
import { getUserProfile } from '@/lib/apiClient'

const profile = await getUserProfile(userId)
console.log(profile.name, profile.rating_avg)
```

### Rate User
```typescript
import { rateUser } from '@/lib/apiClient'

await rateUser(userId, score = 5, comment = 'Great work!')
```

### Get Ratings
```typescript
import { getUserRatings } from '@/lib/apiClient'

const ratings = await getUserRatings(userId)
```

### Search Users
```typescript
import { searchUsers } from '@/lib/apiClient'

const results = await searchUsers('John', limit = 50)
```

---

## 🏘️ Wards

### Get All Wards
```typescript
import { getWards } from '@/lib/geolocation'

const wards = await getAllWards('http://localhost:8000')
```

### Find Ward by Location
```typescript
import { findWardByLocation } from '@/lib/geolocation'

const ward = await findWardByLocation(lat, lon, apiBase)
```

---

## 🔓 Logout

```typescript
import { logout } from '@/lib/apiClient'

await logout()
// Tokens cleared, user redirected to login
```

---

## 📊 Common Patterns

### Protected Component
```typescript
import { useAuth } from '@/lib/useAuth'

export function ProtectedFeature() {
  const { user, isAuthenticated, loading } = useAuth()

  if (loading) return <Spinner />
  if (!isAuthenticated) return <LoginPrompt />

  return <div>Welcome {user.name}</div>
}
```

### With Error Handling
```typescript
import { createPost } from '@/lib/apiClient'

async function handleCreatePost() {
  try {
    const post = await createPost(postData)
    console.log('Post created:', post)
  } catch (error) {
    console.error('Failed to create post:', error)
    showErrorNotification('Could not create post')
  }
}
```

### With Loading State
```typescript
const [loading, setLoading] = useState(false)
const [posts, setPosts] = useState([])

useEffect(() => {
  setLoading(true)
  fetchPosts()
    .then(setPosts)
    .finally(() => setLoading(false))
}, [])

if (loading) return <Spinner />
return <PostList posts={posts} />
```

---

## 🧪 Testing Endpoints

### Test Authentication
```bash
# Send OTP
curl -X POST http://localhost:8000/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone_number": "+91-9999999999"}'

# Verify OTP (returns token)
curl -X POST http://localhost:8000/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone_number": "+91-9999999999", "otp": "123456"}'
```

### Test Health Check
```bash
curl http://localhost:8000/health
```

### Test Get User (with token)
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:8000/auth/me
```

---

## 📚 Documentation Files

- **INTEGRATION_GUIDE.md** - Complete integration guide (500+ lines)
- **IMPLEMENTATION_COMPLETE.md** - Full implementation summary
- **appRequirementDocument.md** - App requirements
- **API Docs** - Available at http://localhost:8000/docs

---

## 🚨 Common Errors & Solutions

### "CORS error"
**Solution**: Check `CORS_ORIGINS` in backend .env

### "Token expired"
**Solution**: Token automatically refreshes via useAuth hook

### "S3 upload failed"
**Solution**: Verify AWS credentials and bucket exists

### "Location permission denied"
**Solution**: User declined location access, use manual ward selection

### "Push notification not working"
**Solution**: Service worker registration in progress, check console

---

## 📈 Performance Tips

1. **Use geolocation.ts** for all location operations
2. **Cache ward list** after first load
3. **Batch requests** when possible
4. **Use pagination** for large datasets
5. **Implement image lazy loading** in posts
6. **Clear localStorage** on logout

---

## 🔗 Useful Links

- API Documentation: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc
- Frontend Dev: http://localhost:3000
- MongoDB: mongodb://localhost:27017

---

For detailed information, see:
- [Integration Guide](./INTEGRATION_GUIDE.md)
- [Implementation Summary](./IMPLEMENTATION_COMPLETE.md)
- [Requirements Document](./appRequirementDocument.md)
