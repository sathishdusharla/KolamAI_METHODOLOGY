
import React from 'react';

type IconProps = {
  className?: string;
};

export const CameraIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export const UploadIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
  </svg>
);

export const DotGridIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <circle cx="8" cy="8" r="3"/>
        <circle cx="20" cy="8" r="3"/>
        <circle cx="32" cy="8" r="3"/>
        <circle cx="8" cy="20" r="3"/>
        <circle cx="20" cy="20" r="3"/>
        <circle cx="32" cy="20" r="3"/>
        <circle cx="8" cy="32" r="3"/>
        <circle cx="20" cy="32" r="3"/>
        <circle cx="32" cy="32" r="3"/>
    </svg>
);

export const StrokeIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 20 C 5 5, 35 5, 35 20 S 5 35, 5 20 Z"/>
    </svg>
);

export const SymmetryIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 2 L2 20 L20 38 L38 20 Z"/>
        <path d="M20 10 L10 20 L20 30 L30 20 Z"/>
        <circle cx="20" cy="20" r="2" fill="currentColor"/>
    </svg>
);

export const PlayIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
  </svg>
);

export const DownloadIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

export const ShareIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
  </svg>
);

export const RightArrowIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 12h14" />
  </svg>
);

export const KolamAILogo: React.FC<IconProps> = ({ className }) => (
  <div className={`flex items-center space-x-2 ${className}`}>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M2 7L12 12L22 7" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 22V12" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M20 4.5L7 10.5" stroke="#4A5568" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="font-semibold text-gray-700 text-lg">Kolam AI</span>
  </div>
);

export const KolamOnScreen: React.FC<IconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="kolamGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#f59e0b' }} />
          <stop offset="30%" style={{ stopColor: '#ef4444' }} />
          <stop offset="60%" style={{ stopColor: '#8b5cf6' }} />
          <stop offset="100%" style={{ stopColor: '#3b82f6' }} />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Dot grid pattern */}
      <g fill="#ffffff40" opacity="0.6">
        {Array.from({ length: 9 }, (_, i) => 
          Array.from({ length: 9 }, (_, j) => (
            <circle 
              key={`${i}-${j}`} 
              cx={25 + j * 18.75} 
              cy={25 + i * 18.75} 
              r="1.5"
            />
          ))
        )}
      </g>
      
      {/* Traditional Kolam pattern */}
      <g stroke="url(#kolamGradient)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)">
        
        {/* Central lotus motif */}
        <g transform="translate(100,100)">
          {/* Inner lotus petals */}
          {Array.from({ length: 8 }, (_, i) => (
            <path 
              key={`petal-${i}`}
              d="M0,0 Q0,-20 15,-15 Q20,0 0,0" 
              transform={`rotate(${i * 45})`}
            />
          ))}
          
          {/* Outer decorative ring */}
          <circle cx="0" cy="0" r="35" strokeWidth="2"/>
          
          {/* Radiating patterns */}
          {Array.from({ length: 8 }, (_, i) => (
            <g key={`radial-${i}`} transform={`rotate(${i * 45})`}>
              <path d="M0,-35 Q10,-45 0,-55 Q-10,-45 0,-35"/>
              <path d="M0,-55 L0,-65"/>
            </g>
          ))}
        </g>
        
        {/* Corner flourishes */}
        <g transform="translate(50,50)">
          <path d="M0,0 Q-15,-15 -30,0 Q-15,15 0,0"/>
          <path d="M-30,0 Q-40,-10 -50,0 Q-40,10 -30,0"/>
        </g>
        
        <g transform="translate(150,50) rotate(90)">
          <path d="M0,0 Q-15,-15 -30,0 Q-15,15 0,0"/>
          <path d="M-30,0 Q-40,-10 -50,0 Q-40,10 -30,0"/>
        </g>
        
        <g transform="translate(150,150) rotate(180)">
          <path d="M0,0 Q-15,-15 -30,0 Q-15,15 0,0"/>
          <path d="M-30,0 Q-40,-10 -50,0 Q-40,10 -30,0"/>
        </g>
        
        <g transform="translate(50,150) rotate(270)">
          <path d="M0,0 Q-15,-15 -30,0 Q-15,15 0,0"/>
          <path d="M-30,0 Q-40,-10 -50,0 Q-40,10 -30,0"/>
        </g>
        
        {/* Connecting loops between corners and center */}
        <path d="M50,50 Q100,25 150,50" strokeWidth="2"/>
        <path d="M150,50 Q175,100 150,150" strokeWidth="2"/>
        <path d="M150,150 Q100,175 50,150" strokeWidth="2"/>
        <path d="M50,150 Q25,100 50,50" strokeWidth="2"/>
        
        {/* Traditional curved lines */}
        <path d="M75,75 Q100,50 125,75" strokeWidth="2"/>
        <path d="M125,75 Q150,100 125,125" strokeWidth="2"/>
        <path d="M125,125 Q100,150 75,125" strokeWidth="2"/>
        <path d="M75,125 Q50,100 75,75" strokeWidth="2"/>
        
        {/* Central decorative elements */}
        <circle cx="100" cy="100" r="5" fill="url(#kolamGradient)"/>
        <circle cx="100" cy="100" r="15" strokeWidth="1"/>
        <circle cx="100" cy="100" r="25" strokeWidth="1"/>
        
        {/* Intricate border patterns */}
        <path d="M20,20 Q30,10 40,20 Q50,30 60,20 Q70,10 80,20" strokeWidth="1.5"/>
        <path d="M120,20 Q130,10 140,20 Q150,30 160,20 Q170,10 180,20" strokeWidth="1.5"/>
        <path d="M20,180 Q30,190 40,180 Q50,170 60,180 Q70,190 80,180" strokeWidth="1.5"/>
        <path d="M120,180 Q130,190 140,180 Q150,170 160,180 Q170,190 180,180" strokeWidth="1.5"/>
        
        <path d="M20,20 Q10,30 20,40 Q30,50 20,60 Q10,70 20,80" strokeWidth="1.5"/>
        <path d="M20,120 Q10,130 20,140 Q30,150 20,160 Q10,170 20,180" strokeWidth="1.5"/>
        <path d="M180,20 Q190,30 180,40 Q170,50 180,60 Q190,70 180,80" strokeWidth="1.5"/>
        <path d="M180,120 Q190,130 180,140 Q170,150 180,160 Q190,170 180,180" strokeWidth="1.5"/>
      </g>
    </svg>
);
