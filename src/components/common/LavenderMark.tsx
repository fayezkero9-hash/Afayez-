import React from 'react';

interface LavenderMarkProps {
  className?: string;
}

export const LavenderMark: React.FC<LavenderMarkProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M20 35V11"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <ellipse cx="20" cy="7.5" rx="2.3" ry="3.2" fill="#B7A2D5" />
    <ellipse cx="15.8" cy="12.2" rx="2.1" ry="2.8" transform="rotate(-24 15.8 12.2)" fill="#B7A2D5" />
    <ellipse cx="24.2" cy="12.2" rx="2.1" ry="2.8" transform="rotate(24 24.2 12.2)" fill="#B7A2D5" />
    <ellipse cx="15.4" cy="17.8" rx="2.2" ry="2.9" transform="rotate(-28 15.4 17.8)" fill="#C6A66B" fillOpacity="0.85" />
    <ellipse cx="24.6" cy="17.8" rx="2.2" ry="2.9" transform="rotate(28 24.6 17.8)" fill="#C6A66B" fillOpacity="0.85" />
    <ellipse cx="16.2" cy="23.4" rx="2" ry="2.6" transform="rotate(-22 16.2 23.4)" fill="#B7A2D5" fillOpacity="0.9" />
    <ellipse cx="23.8" cy="23.4" rx="2" ry="2.6" transform="rotate(22 23.8 23.4)" fill="#B7A2D5" fillOpacity="0.9" />
    <path
      d="M20 32C16.5 31 14 28.5 13 26.5M20 32C23.5 31 26 28.5 27 26.5"
      stroke="#A8B5A0"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);
