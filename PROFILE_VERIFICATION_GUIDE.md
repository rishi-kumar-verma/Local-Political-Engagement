# Profile Update & Verification UI Guide

## Overview

The application now includes a comprehensive identity verification and profile management system with a modern, secure multi-step flow.

## Pages & Components

### 1. Verification Page (`/verify`)
**File**: [apps/web/app/verify/page.tsx](apps/web/app/verify/page.tsx)

Complete identity verification flow with three steps:
- **Step 1**: Aadhaar verification (12-digit number + name)
- **Step 2**: Confirmation card showing masked Aadhaar and personal data
- **Step 3**: Success screen

Features:
- SSL encryption messaging
- Input formatting for Aadhaar numbers
- Automatic ward assignment based on Aadhaar
- Mock data support
- Progress stepper

### 2. Profile Page (`/profile`)
**File**: [apps/web/app/profile/page.tsx](apps/web/app/profile/page.tsx)

Main profile display page showing:
- User information (name, ward, status)
- Verification status badge
- Edit profile link
- Logout functionality
- Verification prompt for unverified users

### 3. Profile Edit Page (`/profile/edit`)
**File**: [apps/web/app/profile/edit/page.tsx](apps/web/app/profile/edit/page.tsx)

Comprehensive profile management with:
- Editable fields: name, email, phone, address
- Non-editable verification status and ward
- Save and cancel buttons
- Logout with confirmation dialog
- Mock data integration

### 4. Verification Flow Component
**File**: [apps/web/components/VerificationFlow.tsx](apps/web/components/VerificationFlow.tsx)

Reusable components:

#### `VerificationStep1`
First step of verification flow
- Aadhaar input with formatting
- Name input field
- Error handling
- Loading state
- Security message

Props:
```typescript
{
  onNext: (aadhaar: string, name: string) => void
  loading?: boolean
}
```

#### `ConfirmationCard`
Shows masked Aadhaar and user details
- Personal data section
- Masked Aadhaar display
- Security notice
- Confirm button

Props:
```typescript
{
  userData: {
    name: string
    dob?: string
    ward_number: number
    address?: string
    aadhaar: string
  }
  onConfirm: () => void
  loading?: boolean
}
```

#### `VerificationComplete`
Success screen with next steps
- Success icon and message
- List of available features
- Continue button

Props:
```typescript
{
  userData: { name: string; ward_number: number }
  onContinue: () => void
}
```

## API Integration

### New API Functions

```typescript
// Verify identity with Aadhaar
export async function aadhaarLogin(
  name: string,
  aadhaar: string,
  role?: string
): Promise<{ user: UserData }>

// Update user profile
export async function updateProfile(updates: any): Promise<UserData>
```

### Mock API Support

All endpoints support automatic fallback to mock data when API is unavailable:

```typescript
// Enable mock mode
NEXT_PUBLIC_USE_MOCK=true

// Or automatic fallback on API failure
NEXT_PUBLIC_USE_MOCK=false
```

## Mock Data

### User Profile Fields

```typescript
{
  id: string
  name: string
  aadhaar: string
  role: "citizen" | "politician" | "admin"
  ward_number: number
  approved: boolean
  rating_avg: number
  rating_count: number
  email?: string
  phone?: string
  address?: string
  dob?: string
}
```

### Sample Data

See [apps/web/lib/mockData.ts](apps/web/lib/mockData.ts):
- `mockCurrentUser`: Example verified user
- `mockLeaders`: 6 politician profiles
- `mockPosts`: Sample community posts
- `mockPendingPoliticians`: Approval queue examples

## User Flows

### New User Verification

```
1. User arrives at /profile
   ↓
2. Not signed in → prompt to verify identity
   ↓
3. Navigate to /verify
   ↓
4. Step 1: Enter Aadhaar + Name
   ↓
5. Step 2: Confirm details
   ↓
6. Step 3: Success → Continue to /profile
```

### Profile Updates

```
1. Visit /profile/edit
   ↓
2. Edit fields (name, email, phone, address)
   ↓
3. Save changes
   ↓
4. Profile updated
```

