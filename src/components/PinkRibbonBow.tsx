import React from 'react';
import { usePersonalization } from '../context/PersonalizationContext';

interface PinkRibbonBowProps {
  className?: string;
}

/**
 * Theme-aware corner ornament perched on answer buttons & lesson cards:
 * - girl: Dainty pastel pink ribbon bow
 * - boy: Sky-blue & gold superhero star shield
 * - forest: Emerald leaf & warm sun blossom
 */
export const PinkRibbonBow: React.FC<PinkRibbonBowProps> = ({ className = '' }) => {
  const { profile } = usePersonalization();

  if (profile.theme === 'boy') {
    return (
      <svg
        viewBox="0 0 44 44"
        className={`pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        {/* Sky-blue Superhero Star Shield */}
        <path
          d="M22 4 L37 10 V21 C37 31 30.5 37.5 22 41 C13.5 37.5 7 31 7 21 V10 Z"
          fill="#38BDF8"
          stroke="#0284C7"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M22 8 L33 12.6 V21 C33 28.5 28.2 33.6 22 36.4 C15.8 33.6 11 28.5 11 21 V12.6 Z"
          fill="#0EA5E9"
        />
        <path
          d="M22 13 L24.5 18.2 L30.2 19 L26 23 L27 28.6 L22 25.9 L17 28.6 L18 23 L13.8 19 L19.5 18.2 Z"
          fill="#FDE047"
          stroke="#CA8A04"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (profile.theme === 'forest') {
    return (
      <svg
        viewBox="0 0 46 42"
        className={`pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        {/* Twin fresh forest leaves + sunny yellow blossom */}
        <path
          d="M22 28 C12 28, 6 21, 7 12 C16 11, 23 17, 23 26 Z"
          fill="#34D399"
          stroke="#047857"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M24 28 C34 28, 40 21, 39 12 C30 11, 23 17, 23 26 Z"
          fill="#10B981"
          stroke="#047857"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="23" cy="18" r="7.5" fill="#FDE047" stroke="#D97706" strokeWidth="1.6" />
        <circle cx="23" cy="18" r="3" fill="#F59E0B" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 48 42"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Left trailing tail */}
      <path
        d="M21 20 C16 28, 12 34, 10 38 L17 35 L20 39 C22 33, 23 26, 24 22 Z"
        fill="#F9A8C9"
        stroke="#C96A8E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Right trailing tail */}
      <path
        d="M27 20 C31 28, 34 34, 37 38 L30 35 L27 39 C25 33, 25 26, 24 22 Z"
        fill="#F9A8C9"
        stroke="#C96A8E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Left bow loop */}
      <path
        d="M22 18 C14 8, 4 9, 4 17 C4 25, 14 25, 22 20 Z"
        fill="#FFB7D5"
        stroke="#C96A8E"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M19 18 C14 14, 9 14, 9 17.5 C9 20, 14 20.5, 19 19"
        fill="none"
        stroke="#FFE4EE"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Right bow loop */}
      <path
        d="M26 18 C34 8, 44 9, 44 17 C44 25, 34 25, 26 20 Z"
        fill="#FFB7D5"
        stroke="#C96A8E"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M29 18 C34 14, 39 14, 39 17.5 C39 20, 34 20.5, 29 19"
        fill="none"
        stroke="#FFE4EE"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Center knot */}
      <ellipse
        cx="24"
        cy="19"
        rx="4.6"
        ry="4.2"
        fill="#FF85B3"
        stroke="#C96A8E"
        strokeWidth="1.6"
      />
    </svg>
  );
};
