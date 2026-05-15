import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ScreenFrame from '@/components/ScreenFrame'

type SectionCard = {
  title: string
  subtitle?: string
  caption?: string
  value?: string
  icon?: string
  status?: string
  items?: Array<{ label: string; value: string; tone?: 'positive' | 'negative' | 'neutral' }>
}

type ScreenData = {
  title: string
  subtitle: string
  description: string
  badge?: string
  headless?: boolean
  sections: SectionCard[]
  actions?: Array<{ label: string; tone?: 'primary' | 'secondary' }>
}

const screenMap: Record<string, ScreenData> = {
  'login-sign-in': {
    title: 'Login / Sign In',
    subtitle: 'Verify your mobile number to continue with Citizen Voice.',
    description: 'A warm, focused entry screen with quick OTP access and secure brand styling.',
    badge: 'Secure',
    headless: true,
    sections: [
      {
        title: 'Enter your mobile number',
        subtitle: 'Connected to community services and local voting updates.',
        caption: 'Country code +91 is preselected for faster verification.',
      },
    ],
    actions: [{ label: 'Get OTP', tone: 'primary' }],
  },
  'language-selection': {
    title: 'Language Selection',
    subtitle: 'Choose the language you feel most comfortable with.',
    description: 'A friendly language choice screen designed for low-friction onboarding.',
    sections: [
      { title: 'English', subtitle: 'Default language' },
      { title: 'हिन्दी', subtitle: 'हिंदी में उपयोग करें' },
      { title: 'Hinglish', subtitle: 'Mix of Hindi & English' },
    ],
    actions: [{ label: 'Continue', tone: 'primary' }],
  },
  'complete-profile-aadhaar-input': {
    title: 'Complete Your Profile',
    subtitle: 'Add your profile and Aadhaar details to access localized services.',
    description: 'A guided profile setup page with identity verification and neighborhood context.',
    sections: [
      { title: 'Upload a profile photo', subtitle: 'Tap the avatar to add a clear face photo.' },
      { title: 'Ward number', subtitle: 'Select the ward you belong to.' },
      { title: 'Date of birth', subtitle: 'Tap to choose your birth date.' },
      { title: 'Aadhaar number', subtitle: 'Enter 12-digit Aadhaar for verification.', icon: 'verified_user' },
    ],
    actions: [{ label: 'Save Profile', tone: 'primary' }],
  },
  'complete-profile-otp-verification': {
    title: 'OTP Verification',
    subtitle: 'Enter the one-time password sent to your mobile number.',
    description: 'A focused verification step to complete profile setup securely.',
    sections: [
      { title: 'Enter 6-digit code', subtitle: 'We have sent the code to +91 98765 43210.' },
      { title: 'Resend OTP', subtitle: 'Tap to resend if you did not receive it.', icon: 'refresh' },
    ],
    actions: [{ label: 'Verify OTP', tone: 'primary' }],
  },
  'leaders-hierarchy-party-avatars': {
    title: 'Top Leaders',
    subtitle: 'Browse leader rankings by ward and party strength.',
    description: 'A leaderboard view with party avatars, ward filters, and civic scores.',
    sections: [
      { title: 'Rajesh Kumar', subtitle: 'Ward 12 • BJP', value: '92 pts', icon: 'verified' },
      { title: 'Amit Singh', subtitle: 'Ward 08 • INC', value: '78 pts', icon: 'verified' },
      { title: 'Priya Sharma', subtitle: 'Ward 05 • AAP', value: '74 pts', icon: 'verified' },
    ],
    actions: [{ label: 'View Profile', tone: 'secondary' }],
  },
  'leader-profile-details': {
    title: 'Leader Profile',
    subtitle: 'Explore leadership experience, achievements, and local priorities.',
    description: 'A detail page designed for civic transparency and easy contact.',
    sections: [
      { title: 'Arjun Mehta', subtitle: 'Ward Councillor • Ward 12', value: '4.5 / 5' },
      { title: 'Handled issues', subtitle: 'Infrastructure, sanitation, voter engagement', value: '24' },
      { title: 'Community affiliations', subtitle: 'Rotary Club, Youth Development', value: '3' },
    ],
    actions: [{ label: 'Send Message', tone: 'primary' }],
  },
  'post-details-review': {
    title: 'Issue Review',
    subtitle: 'Review the selected civic issue and share your opinion.',
    description: 'A media-rich issue detail screen with status, comments, and voting actions.',
    sections: [
      { title: 'Broken streetlight at Main Road', subtitle: 'In Progress • High priority', value: '24 upvotes', icon: 'light' },
      { title: 'Location', subtitle: 'Main Road & Oak Street, Ward 12' },
      { title: 'Recent comments', subtitle: 'Great initiative! Safety concerns are real.' },
    ],
    actions: [{ label: 'Upvote', tone: 'primary' }, { label: 'Report', tone: 'secondary' }],
  },
  'settings-standardized-header': {
    title: 'Settings',
    subtitle: 'Manage your account, notifications, and privacy preferences.',
    description: 'A standardized settings layout with a clean top header and toggles.',
    sections: [
      { title: 'Notifications', subtitle: 'Daily updates, issue alerts, and leader messages' },
      { title: 'Privacy', subtitle: 'Control data sharing and visibility settings' },
      { title: 'Language', subtitle: 'Choose app language and localized content' },
    ],
    actions: [{ label: 'Save Changes', tone: 'primary' }],
  },
  'social-accountability-system': {
    title: 'Social Accountability',
    subtitle: 'Track public issues, resolutions, and responsible leaders.',
    description: 'A transparency dashboard built for civic oversight and status updates.',
    sections: [
      { title: 'Pending tasks', subtitle: 'Updated issue pipeline', value: '18' },
      { title: 'Resolved cases', subtitle: 'Verified community actions', value: '72' },
      { title: 'Feedback score', subtitle: 'Average community rating', value: '4.3 / 5' },
    ],
    actions: [{ label: 'View Reports', tone: 'primary' }],
  },
  'splash-screen-no-buttons': {
    title: 'Citizen Voice',
    subtitle: 'Your Voice, Your Change.',
    description: 'A clean splash screen without buttons, perfect for first-time app entry.',
    badge: 'Welcome',
    headless: true,
    sections: [
      { title: 'Bringing communities together', subtitle: 'A simple and elegant branded opening screen.' },
    ],
  },
  'tutorial-highlight-issues': {
    title: 'Tutorial: Highlight Issues',
    subtitle: 'Learn how to identify and report problems in your neighborhood.',
    description: 'An onboarding step that teaches users how to highlight the most important issues.',
    sections: [
      { title: 'Scan local problems', subtitle: 'Use the map and camera to capture issues.', icon: 'highlight' },
      { title: 'Add details', subtitle: 'Describe the issue clearly for faster resolution.' },
    ],
    actions: [{ label: 'Next', tone: 'primary' }],
  },
  'tutorial-track-progress': {
    title: 'Tutorial: Track Progress',
    subtitle: 'See how your report moves through review and repair stages.',
    description: 'A guided walkthrough that shows the progress tracker and completed milestones.',
    sections: [
      { title: 'Filed', subtitle: 'Issue submitted to the local office', status: 'Done' },
      { title: 'Reviewed', subtitle: 'Community and leadership review', status: 'In Progress' },
      { title: 'Resolved', subtitle: 'Work completed and verified', status: 'Pending' },
    ],
    actions: [{ label: 'Next', tone: 'primary' }],
  },
  'tutorial-vote-for-change': {
    title: 'Tutorial: Vote for Change',
    subtitle: 'Support issues that matter most to your community.',
    description: 'An onboarding step focused on civic voting, prioritization, and impact.',
    sections: [
      { title: 'Review issues', subtitle: 'Evaluate local concerns and select the highest priority.' },
      { title: 'Cast your vote', subtitle: 'Help leaders see what matters most.' },
    ],
    actions: [{ label: 'Finish Tutorial', tone: 'primary' }],
  },
  'verify-otp': {
    title: 'Verify OTP',
    subtitle: 'Enter the code to confirm your identity.',
    description: 'A transactional verification screen with clear steps and a simple input layout.',
    sections: [
      { title: 'One-time password', subtitle: 'Enter the 6-digit code from SMS.' },
    ],
    actions: [{ label: 'Confirm', tone: 'primary' }],
  },
  'voted-posts-standardized-header': {
    title: 'Voted Posts',
    subtitle: 'Review the civic issues you have supported.',
    description: 'A post list screen with a standardized header and status badges.',
    sections: [
      { title: 'Streetlight repair', subtitle: 'Ward 12 • In Progress', value: 'Upvoted' },
      { title: 'Park cleanup', subtitle: 'Ward 05 • Completed', value: 'Upvoted' },
      { title: 'Drainage clearing', subtitle: 'Ward 08 • Pending', value: 'Upvoted' },
    ],
  },
  'voter-feed-updated-header-nav': {
    title: 'Voter Feed',
    subtitle: 'Browse fresh civic updates with an updated header navigation.',
    description: 'A feed layout designed for quick scanning and immediate actions.',
    sections: [
      { title: 'New issue: potholes', subtitle: 'Ward 03 • 14 votes' },
      { title: 'Budget meeting announced', subtitle: 'Ward 12 • 9 comments' },
      { title: 'Community cleanup', subtitle: 'Ward 05 • 27 supporters' },
    ],
    actions: [{ label: 'Refresh', tone: 'secondary' }],
  },
  'ward-selection-map': {
    title: 'Ward Selection Map',
    subtitle: 'Select your ward using the interactive map view.',
    description: 'A map-first selection screen that highlights ward boundaries and labels.',
    sections: [
      { title: 'Ward 12', subtitle: 'Central district with active reports' },
      { title: 'Ward 08', subtitle: 'East zone with fast infrastructure updates' },
      { title: 'Ward 05', subtitle: 'South neighborhood with community programs' },
    ],
    actions: [{ label: 'Confirm Ward', tone: 'primary' }],
  },
  'ward-selection-updated-nav-1': {
    title: 'Ward Selection',
    subtitle: 'Choose your local ward using the updated navigation style.',
    description: 'A route that highlights navigation improvements for the selection flow.',
    sections: [
      { title: 'Search your ward', subtitle: 'Type the ward name or number.' },
      { title: 'Select on map', subtitle: 'Tap the region that matches your location.' },
    ],
    actions: [{ label: 'Continue', tone: 'primary' }],
  },
  'ward-selection-updated-nav-2': {
    title: 'Ward Selection',
    subtitle: 'Another navigation variant for ward selection and orientation.',
    description: 'A secondary layout variant for smoother navigation and local context.',
    sections: [
      { title: 'Nearby wards', subtitle: 'Ward 12, Ward 08, Ward 05' },
      { title: 'Map legend', subtitle: 'Color-coded zones and active requests.' },
    ],
    actions: [{ label: 'Finish', tone: 'primary' }],
  },
}

