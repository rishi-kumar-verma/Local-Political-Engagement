'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LanguageSelection() {
  const [selected, setSelected] = useState<string | null>(null);

  const languages = [
    {
      id: 'en',
      name: 'English',
      subtitle: 'Default language',
      icon: 'language',
    },
    {
      id: 'hi',
      name: 'हिन्दी',
      subtitle: 'हिंदी में उपयोग करें',
      icon: 'translate',
    },
    {
      id: 'hinglish',
      name: 'Hinglish',
      subtitle: 'Mix of Hindi & English',
      icon: 'chat_bubble',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col font-body-md">
      <main className="flex-grow flex flex-col items-center justify-center px-margin py-xl max-w-2xl mx-auto w-full">
        {/* Branding */}
        <div className="mb-xl text-center">
          <h2 className="font-h2 text-h2 text-primary tracking-tight mb-sm">Citizen Voice</h2>
          <div className="h-1 w-12 bg-primary mx-auto rounded-full" />
        </div>

        {/* Header */}
        <div className="text-center mb-xl">
          <h1 className="font-h1 text-h1 text-on-surface mb-xs">Choose Your Language</h1>
          <p className="font-body-lg text-on-surface-variant">अपनी भाषा चुनें</p>
        </div>

        {/* Language Tiles */}
        <div className="grid grid-cols-1 gap-gutter w-full mb-xl">
          {languages.map((lang) => (
            <button
              key={lang.id}
              onClick={() => setSelected(lang.id)}
              className={`group flex items-center justify-between p-lg bg-surface-container-lowest rounded-card shadow-sm border transition-all active:scale-95 text-left w-full ${
                selected === lang.id
                  ? 'border-primary-container bg-surface-container-low'
                  : 'border-transparent hover:border-primary-container'
              }`}
            >
              <div className="flex items-center gap-md">
                <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl">{lang.icon}</span>
                </div>
                <div>
                  <span className="block font-h3 text-h3 text-on-surface">{lang.name}</span>
                  <span className="block font-body-sm text-on-surface-variant">{lang.subtitle}</span>
                </div>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                selected === lang.id
                  ? 'border-primary bg-primary'
                  : 'border-outline-variant group-hover:border-primary'
              }`}>
                {selected === lang.id && (
                  <span className="material-symbols-outlined text-white text-sm">check</span>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Illustration */}
        <div className="w-full max-w-sm mb-xl">
          <div className="relative h-48 rounded-card overflow-hidden bg-surface-container">
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-8xl opacity-30">groups</span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-highest/80 to-transparent" />
            <div className="absolute bottom-md left-md right-md">
              <p className="font-label-caps text-label-caps text-on-surface-variant text-center uppercase tracking-widest">
                Bridging Voices Together
              </p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="w-full flex flex-col gap-md">
          <Link
            href={selected ? '/login' : '#'}
            className={`w-full h-14 flex items-center justify-center rounded-full font-h3 shadow-lg transition-all ${
              selected
                ? 'bg-primary text-on-primary hover:brightness-110 active:scale-95'
                : 'bg-outline text-on-background cursor-not-allowed opacity-50'
            }`}
          >
            Continue
          </Link>
          <p className="text-center font-body-sm text-on-secondary-container px-lg">
            By continuing, you agree to our terms of community engagement and privacy transparency.
          </p>
        </div>
      </main>
    </div>
  );
}
