'use client';

import { useState } from 'react';
import Link from 'next/link';

type TutorialStep = 'highlight' | 'track' | 'vote';

export default function TutorialPage() {
  const [step, setStep] = useState<TutorialStep>('highlight');

  const renderStep = () => {
    switch (step) {
      case 'highlight':
        return (
          <div className="text-center">
            <div className="mb-xl">
              <div className="w-32 h-32 mx-auto mb-lg bg-primary/10 rounded-2xl flex items-center justify-center">
                <span className="material-symbols-outlined text-8xl text-primary">edit_location_alt</span>
              </div>
            </div>
            <h1 className="font-h1 text-h1 text-on-surface mb-sm">Highlight Issues</h1>
            <p className="font-body-lg text-on-surface-variant mb-lg">
              See issues in your area and upvote those that matter to you
            </p>
            <div className="space-y-md text-left bg-surface-container-low p-lg rounded-card">
              <div className="flex items-center gap-md">
                <span className="material-symbols-outlined text-primary">image</span>
                <span className="font-body-md text-on-surface">View issue photos and details</span>
              </div>
              <div className="flex items-center gap-md">
                <span className="material-symbols-outlined text-primary">thumb_up</span>
                <span className="font-body-md text-on-surface">Upvote to prioritize issues</span>
              </div>
              <div className="flex items-center gap-md">
                <span className="material-symbols-outlined text-primary">message</span>
                <span className="font-body-md text-on-surface">Add your voice with comments</span>
              </div>
            </div>
          </div>
        );
      case 'track':
        return (
          <div className="text-center">
            <div className="mb-xl">
              <div className="w-32 h-32 mx-auto mb-lg bg-tertiary/10 rounded-2xl flex items-center justify-center">
                <span className="material-symbols-outlined text-8xl text-tertiary">trending_up</span>
              </div>
            </div>
            <h1 className="font-h1 text-h1 text-on-surface mb-sm">Track Progress</h1>
            <p className="font-body-lg text-on-surface-variant mb-lg">
              Monitor how your community's issues are being addressed
            </p>
            <div className="space-y-md text-left bg-surface-container-low p-lg rounded-card">
              <div className="flex items-center gap-md">
                <span className="material-symbols-outlined text-tertiary">timeline</span>
                <span className="font-body-md text-on-surface">See issue status updates in real-time</span>
              </div>
              <div className="flex items-center gap-md">
                <span className="material-symbols-outlined text-tertiary">assessment</span>
                <span className="font-body-md text-on-surface">Track completion with progress bars</span>
              </div>
              <div className="flex items-center gap-md">
                <span className="material-symbols-outlined text-tertiary">notifications</span>
                <span className="font-body-md text-on-surface">Get notified about important updates</span>
              </div>
            </div>
          </div>
        );
      case 'vote':
        return (
          <div className="text-center">
            <div className="mb-xl">
              <div className="w-32 h-32 mx-auto mb-lg bg-secondary/10 rounded-2xl flex items-center justify-center">
                <span className="material-symbols-outlined text-8xl text-secondary">how_to_vote</span>
              </div>
            </div>
            <h1 className="font-h1 text-h1 text-on-surface mb-sm">Vote for Change</h1>
            <p className="font-body-lg text-on-surface-variant mb-lg">
              Your votes determine which issues get priority for municipal action
            </p>
            <div className="space-y-md text-left bg-surface-container-low p-lg rounded-card">
              <div className="flex items-center gap-md">
                <span className="material-symbols-outlined text-secondary">done</span>
                <span className="font-body-md text-on-surface">Reach consensus with the community</span>
              </div>
              <div className="flex items-center gap-md">
                <span className="material-symbols-outlined text-secondary">local_government</span>
                <span className="font-body-md text-on-surface">Issues escalate to decision makers</span>
              </div>
              <div className="flex items-center gap-md">
                <span className="material-symbols-outlined text-secondary">celebration</span>
                <span className="font-body-md text-on-surface">Celebrate community wins together</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col justify-between font-body-md">
      <main className="flex-grow flex flex-col items-center px-margin py-xl">
        <div className="w-full max-w-sm">
          {/* Progress Indicator */}
          <div className="mb-xl">
            <div className="flex gap-sm mb-md">
              <div
                className={`flex-1 h-1 rounded-full transition-colors ${
                  step === 'highlight' ? 'bg-primary' : 'bg-surface-container'
                }`}
              />
              <div
                className={`flex-1 h-1 rounded-full transition-colors ${
                  step === 'track' ? 'bg-tertiary' : 'bg-surface-container'
                }`}
              />
              <div
                className={`flex-1 h-1 rounded-full transition-colors ${
                  step === 'vote' ? 'bg-secondary' : 'bg-surface-container'
                }`}
              />
            </div>
            <p className="text-center font-label-caps text-label-caps text-on-surface-variant">
              Step {step === 'highlight' ? 1 : step === 'track' ? 2 : 3} of 3
            </p>
          </div>

          {/* Content */}
          <div className="min-h-96 flex flex-col justify-between">
            {renderStep()}

            {/* Navigation */}
            <div className="space-y-md mt-xl">
              <div className="flex gap-md">
                <button
                  onClick={() =>
                    setStep(
                      step === 'highlight'
                        ? 'highlight'
                        : step === 'track'
                          ? 'highlight'
                          : 'track'
                    )
                  }
                  disabled={step === 'highlight'}
                  className={`flex-1 h-12 rounded-full font-h3 transition-all ${
                    step === 'highlight'
                      ? 'bg-outline text-on-background opacity-50 cursor-not-allowed'
                      : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  Back
                </button>
                <button
                  onClick={() =>
                    setStep(
                      step === 'highlight'
                        ? 'track'
                        : step === 'track'
                          ? 'vote'
                          : 'vote'
                    )
                  }
                  disabled={step === 'vote'}
                  className={`flex-1 h-12 rounded-full font-h3 transition-all ${
                    step === 'vote'
                      ? 'bg-outline text-on-background opacity-50 cursor-not-allowed'
                      : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  Next
                </button>
              </div>

              {step === 'vote' && (
                <Link
                  href="/feed"
                  className="w-full h-12 rounded-full bg-primary text-on-primary font-h3 shadow-md hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center"
                >
                  Get Started
                </Link>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
