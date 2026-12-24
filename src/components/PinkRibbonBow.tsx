import React from 'react';

interface PinkRibbonBowProps {
  className?: string;
}

/**
 * Dainty pastel pink ribbon bow perched on the top-right corner of answer buttons & castle cards,
 * matching the Candy Kingdom screenshot design.
 */
export const PinkRibbonBow: React.FC<PinkRibbonBowProps> = ({ className = '' }) => (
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
