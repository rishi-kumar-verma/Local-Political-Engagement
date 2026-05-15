import Link from 'next/link'

const screenList = [
  { title: 'Login / Sign In', slug: 'login-sign-in' },
  { title: 'Language Selection', slug: 'language-selection' },
  { title: 'Complete Profile (Aadhaar)', slug: 'complete-profile-aadhaar-input' },
  { title: 'Complete Profile OTP', slug: 'complete-profile-otp-verification' },
  { title: 'Leaders Hierarchy', slug: 'leaders-hierarchy-party-avatars' },
  { title: 'Leader Profile Details', slug: 'leader-profile-details' },
  { title: 'Post Details Review', slug: 'post-details-review' },
  { title: 'Settings Header', slug: 'settings-standardized-header' },
  { title: 'Social Accountability', slug: 'social-accountability-system' },
  { title: 'Splash Screen', slug: 'splash-screen-no-buttons' },
  { title: 'Tutorial: Highlight Issues', slug: 'tutorial-highlight-issues' },
  { title: 'Tutorial: Track Progress', slug: 'tutorial-track-progress' },
  { title: 'Tutorial: Vote for Change', slug: 'tutorial-vote-for-change' },
  { title: 'Verify OTP', slug: 'verify-otp' },
  { title: 'Voted Posts', slug: 'voted-posts-standardized-header' },
  { title: 'Voter Feed', slug: 'voter-feed-updated-header-nav' },
  { title: 'Ward Selection Map', slug: 'ward-selection-map' },
  { title: 'Ward Selection Nav 1', slug: 'ward-selection-updated-nav-1' },
  { title: 'Ward Selection Nav 2', slug: 'ward-selection-updated-nav-2' },
]

export default function ScreensIndex() {
  return (
    <div className="min-h-screen bg-background text-on-surface pb-24">
      <div className="max-w-5xl mx-auto px-4 pt-10">
        <div className="mb-8">
          <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-[0.2em]">Citizen Voice</p>
          <h1 className="font-h1 text-h1 text-on-surface mt-3">All Template Screens</h1>
          <p className="font-body-lg text-on-surface-variant mt-3">Browse the full set of prototype screens implemented in the shared design system.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {screenList.map((screen) => (
            <Link
              key={screen.slug}
              href={`/screens/${screen.slug}`}
              className="rounded-[24px] border border-outline-variant bg-surface-container-low px-6 py-5 text-left transition hover:-translate-y-0.5 hover:shadow-sm"
            >
              <p className="font-h3 text-h3 text-on-surface">{screen.title}</p>
              <p className="font-body-sm text-on-surface-variant mt-2 truncate">/{screen.slug}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
