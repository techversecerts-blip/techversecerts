import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  showTagline = false,
  className = '',
}) => {
  const isDark = variant === 'dark';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`relative w-12 h-12 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center ${
          isDark
            ? 'bg-white shadow-lg shadow-cyan-500/20 ring-2 ring-white/25'
            : 'bg-white'
        }`}
      >
        <img
          src="/images/logo-3d-v2.jpg"
          alt="TechVerseCerts 3D T-Shield Logo"
          className="w-full h-full object-contain scale-125 mix-blend-multiply"
        />
      </div>
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-0.5 font-display font-extrabold tracking-tight text-xl sm:text-[22px]">
          <span className={isDark ? 'text-white' : 'text-slate-900'}>TechVerse</span>
          <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 bg-clip-text text-transparent">
            Certs
          </span>
        </div>
        {showTagline ? (
          <span
            className={`text-[10px] font-bold uppercase tracking-[0.18em] mt-1 ${
              isDark ? 'text-cyan-300/90' : 'text-indigo-600'
            }`}
          >
            TechVerse LLC · SSL &amp; Security
          </span>
        ) : (
          <span
            className={`text-[10px] font-semibold tracking-wider mt-0.5 ${
              isDark ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            techversecerts.com
          </span>
        )}
      </div>
    </div>
  );
};
