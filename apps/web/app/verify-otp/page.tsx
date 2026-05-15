'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function VerifyOTPPage() {
  const searchParams = useSearchParams();
  const phoneNumber = searchParams.get('phone') || '+91 98765 43210';
  const [otp, setOtp] = useState(['', '', '', '']);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const isComplete = otp.every((digit) => digit !== '');

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col justify-between overflow-x-hidden font-body-md">
      <main className="flex-grow flex flex-col items-center px-margin pt-xl pb-lg">
        <header className="w-full flex justify-between items-center mb-xl">
          <Link
            href="/login"
            className="material-symbols-outlined text-primary p-xs hover:bg-surface-container-low transition-colors rounded-full"
          >
            arrow_back
          </Link>
          <div />
        </header>

        <div className="w-full max-w-md px-0">
          <div className="mb-xl text-center">
            <div className="w-20 h-20 bg-surface-container-high rounded-[20px] mx-auto flex items-center justify-center mb-md shadow-sm">
              <span className="material-symbols-outlined text-primary text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                shield_person
              </span>
            </div>
            <h2 className="font-h1 text-h1 text-on-surface mb-xs">Verification</h2>
            <p className="font-body-md text-on-surface-variant px-md">
              We’ve sent a code to keep your account secure and connected to your community.
            </p>
          </div>

          <section className="bg-surface-container-lowest rounded-[20px] p-xl shadow-lg border border-outline-variant/30">
            <div className="mb-lg">
              <div className="flex items-center justify-between mb-sm">
                <span className="font-label-caps text-label-caps text-on-surface-variant">MOBILE NUMBER</span>
                <Link
                  href="/login"
                  className="flex items-center gap-xs text-primary font-bold hover:opacity-80 transition-all"
                >
                  <span className="material-symbols-outlined text-[16px]">edit</span>
                  <span className="font-label-caps text-label-caps">Edit</span>
                </Link>
              </div>
              <div className="text-h3 font-h3 text-on-surface">{phoneNumber}</div>
            </div>

            <div className="flex justify-between gap-gutter mb-xl">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value.replace(/\D/g, ''))}
                  className="otp-input w-14 h-16 text-center text-h2 font-h2 bg-surface-container border border-outline-variant rounded-xl transition-all focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  autoFocus={index === 0}
                />
              ))}
            </div>

            <div className="space-y-md">
              <button
                type="button"
                className={`w-full h-14 rounded-full font-h3 shadow-md transition-all flex items-center justify-center gap-sm ${
                  isComplete
                    ? 'bg-primary text-on-primary hover:brightness-110 active:scale-[0.98]'
                    : 'bg-outline text-on-background cursor-not-allowed opacity-50'
                }`}
                disabled={!isComplete}
              >
                Verify &amp; Proceed
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>

              <div className="text-center py-sm">
                <p className="font-body-sm text-on-surface-variant mb-unit">Didn't receive the code?</p>
                <div className="flex items-center justify-center gap-sm">
                  <span className="material-symbols-outlined text-primary text-[20px]">timer</span>
                  <span className="text-primary font-bold">0:59</span>
                  <button className="text-on-secondary-container font-bold opacity-50 cursor-not-allowed">
                    Resend OTP
                  </button>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-xl flex justify-center">
            <div className="flex items-center gap-sm bg-surface-container-high px-lg py-sm rounded-full">
              <div className="flex -space-x-2">
                <img
                  className="w-6 h-6 rounded-full border-2 border-surface shadow-sm"
                  alt="Community member"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhJ9eEkrK88DubrlXyybmsFqVa8rnM8t4ZxUYHE-TrrLYT3jmQiFl40Y8MEYSIvhMU6RUrL7HaEpR2VXHxRBQ8Rx6Qs_UVl_i93EIXPc0FCbPmWYoXY-na945g0uQ5WNwAm_e2Zb9TJgv7HopeLYzZjfc7tIwPNIv4Kzd9PLjWFm5cnb1-vG1-VbxzEmsWnzC9Jt0C-UxjJVepny0ZcjKpQh9-y-ObbVS4Xy9qnGFYDAfQL_6D9b-LWp0Vx8Mq--wDkl-Ah49YZw"
                />
                <img
                  className="w-6 h-6 rounded-full border-2 border-surface shadow-sm"
                  alt="Community member"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBX27tN0KZqDk269iYLeS6_WnrXlxSkSkxB-Rg_q15bBNcnNvghmosKj_B1FxsVCMLADQxYOa9PzWgOizWCI5Zh4ElVla0mhQuTX9ptmJRcTGA4wKDpo2XlOjPqXq_lBojrRZyiiCZGf_D-_CtW0a8NpZlsYfEGHFFb896VWQajHPa-5109j1Se103RKuZt0T3AKrK4-r4KS_d61xSbziobxOqyfclRQcgqrzFDVXGWNHfvUZV9009B13GSjGiTP9XtZGFJjg"
                />
              </div>
              <span className="font-label-caps text-label-caps text-on-surface-variant">JOIN 2K+ CITIZENS IN YOUR AREA</span>
            </div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 opacity-30" />
      <footer className="w-full py-lg text-center">
        <p className="font-label-caps text-label-caps text-outline uppercase tracking-widest">Secured by Citizen Voice Protocol</p>
      </footer>
    </div>
  );
}
