'use client';

export default function SplashScreen() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#fff8f7] text-[#2a1615]">
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #e8bcb8 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[#fff0ef]/50 to-[#fff8f7] pointer-events-none" />

      <main className="relative z-10 flex flex-col items-center text-center px-4 max-w-md w-full">
        <div className="mb-8 flex flex-col items-center">
          <div className="w-24 h-24 bg-[#b7001a] rounded-full flex items-center justify-center text-white text-4xl font-bold mb-6 shadow-lg">
            CV
          </div>
          <h1 className="text-3xl font-bold text-[#2a1615] font-['Be_Vietnam_Pro'] tracking-tight mb-2">
            Citizen Voice
          </h1>
          <p className="text-lg text-[#b7001a] font-medium">Your Voice, Your Change</p>
        </div>
      </main>

      <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
        <span className="material-symbols-outlined text-6xl">public</span>
      </div>

      <div className="absolute bottom-0 left-0 p-6 opacity-10 pointer-events-none transform -rotate-12">
        <span className="material-symbols-outlined text-5xl">groups</span>
      </div>

      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#b7001a]/5 rounded-full blur-2xl -z-0" />
    </div>
  );
}
