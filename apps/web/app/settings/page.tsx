'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('en');

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="bg-surface shadow-sm sticky top-0 z-40">
        <div className="flex items-center gap-md px-margin py-sm w-full max-w-4xl mx-auto">
          <Link href="/profile" className="material-symbols-outlined text-primary p-xs hover:bg-surface-container-low rounded-full">
            arrow_back
          </Link>
          <h1 className="font-h2 text-h2 text-primary tracking-tight">Settings</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-margin pt-lg space-y-lg">
        {/* Account Settings */}
        <section>
          <h2 className="font-h3 text-h3 text-on-surface mb-md">Account</h2>
          <div className="space-y-md">
            <Link
              href="/profile/edit"
              className="bg-surface-container-lowest p-md rounded-card border border-outline-variant/30 flex items-center justify-between hover:bg-surface-container-low transition-colors"
            >
              <div>
                <p className="font-body-md text-on-surface">Edit Profile</p>
                <p className="font-body-sm text-on-surface-variant">Update your personal information</p>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant">arrow_forward</span>
            </Link>
            <Link
              href="/profile/change-password"
              className="bg-surface-container-lowest p-md rounded-card border border-outline-variant/30 flex items-center justify-between hover:bg-surface-container-low transition-colors"
            >
              <div>
                <p className="font-body-md text-on-surface">Change Password</p>
                <p className="font-body-sm text-on-surface-variant">Update your password</p>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant">arrow_forward</span>
            </Link>
          </div>
        </section>

        {/* Preferences */}
        <section>
          <h2 className="font-h3 text-h3 text-on-surface mb-md">Preferences</h2>
          <div className="space-y-md">
            {/* Notifications Toggle */}
            <div className="bg-surface-container-lowest p-md rounded-card border border-outline-variant/30 flex items-center justify-between">
              <div>
                <p className="font-body-md text-on-surface">Notifications</p>
                <p className="font-body-sm text-on-surface-variant">Get updates on issues you follow</p>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  notifications ? 'bg-primary' : 'bg-outline'
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                    notifications ? 'translate-x-6' : ''
                  }`}
                />
              </button>
            </div>

            {/* Language Selection */}
            <div className="bg-surface-container-lowest p-md rounded-card border border-outline-variant/30">
              <div className="flex items-center justify-between mb-md">
                <div>
                  <p className="font-body-md text-on-surface">Language</p>
                  <p className="font-body-sm text-on-surface-variant">Choose your preferred language</p>
                </div>
              </div>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-md py-sm border-2 border-outline-variant rounded-lg focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none bg-surface font-body-md text-on-surface"
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
                <option value="hinglish">Hinglish</option>
              </select>
            </div>

            {/* Dark Mode Toggle */}
            <div className="bg-surface-container-lowest p-md rounded-card border border-outline-variant/30 flex items-center justify-between">
              <div>
                <p className="font-body-md text-on-surface">Dark Mode</p>
                <p className="font-body-sm text-on-surface-variant">Easier on the eyes at night</p>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  darkMode ? 'bg-primary' : 'bg-outline'
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                    darkMode ? 'translate-x-6' : ''
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Privacy */}
        <section>
          <h2 className="font-h3 text-h3 text-on-surface mb-md">Privacy & Security</h2>
          <div className="space-y-md">
            <Link
              href="#"
              className="bg-surface-container-lowest p-md rounded-card border border-outline-variant/30 flex items-center justify-between hover:bg-surface-container-low transition-colors"
            >
              <div>
                <p className="font-body-md text-on-surface">Privacy Policy</p>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant">open_in_new</span>
            </Link>
            <Link
              href="#"
              className="bg-surface-container-lowest p-md rounded-card border border-outline-variant/30 flex items-center justify-between hover:bg-surface-container-low transition-colors"
            >
              <div>
                <p className="font-body-md text-on-surface">Terms of Service</p>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant">open_in_new</span>
            </Link>
          </div>
        </section>

        {/* Danger Zone */}
        <section>
          <button className="w-full bg-error text-on-error p-md rounded-card font-h3 hover:brightness-90 active:scale-[0.98] transition-all">
            Log Out
          </button>
        </section>
      </main>
    </div>
  );
}
