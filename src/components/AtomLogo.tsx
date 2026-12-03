import React from 'react';

interface AtomLogoProps {
  className?: string;
}

export const AtomLogo: React.FC<AtomLogoProps> = ({ className = 'w-8 h-8' }) => {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="24"
        cy="24"
        rx="19"
        ry="7.5"
        transform="rotate(30 24 24)"
        stroke="#4CE5CE"
        strokeWidth="2.2"
      />
      <ellipse
        cx="24"
        cy="24"
        rx="19"
        ry="7.5"
        transform="rotate(-30 24 24)"
        stroke="#087E88"
        strokeWidth="2.2"
      />
      <ellipse
        cx="24"
        cy="24"
        rx="19"
        ry="7.5"
        transform="rotate(90 24 24)"
        stroke="#7357C8"
        strokeWidth="2.2"
      />
      <circle cx="24" cy="24" r="4" fill="#4CE5CE" />
      <circle cx="38.5" cy="15.5" r="2" fill="#FFFFFF" className="dark:fill-white fill-[#081B32]" />
      <circle cx="9.5" cy="32.5" r="2" fill="#4CE5CE" />
      <circle cx="24" cy="5.5" r="2" fill="#7357C8" />
    </svg>
  );
};
