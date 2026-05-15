'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Ward {
  id: string;
  name: string;
  color: string;
}

export default function WardSelectionPage() {
  const [selectedWard, setSelectedWard] = useState<string | null>(null);

  const wards: Ward[] = [
    { id: '1', name: 'Ward 1', color: 'bg-primary' },
    { id: '2', name: 'Ward 2', color: 'bg-tertiary' },
    { id: '3', name: 'Ward 3', color: 'bg-secondary' },
    { id: '4', name: 'Ward 4', color: 'bg-primary-fixed' },
    { id: '5', name: 'Ward 5', color: 'bg-tertiary-fixed' },
    { id: '12', name: 'Ward 12', color: 'bg-primary-container' },
  ];

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col justify-between font-body-md">
      <main className="flex-grow flex flex-col items-center px-margin pt-xl pb-lg">
        {/* Header */}
        <header className="w-full flex items-center gap-md mb-xl">
          <Link href="/profile-setup" className="material-symbols-outlined text-primary p-xs hover:bg-surface-container-low rounded-full">
            arrow_back
          </Link>
          <h1 className="font-h2 text-h2 text-primary tracking-tight">Select Your Ward</h1>
        </header>

        <div className="w-full max-w-2xl">
          {/* Heading */}
          <div className="text-center mb-xl">
            <h2 className="font-h1 text-h1 text-on-surface mb-sm">Choose Your Local Ward</h2>
            <p className="font-body-lg text-on-surface-variant">
              Help us connect you with issues in your area
            </p>
          </div>

          {/* Map Placeholder & Ward Selection */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg mb-xl">
            {/* Map Visualization */}
            <div className="relative h-96 bg-surface-container rounded-card overflow-hidden shadow-sm border border-outline-variant/30 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="material-symbols-outlined text-9xl opacity-20">map</span>
              </div>
              <div className="relative w-full h-full">
                {/* Placeholder ward circles */}
                <div className="absolute top-1/4 left-1/4 w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center cursor-pointer hover:bg-primary/30 transition-colors">
                  <span className="text-sm font-bold text-primary">W1</span>
                </div>
                <div className="absolute top-1/3 right-1/4 w-16 h-16 rounded-full bg-tertiary/20 border-2 border-tertiary flex items-center justify-center cursor-pointer hover:bg-tertiary/30 transition-colors">
                  <span className="text-sm font-bold text-tertiary">W12</span>
                </div>
                <div className="absolute bottom-1/4 left-1/3 w-16 h-16 rounded-full bg-secondary/20 border-2 border-secondary flex items-center justify-center cursor-pointer hover:bg-secondary/30 transition-colors">
                  <span className="text-sm font-bold text-secondary">W3</span>
                </div>
              </div>
            </div>

            {/* Ward List */}
            <div className="flex flex-col gap-md">
              {wards.map((ward) => (
                <button
                  key={ward.id}
                  onClick={() => setSelectedWard(ward.id)}
                  className={`flex items-center gap-md p-md rounded-card border-2 transition-all ${
                    selectedWard === ward.id
                      ? 'border-primary bg-surface-container-low'
                      : 'border-outline-variant/30 bg-surface-container-lowest hover:border-outline-variant'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full ${ward.color} opacity-80`} />
                  <div className="text-left flex-grow">
                    <h3 className="font-h3 text-h3 text-on-surface">{ward.name}</h3>
                    <p className="font-body-sm text-on-surface-variant">Residential Area</p>
                  </div>
                  {selectedWard === ward.id && (
                    <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      check_circle
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <Link
            href={selectedWard ? '/tutorial' : '#'}
            className={`w-full h-14 rounded-full font-h3 shadow-md transition-all flex items-center justify-center ${
              selectedWard
                ? 'bg-primary text-on-primary hover:brightness-110 active:scale-[0.98]'
                : 'bg-outline text-on-background cursor-not-allowed opacity-50'
            }`}
          >
            Continue to Home
          </Link>
        </div>
      </main>
    </div>
  );
}
