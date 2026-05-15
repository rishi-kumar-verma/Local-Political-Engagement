# Create New Post UI - Feature Documentation

## Overview

A comprehensive post creation interface has been implemented allowing users to report community issues with images, categories, and real-time voting support.

## Pages & Components

### 1. Post Creation Page (`/post/create`)
**File**: [apps/web/app/post/create/page.tsx](apps/web/app/post/create/page.tsx)

Main page for creating and viewing posts with:
- Authenticated user verification
- Create post form with image upload
- Recent issues in user's ward
- Real-time vote tracking
- Success notifications

**Features**:
- Ward-specific issue reporting
- Community vote tracking
- Post deletion (for observers)
- Mock data integration

### 2. Post Creation Components
**File**: [apps/web/components/PostCreation.tsx](apps/web/components/PostCreation.tsx)

#### `CreatePostForm`
Form for creating new posts with validation:
- Title input (required)
- Description input (required)
- Category selection (5 options)
- Image upload (up to 5 images)
- Real-time validation
- Loading states

Props:
```typescript
{
  onSubmit: (data: PostFormData) => Promise<void>
  loading?: boolean
  wardNumber?: number
}
```

**Form Validation**:
- Title: minimum 1 character
- Description: minimum 1 character
- Images: up to 5 files
- File types: images only

#### `PostCard`
Display individual posts with rich interactions:
- Title and description
- Image gallery with navigation
- Vote tracking
- Category and ward badges
- Completion status
- Vote count and progress
- Delete button (for post author)

Props:
```typescript
{
  post: any
  onVote?: (postId: string) => void
  voted?: boolean
  onDelete?: (postId: string) => void
}
```

**Features**:
- Image carousel with indicators
- Vote progress bar
- Status badges (category, ward, completed)
- Delete confirmation dialog

## Data Structure

### Post Schema
```typescript
{
  id: string
  _id: string  // MongoDB ID
  title: string
  description: string
  ward_number: number
  media: string[]  // URLs to images
  votes: number
  category: string
  observer_id: string
  politician_id?: string
  completed: boolean
  created_at?: timestamp
}
```

### Post Categories
- General
- Infrastructure
- Sanitation
- Safety
- Health

## User Flows

### Flow 1: Report a New Issue
```
Home → Report Issue Button → 
/post/create →
Fill form (title, description) →
Add photos →
Select category →
Click "Report Issue" →
Image upload →
Post creation →
Success notification →
View recent posts
```

### Flow 2: Vote on Issue
```
View Post → Click "Vote Priority" →
Vote count increases →
Vote button changes state
```

### Flow 3: View Post Gallery
```
Post with multiple images →
Click next/prev buttons or dots →
Navigate through gallery →
Click dots to jump to specific image
```

## API Integration

### Creating Posts

**Frontend**:
```typescript
import { createPost, uploadFile } from '@/lib/apiClient'

// Upload images first
const mediaUrls = await Promise.all(
  files.map(file => uploadFile(file))
)

// Create post with media URLs
await createPost({
  title: 'Issue Title',
  description: 'Detailed description',
  ward_number: 12,
  media: mediaUrls.map(r => r.url),
  category: 'Infrastructure'
})
```

**Backend** (Python/FastAPI):
```python
@app.post("/posts")
async def create_post(
  post: schemas.PostCreate,
  user=Depends(auth.get_current_user)
):
    data = post.dict()
    data["observer_id"] = user.get("sub")
    created = await crud.create_post(data)
    return created
```

## UI Components

### Create Post Form
- Large text inputs for title and description
- Category selector with visual chips
- Image upload area with drag-and-drop styling
- Image thumbnails with delete buttons
- Progress indicator (X/5 images)
- Submit button with loading state

### Post Display
- Status badges (category, ward, completion)
- Full-width image carousel
- Image navigation controls
- Vote count with progress bar
- Action buttons (vote, delete)
- Confirmation dialogs

## Features

### Image Upload
- Multiple file selection
- Real-time previews
- Drag-and-drop styling
- Maximum 5 images
- File type validation
- Delete individual images

### Voting System
- Toggle vote on/off
- Vote count display
- Progress bar (up to 100%)
- Persistent vote state

### Categories
- Quick category selection
- Visual indicator for selected category
- 5 pre-defined categories
- Flexible for future additions

## Mock Data

### Sample Posts
- 5 example posts with varying completion statuses
- Multiple images per post
- Different categories
- Varying vote counts
- Real unsplash image URLs for visual appeal

