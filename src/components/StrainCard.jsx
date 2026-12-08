import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { DotDigit } from './DotMatrix';

export function StrainCard({
  className = '',
  label = 'Age Health',
  targetAge = 24,
  targetPace = 0.8,
}) {
  const cardRef = useRef(null);
  const rulerRef = useRef(null);
  const inView = useInView(cardRef, { once: true, amount: 0.35 });

  const [displayAge, setDisplayAge] = useState(0);
  const [pace, setPace] = useState(-1.0);
  const [dragging, setDragging] = useState(false);

  const ticks = Array.from({ length: 33 }, (_, i) => i);

  // Animate dot-matrix age & pace bar when card enters viewport
  useEffect(() => {
    if (!inView) return;

    const ageCtrl = animate(0, targetAge, {
      duration: 1.45,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplayAge(Math.round(v)),
    });

    const paceCtrl = animate(-1.0, targetPace, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setPace(v),
    });

    return () => {
      ageCtrl.stop();
      paceCtrl.stop();
    };
  }, [inView, targetAge, targetPace]);

  // Interactive tick-bar scrubbing (-1.0x .. 3.0x)
  const updatePaceFromPointer = (clientX) => {
    const el = rulerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const nextPace = -1.0 + ratio * 4.0;
    setPace(nextPace);
    // Sync biological age dynamically around 24 years
    const adjustedAge = Math.max(18, Math.min(36, Math.round(22 + (nextPace + 0.5) * 1.6)));
    setDisplayAge(adjustedAge);
  };

  const paceRatio = Math.max(0, Math.min(1, (pace + 1.0) / 4.0));
  const activeTickIndex = Math.round(paceRatio * (ticks.length - 1));
  const ageStr = String(displayAge).padStart(2, '0');

  const statusText =
    pace < 0.7 ? 'Deep Recovery Pace' : pace <= 1.15 ? 'Steady and Healthy' : 'Accelerated Aging';
  const bioDiff = (28.7 - displayAge).toFixed(1);
  const bioLine =
    Number(bioDiff) >= 0
      ? `Bio Age ${bioDiff} younger`
      : `Bio Age ${Math.abs(Number(bioDiff)).toFixed(1)} older`;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={`crimson-card rounded-[28px] p-5 sm:p-6 text-white flex flex-col justify-between select-none relative overflow-hidden ${className}`}
    >
      {/* Subtle starry speckles in the dark middle band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.55) 0.75px, transparent 0.75px)',
          backgroundSize: '22px 22px',
          maskImage:
            'linear-gradient(to bottom, transparent 20%, black 55%, transparent 90%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 20%, black 55%, transparent 90%)',
        }}
      />

      {/* Top Row: Person Icon Badge + Age Health */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-full bg-white/20 border border-white/25 flex items-center justify-center">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="w-3.5 h-3.5 text-white"
            >
              <circle cx="8" cy="4.2" r="1.6" fill="currentColor" />
              <path
                d="M5 7.4C5 6.8 5.6 6.4 8 6.4C10.4 6.4 11 6.8 11 7.4L10.3 10.5H9.2L9.5 13.5H6.5L6.8 10.5H5.7L5 7.4Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="text-[12px] font-normal text-white/90 tracking-tight">
            {label}
          </span>
        </div>

        {/* Subtle Live Pulse Dot */}
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-300 opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-200" />
        </span>
      </div>

      {/* Center Animated Dot-Matrix Digits + years */}
      <div className="relative z-10 my-4 flex items-center justify-center gap-2.5">
        <div className="flex items-center gap-2">
          <DotDigit char={ageStr[0]} />
          <DotDigit char={ageStr[1]} />
        </div>
        <span className="text-[11px] font-normal text-white/75 self-center mt-1">
          years
        </span>
      </div>

      {/* Interactive Horizontal Pace Scale */}
      <div className="relative z-10 mb-3">
        <div className="flex items-end justify-between text-[10px] mb-1.5">
          <span className="text-white/40">Slow</span>
          <span className="text-[12px] font-medium text-white tracking-tight tabular-nums">
            {pace.toFixed(1)}x
          </span>
          <span className="text-white/40">Fast</span>
        </div>

        <div
          ref={rulerRef}
          onPointerDown={(e) => {
            setDragging(true);
            e.currentTarget.setPointerCapture(e.pointerId);
            updatePaceFromPointer(e.clientX);
          }}
          onPointerMove={(e) => {
            if (dragging) updatePaceFromPointer(e.clientX);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          title="Drag or click to test biological pace"
          className="relative flex items-center justify-between h-6 cursor-ew-resize touch-none"
        >
          {ticks.map((t) => {
            const isActive = t === activeTickIndex;
            const isCenter = t === 16;
            const dist = Math.abs(t - activeTickIndex);
            return (
              <div
                key={t}
                className={`rounded-full transition-all duration-150 ${
                  isActive
                    ? 'w-[2.5px] h-5 bg-white shadow-[0_0_10px_rgba(255,255,255,0.95)]'
                    : dist <= 2
                    ? 'w-[1.2px] h-3.5 bg-white/50'
                    : isCenter
                    ? 'w-[1.5px] h-3.5 bg-white/40'
                    : 'w-[1px] h-2.5 bg-white/20'
                }`}
              />
            );
          })}
        </div>

        <div className="flex justify-between text-[9px] text-white/35 mt-1 font-normal">
          <span>-1.0x</span>
          <span>1.0x</span>
          <span>3.0x</span>
        </div>
      </div>

      {/* Bottom Two-Line Caption */}
      <div className="relative z-10 text-center pt-1">
        <p className="text-[10.5px] text-white/45 leading-tight">{statusText}</p>
        <p className="text-[12.5px] font-medium text-white/95 mt-1 tracking-tight">
          {bioLine}
        </p>
      </div>
    </motion.div>
  );
}
