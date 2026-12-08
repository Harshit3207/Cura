import React from 'react';

/**
 * EURA dotted circular mark + wordmark matching the brand logo.
 */
export function CuraLogo({ className = 'w-6 h-6', color = 'currentColor' }) {
  // Dot coordinates arranged in a circular 'E' matrix
  const dots = [
    // Outer ring dots
    [16, 4], [21.5, 5.5], [10.5, 5.5],
    [6.5, 9.5], [25, 9.5],
    [4.5, 16],
    [6.5, 22.5], [25, 22.5],
    [10.5, 26.5], [16, 28], [21.5, 26.5],
    // Inner 'E' bars / core dots
    [10.5, 11], [15.5, 11], [20.5, 11],
    [10.5, 16], [15.5, 16], [20.5, 16],
    [10.5, 21], [15.5, 21], [20.5, 21],
  ];

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {dots.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.45" fill={color} />
      ))}
    </svg>
  );
}