```typescript
{
  id: "post1",
  title: "Street Light Installation",
  description: "New LED street lights on Main Street",
  media: ["https://..."],
  votes: 234,
  category: "Infrastructure",
  completed: true
}
```

## Styling & Theme

### Colors
- Primary: `#ff4081` (Pink)
- Success: `#4caf50` (Green)
- Info: `#1976d2` (Blue)
- Neutral: `#666`, `#999`

### Components
- Material-UI (MUI) for consistency
- Rounded corners (8px)
- Card-based layout
- Responsive grid system

## Routes

```
/                    → Home (all posts)
/post/create         → Create new post
/post/:id            → Post details (optional)
/profile             → User profile
/verify              → Identity verification
```

## Navigation Flow

### Button to Create Post
Located on home page as prominent call-to-action:
```tsx
<Button
  onClick={() => router.push('/post/create')}
  startIcon={<AddIcon />}
>
  Report an Issue
</Button>
```

## Permissions

### Observer Role
- ✅ Create posts
- ✅ Delete own posts
- ✅ Vote on posts
- ✅ View all posts

### Citizen Role
- ✅ Vote on posts
- ❌ Create posts (optional)
- ✅ View all posts
- ❌ Delete posts

### Admin Role
- ✅ All permissions
- ✅ Delete any post
- ✅ Moderate content

## Success Scenarios

### Post Created Successfully
```
1. User fills form
2. Uploads images
3. Clicks submit
4. Images upload
5. Post created
6. Success toast appears
7. Posts list refreshes
```

### Vote Cast Successfully
```
1. User clicks vote button
2. Vote count increases
3. Button state updates
4. UI reflects change immediately
```

## Error Handling

### Validation Errors
- Title required
- Description required
- Image upload failures
- Network errors

### User Feedback
- Toast notifications
- Alert messages
- Loading states
- Confirmation dialogs

## Performance Considerations

- Image compression before upload
- Lazy loading of images
- Pagination for large post lists
- Efficient state management
- Optimistic UI updates

## Accessibility

- Proper form labels
- ARIA attributes
- Keyboard navigation
- High contrast text
- Touch-friendly buttons (44x44px minimum)
- Image alt text

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ support required
- Material-UI components
- Responsive design (mobile-first)

## Testing Checklist

- [ ] Create post with all fields
- [ ] Create post with images
- [ ] Delete images before upload
- [ ] Submit post and verify success
- [ ] Vote on multiple posts
- [ ] View post galleries
- [ ] Test with mock data enabled
- [ ] Test without images
- [ ] Mobile responsiveness
- [ ] Load large images
- [ ] Network error handling

## Example Usage

### Creating a Post Programmatically
```typescript
const formData = {
  title: "Broken Water Pipe",
  description: "Water leak on Green Valley Apts",
  ward_number: 12,
  category: "Sanitation",
  media: [file1, file2]
}

await handleCreatePost(formData)
```

### Voting on a Post
```typescript
const handleVote = async (postId: string) => {
  const newVoted = new Set(voted)
  newVoted.has(postId) 
    ? newVoted.delete(postId) 
    : newVoted.add(postId)
  setVoted(newVoted)
}
```

## Future Enhancements

1. **Advanced Filtering**
   - Filter by category
   - Filter by completion status
   - Sort by votes/date

2. **Post Details Page**
   - Full post view
   - Comments section
   - Related posts
   - Politics assignment

3. **Analytics**
   - Vote trends
   - Category breakdown
   - Ward statistics

4. **Image Features**
   - Image cropping
   - Filters and effects
   - Video support

5. **Social Features**
   - Comments
   - Sharing
   - Notifications
   - Following

## Files Modified/Created

**Created**:
- `apps/web/components/PostCreation.tsx` - Post components
- `apps/web/app/post/create/page.tsx` - Create post page

**Modified**:
- `apps/web/app/page.tsx` - Added create post button
- `apps/web/lib/mockData.ts` - Enhanced post mock data
- `apps/web/lib/apiClient.ts` - Category support

## Related Documentation

- [Verification Guide](PROFILE_VERIFICATION_GUIDE.md)
- [Mock API Guide](MOCK_API_GUIDE.md)
- [API Client](apps/web/lib/apiClient.ts)
- [Mock Data](apps/web/lib/mockData.ts)

---

**Created**: May 10, 2026
**Status**: Ready for Testing
**Version**: 1.0.0
