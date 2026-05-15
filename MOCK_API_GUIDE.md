# Mock API Setup Guide

This application includes a mock API layer that automatically activates when the backend API is unavailable. This is useful for development, testing, and providing a better offline experience.

## How It Works

The API client (`lib/apiClient.ts`) includes automatic fallback logic:
1. **Automatic Fallback**: If any API call fails, it automatically uses mock data
2. **Explicit Mock Mode**: You can force mock mode via environment variable
3. **Health Checks**: Optional health checks before attempting real API calls

## Configuration

### Environment Variables

Add these to your `.env.local` file (web app):

```env
# Force mock API mode (optional - normally auto-detects on failure)
NEXT_PUBLIC_USE_MOCK=false

# API Base URL
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Using Mock Mode

#### Option 1: Automatic Fallback (Recommended)
- No configuration needed
- When the API is down, the app automatically uses mocks
- You'll see `[API] Failed to fetch...` warnings in console

#### Option 2: Force Mock Mode
In `.env.local`:
```env
NEXT_PUBLIC_USE_MOCK=true
```

This is useful for:
- Development without a running API server
- Testing UI features in isolation
- Demos and presentations

## Mock Data

Mock data is defined in `lib/mockData.ts` and includes:
- 6 sample politicians with ratings
- 3 sample posts
- Sample pending politicians
- Realistic ward assignments based on Aadhaar numbers

To customize mock data:
1. Edit `lib/mockData.ts`
2. Modify the `mockLeaders`, `mockPosts`, etc. objects
3. Changes take effect immediately on page reload

## Using Mock Indicators in Components

Components can check if mocks are being used:

```tsx
import { isUsingMock } from '@/lib/apiClient'

export function MyComponent() {
  const isMocked = isUsingMock()
  
  return (
    <>
      {isMocked && (
        <div className="bg-yellow-100 p-2 text-yellow-800">
          ⚠️ Using mock data - API is unavailable
        </div>
      )}
      {/* Component content */}
    </>
  )
}
```

## Development Workflow

### Without Backend
```bash
# Set mock mode
echo "NEXT_PUBLIC_USE_MOCK=true" >> apps/web/.env.local

# Start frontend only
cd apps/web
npm run dev
```

### With Backend
```bash
# Just run the backend - app will auto-fallback if needed
cd apps/api
python -m uvicorn app.main:app --reload
```

## Features Preserved in Mock Mode

All API calls are mocked with realistic delays (100-1000ms):
- ✅ User authentication (Aadhaar login)
- ✅ Post creation and fetching
- ✅ Politician registration
- ✅ Ratings and approvals
- ✅ File uploads (returns mock URLs)

## Console Output

When using mock API, you'll see informative logs:

```
[MOCK] Using mock for fetchPosts
[API] Failed to fetch getPendingPoliticians, falling back to mock
```

Use browser DevTools Console to see these logs during development.

## Troubleshooting

### Mocks not working?
- Check that `mockData.ts` is in `apps/web/lib/`
- Verify import statements are correct
- Check browser console for error messages

### Need different mock data?
- Edit the objects in `lib/mockData.ts`
- The mock functions accept the same parameters as real API calls
- All responses follow the same TypeScript types

### API works but want to keep testing mocks?
- Set `NEXT_PUBLIC_USE_MOCK=true` in `.env.local`
- This overrides auto-detection and forces mock mode

## Adding More Mock Endpoints

To add a new endpoint to mocks:

1. Add mock data in `lib/mockData.ts`
2. Add mock function in `mockApi` object
3. Update `apiClient.ts` to use `fetchWithFallback`

Example:
```ts
// In mockData.ts
export const mockApi = {
  async getNewFeature() {
    await delay(300)
    return { /* mock response */ }
  }
}

// In apiClient.ts
export async function getNewFeature() {
  return fetchWithFallback(
    async () => {
      const res = await fetch(`${API_BASE}/new-feature`)
      return res.json()
    },
    () => mockApi.getNewFeature(),
    'getNewFeature'
  )
}
```
