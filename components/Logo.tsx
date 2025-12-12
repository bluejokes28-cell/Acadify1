import React from 'react';
import { GraduationCap } from './Icons';

interface LogoProps {
  className?: string;
  iconSize?: number;
  textSize?: string;
}

const Logo: React.FC<LogoProps> = ({ className = '', iconSize = 6, textSize = 'text-xl' }) => {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative flex items-center justify-center">
        <div className={`w-${iconSize + 4} h-${iconSize + 4} bg-gradient-to-tr from-indigo-600 to-emerald-500 rounded-xl shadow-lg shadow-indigo-500/20 rotate-3 transform transition-transform group-hover:rotate-6`}></div>
        <div className={`absolute inset-0 bg-slate-900 rounded-xl m-[2px] flex items-center justify-center`}>
            <GraduationCap className={`w-${iconSize} h-${iconSize} text-transparent bg-clip-text bg-gradient-to-tr from-indigo-400 to-emerald-400`} stroke="url(#gradient-stroke)" />
             {/* Define gradient for SVG stroke */}
             <svg width="0" height="0">
              <linearGradient id="gradient-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop stopColor="#818cf8" offset="0%" />
                <stop stopColor="#34d399" offset="100%" />
              </linearGradient>
            </svg>
        </div>
      </div>
      <div className="flex flex-col">
        <h1 className={`${textSize} font-bold tracking-tight text-white leading-none`}>
          Acad<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">ify</span>
        </h1>
      </div>
    </div>
  );
};

export default Logo;