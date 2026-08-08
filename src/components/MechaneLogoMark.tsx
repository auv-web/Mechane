import React from 'react';

// Circuit M badge mark.
export function MechaneLogoMark({ isLight, size = 'md' }: { isLight?: boolean; size?: 'md' | 'lg' }) {
  const dims = size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const iconDims = size === 'lg' ? 'w-7 h-7' : 'w-5 h-5';

  return (
    <div
      className={`relative ${dims} rounded-xl flex justify-center items-center overflow-hidden border bg-gradient-to-tr from-blue-600 to-indigo-600 border-blue-400/50 shadow-[inset_0_-2px_0_rgba(0,0,0,0.2),0_4px_10px_rgba(59,130,246,0.3)]`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.15)_50%,transparent_75%)] bg-[length:250%_250%,100%_100%] animate-[shimmer_3s_infinite_linear]"></div>
      
      <svg className={`${iconDims} drop-shadow-md z-10 text-white`} viewBox="0 0 24 24">
        <path d="M5 20 L5 6 L12 14 L19 6 L19 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="5" cy="6" r="1.8" fill="currentColor"/>
        <circle cx="19" cy="6" r="1.8" fill="currentColor"/>
        <circle cx="12" cy="14" r="1.8" fill="currentColor"/>
      </svg>
    </div>
  );
}
