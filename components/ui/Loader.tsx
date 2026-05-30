'use client';

import { useEffect, useState } from 'react';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 400);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  if (done) return null;

  return (
    <div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center transition-opacity duration-500"
      style={{
        background: '#0d0d0c',
        opacity: done ? 0 : 1,
      }}
    >
      {/* Rotating rings */}
      <div className="relative w-40 h-40 mb-8 flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full border-2 border-transparent animate-spin"
          style={{ borderTopColor: '#ffd700', animationDuration: '1.2s' }}
        />
        <div
          className="absolute inset-4 rounded-full border border-transparent animate-spin"
          style={{ borderBottomColor: '#b8860b', animationDuration: '0.8s', animationDirection: 'reverse' }}
        />
        <img
          src="/loading-logo.png"
          alt="Loading..."
          className="w-48 h-48 object-contain mix-blend-screen relative z-10"
        />
      </div>

      <div className="font-inter font-black text-white text-lg tracking-[0.4em] mb-1">LOGITRIX</div>
      <div className="font-inter text-accent-mid text-[10px] tracking-[0.6em] mb-8 font-bold">SOLUTIONS</div>

      {/* Progress bar */}
      <div className="w-48 h-px bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-100"
          style={{
            width: `${Math.min(progress, 100)}%`,
            background: 'linear-gradient(90deg, #b8860b, #ffd700)',
          }}
        />
      </div>
      <div className="font-inter text-accent-dark text-[10px] mt-3 tracking-widest font-bold">
        {Math.min(Math.round(progress), 100)}%
      </div>
    </div>
  );
}