export const metadata: Metadata = {
  title: 'Citizen Voice Screens',
}

function renderCard(card: SectionCard) {
  return (
    <div key={card.title} className="rounded-[24px] bg-surface-container-low p-6 shadow-sm border border-outline-variant">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-h3 text-h3 text-on-surface">{card.title}</p>
          {card.subtitle && <p className="font-body-md text-on-surface-variant mt-2">{card.subtitle}</p>}
        </div>
        {card.value && <span className="rounded-full bg-primary/10 px-3 py-2 text-sm font-semibold text-primary">{card.value}</span>}
      </div>
      {card.caption && <p className="font-body-sm text-on-surface-variant mt-4">{card.caption}</p>}
      {card.status && <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-surface-container px-3 py-2 text-sm font-semibold text-on-surface"><span className="material-symbols-outlined text-primary">check_circle</span>{card.status}</div>}
      {card.items?.length ? (
        <div className="mt-4 grid gap-3">
          {card.items.map((item) => (
            <div key={item.label} className="rounded-2xl bg-white p-4 border border-outline-variant">
              <p className="font-label-caps text-label-caps text-on-surface-variant uppercase">{item.label}</p>
              <p className={`mt-2 font-body-md ${item.tone === 'positive' ? 'text-green-700' : item.tone === 'negative' ? 'text-red-700' : 'text-on-surface'}`}>
                {item.value}
              </p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default function ScreenPage({ params }: { params: { screen: string } }) {
  const screen = screenMap[params.screen]
  if (!screen) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background text-on-surface pb-24">
      <ScreenFrame
        title={screen.title}
        subtitle={screen.subtitle}
        description={screen.description}
        badge={screen.badge}
        headless={screen.headless}
      >
        <div className="grid gap-6">
          {screen.sections.map((section) => renderCard(section))}
          {screen.actions && (
            <div className="grid gap-4 sm:grid-cols-2">
              {screen.actions.map((action) => (
                <button
                  key={action.label}
                  className={`h-[56px] rounded-full font-semibold transition-all ${
                    action.tone === 'primary'
                      ? 'bg-primary text-white hover:bg-[#8b0010]'
                      : 'bg-surface text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
          <div className="rounded-[24px] bg-surface-container-lowest p-6 border border-outline-variant">
            <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-[0.2em]">Next step</p>
            <p className="font-body-md text-on-surface mt-2">Use the same visual system across all screens to keep brand consistency and create a unified civic experience.</p>
            <Link href="/screens" className="inline-flex items-center gap-2 text-primary font-semibold mt-4">
              ← Back to all screens
            </Link>
          </div>
        </div>
      </ScreenFrame>
    </div>
  )
}

export function generateStaticParams() {
  return Object.keys(screenMap).map((screen) => ({ screen }))
}
