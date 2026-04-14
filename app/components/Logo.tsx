import React from 'react';

export default function Logo({ className = 'h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 167 65" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      {/* M */}
      <path d="M 0 40 L 16 4 Q 18 0 22 0 Q 24 0 26 4 L 35 20 L 44 4 Q 46 0 50 0 Q 52 0 54 4 L 70 40 L 55 40 L 48 22 L 35 40 L 22 22 L 15 40 Z" />
      {/* E */}
      <path d="M 75 0 L 110 0 L 105 12 L 89 12 L 89 16 L 100 16 L 100 24 L 89 24 L 89 28 L 108 28 L 103 40 L 75 40 Z" />
      {/* A */}
      <path d="M 115 40 L 136 4 Q 138 0 142 0 Q 144 0 146 4 L 167 40 L 152 40 L 147 28 L 135 28 L 130 40 Z M 141 12 L 138 20 L 144 20 Z" />
      {/* ENERGY */}
      <text
        x="83.5"
        y="58"
        fontSize="11.5"
        fontWeight="500"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="0.42em"
        textAnchor="middle"
      >
        ENERGY
      </text>
    </svg>
  );
}
