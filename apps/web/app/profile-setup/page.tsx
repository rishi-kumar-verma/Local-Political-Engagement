'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ProfileSetupPage() {
  const [step, setStep] = useState<'aadhaar' | 'verify'>('aadhaar');
  const [aadhaar, setAadhaar] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handleAadhaarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 12);
    setAadhaar(value);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      const nextInput = document.getElementById(`verify-otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  if (step === 'aadhaar') {
    return (
      <div className="min-h-screen bg-background text-on-background flex flex-col justify-between font-body-md">
        <main className="flex-grow flex flex-col items-center px-margin pt-xl pb-lg">
          {/* Header */}
          <header className="w-full flex items-center gap-md mb-xl">
            <Link href="/verify-otp" className="material-symbols-outlined text-primary p-xs hover:bg-surface-container-low rounded-full">
              arrow_back
            </Link>
            <h1 className="font-h2 text-h2 text-primary tracking-tight">Complete Profile</h1>
          </header>

          <div className="w-full max-w-sm">
            {/* Progress */}
            <div className="mb-xl">
              <div className="flex gap-md mb-sm">
                <div className="flex-1 h-1 bg-primary rounded-full" />
                <div className="flex-1 h-1 bg-surface-container rounded-full" />
              </div>
              <p className="text-center font-label-caps text-label-caps text-on-surface-variant">Step 1 of 2</p>
            </div>

            {/* Form */}
            <div className="bg-surface-container-lowest p-lg rounded-card shadow-sm">
              <h2 className="font-h3 text-h3 text-on-surface mb-xs">Verify with Aadhaar</h2>
              <p className="font-body-sm text-on-surface-variant mb-lg">
                Your Aadhaar helps us verify your identity securely
              </p>

              <div className="space-y-md">
                {/* Aadhaar Input */}
                <div>
                  <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs block">
                    AADHAAR NUMBER
                  </label>
                  <input
                    type="text"
                    value={aadhaar}
                    onChange={handleAadhaarChange}
                    placeholder="Enter 12 digit Aadhaar number"
                    className="w-full px-md py-md border-2 border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none bg-surface font-body-md text-on-surface placeholder:text-outline"
                  />
                  {aadhaar && (
                    <div className="mt-sm flex items-center gap-xs text-tertiary">
                      <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                        check_circle
                      </span>
                      <span className="font-body-sm">Format valid</span>
                    </div>
                  )}
                </div>

                {/* Send OTP Button */}
                <button
                  onClick={() => setStep('verify')}
                  disabled={aadhaar.length !== 12}
                  className={`w-full h-14 rounded-full font-h3 shadow-md transition-all flex items-center justify-center gap-sm ${
                    aadhaar.length === 12
                      ? 'bg-primary text-on-primary hover:brightness-110 active:scale-[0.98]'
                      : 'bg-outline text-on-background cursor-not-allowed opacity-50'
                  }`}
                >
                  <span>Send OTP</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Info Box */}
            <div className="mt-lg p-md bg-surface-container-low rounded-xl border border-outline-variant/30">
              <div className="flex gap-sm">
                <span className="material-symbols-outlined text-primary flex-shrink-0">info</span>
                <div>
                  <p className="font-body-sm text-on-surface">
                    <span className="font-bold">Your data is secure.</span> Aadhaar verification is processed through official government channels.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col justify-between font-body-md">
      <main className="flex-grow flex flex-col items-center px-margin pt-xl pb-lg">
        {/* Header */}
        <header className="w-full flex items-center gap-md mb-xl">
          <button
            onClick={() => setStep('aadhaar')}
            className="material-symbols-outlined text-primary p-xs hover:bg-surface-container-low rounded-full"
          >
            arrow_back
          </button>
          <h1 className="font-h2 text-h2 text-primary tracking-tight">Verify OTP</h1>
        </header>

        <div className="w-full max-w-sm">
          {/* Progress */}
          <div className="mb-xl">
            <div className="flex gap-md mb-sm">
              <div className="flex-1 h-1 bg-primary rounded-full" />
              <div className="flex-1 h-1 bg-primary rounded-full" />
            </div>
            <p className="text-center font-label-caps text-label-caps text-on-surface-variant">Step 2 of 2</p>
          </div>

          {/* OTP Form */}
          <div className="bg-surface-container-lowest p-lg rounded-card shadow-sm">
            <h2 className="font-h3 text-h3 text-on-surface mb-xs">Enter Verification Code</h2>
            <p className="font-body-sm text-on-surface-variant mb-lg">
              We've sent a 6-digit code to your registered mobile
            </p>

            <div className="flex gap-sm justify-center mb-lg">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`verify-otp-${index}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  className="w-12 h-14 text-center text-h2 font-h2 border-2 border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none bg-surface"
                />
              ))}
            </div>

            <Link
              href={otp.every((d) => d !== '') ? '/ward-selection' : '#'}
              className={`w-full h-14 rounded-full font-h3 shadow-md transition-all flex items-center justify-center ${
                otp.every((d) => d !== '')
                  ? 'bg-primary text-on-primary hover:brightness-110 active:scale-[0.98]'
                  : 'bg-outline text-on-background cursor-not-allowed opacity-50'
              }`}
            >
              Complete Verification
            </Link>

            <div className="text-center mt-lg">
              <p className="font-body-sm text-on-surface-variant">
                Didn't receive code?{' '}
                <button className="text-primary hover:underline font-bold">Resend OTP</button>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