### Logout Flow

```
1. Click Logout button
   ↓
2. Confirm dialog
   ↓
3. Clear session
   ↓
4. Redirect to home
```

## Styling & Theme

### Colors
- Primary: `#ff4081` (Pink)
- Primary Dark: `#f50057` (Darker Pink)
- Success: `#2e7d32` (Green)
- Warning: `#f57c00` (Orange)
- Neutral: `#999` (Gray)

### Layout
- Uses Material-UI (MUI) components
- Responsive design for mobile-first approach
- Bottom navigation compatibility (pb: 12 for spacing)
- Card-based layout pattern

## Features

### Security
- SSL encryption messaging
- Masked Aadhaar display (shows last 4 digits only)
- Secure verification flow
- Token-based authentication

### Accessibility
- Proper form labels and hints
- Error messages for validation
- Loading states
- Confirmation dialogs

### Developer Experience
- TypeScript support
- Mock data for offline development
- Reusable components
- Console logging for debugging

## Usage Examples

### Starting Verification

```tsx
import { useRouter } from 'next/navigation'

export function Component() {
  const router = useRouter()
  
  return (
    <Button onClick={() => router.push('/verify')}>
      Verify Identity
    </Button>
  )
}
```

### Showing Verification Status

```tsx
import VerifiedIcon from '@mui/icons-material/Verified'

{user?.approved && (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
    <VerifiedIcon sx={{ color: '#2e7d32' }} />
    <Typography>Verified</Typography>
  </Box>
)}
```

### Using Profile Data in Components

```tsx
import { useAuth } from '@/lib/useAuth'

export function MyComponent() {
  const { user } = useAuth()
  
  return (
    <Typography>
      Welcome, {user?.name}! (Ward {user?.ward_number})
    </Typography>
  )
}
```

## Environment Configuration

### .env.local

```env
# API URL
NEXT_PUBLIC_API_URL=http://localhost:8000

# Mock mode (optional)
NEXT_PUBLIC_USE_MOCK=false
```

### Development Without Backend

```env
# Force mock mode
NEXT_PUBLIC_USE_MOCK=true
```

## Testing

### Manual Testing Checklist

- [ ] Verification flow with valid 12-digit number
- [ ] Aadhaar input formatting
- [ ] Error handling for invalid input
- [ ] Profile display with verified user
- [ ] Profile edit functionality
- [ ] Logout confirmation
- [ ] Mock data fallback when API unavailable
- [ ] Mobile responsiveness
- [ ] Loading states

### Mock Data Testing

```typescript
// Use any 12-digit number
// Ward assignment: (last 2 digits % 20) + 1
aadhaar: "1234567890AB" // Ward 12
aadhaar: "0000000000AB" // Ward 1
aadhaar: "9999999999AB" // Ward 20
```

## Known Limitations

- Aadhaar numbers are masked but not fully verified (mock implementation)
- Profile updates stored in session (not persisted to DB in mock mode)
- File uploads return mock URLs only
- Email/phone fields are text-only (no validation)

## Future Enhancements

- [ ] Real Aadhaar verification integration
- [ ] Database persistence for profile updates
- [ ] Profile photo upload
- [ ] Two-factor authentication
- [ ] Profile privacy settings
- [ ] Activity history
- [ ] Notification preferences

## Troubleshooting

### Verification not working
- Check that mock data is enabled or API is running
- Verify Aadhaar format (12 digits required)
- Check browser console for errors

### Profile not loading
- Clear browser cache and local storage
- Check that user is authenticated
- Verify API connection in Network tab

### Mock data not showing
- Set `NEXT_PUBLIC_USE_MOCK=true` in .env.local
- Or disconnect API to trigger automatic fallback
- Check console for `[MOCK]` or `[API]` logs

## Related Files

- [Mock API Guide](MOCK_API_GUIDE.md)
- [API Client](apps/web/lib/apiClient.ts)
- [Mock Data](apps/web/lib/mockData.ts)
- [useAuth Hook](apps/web/lib/useAuth.tsx)
