import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Settings } from 'lucide-react';
import { animate, motion, useInView } from 'framer-motion';
import { DotDigit } from './DotMatrix';

/**
 * Solves 8x8 linear system to map rectangle (0,0)-(w,h) onto 4 target points
 * [tl, tr, bl, br] and returns a CSS matrix3d(...) string.
 */
function computeMatrix3d(w, h, dst) {
  const src = [
    [0, 0],
    [w, 0],
    [0, h],
    [w, h],
  ];
  const A = [];
  const b = [];
  for (let i = 0; i < 4; i++) {
    const [sx, sy] = src[i];
    const [dx, dy] = dst[i];
    A.push([sx, sy, 1, 0, 0, 0, -dx * sx, -dx * sy]);
    b.push(dx);
    A.push([0, 0, 0, sx, sy, 1, -dy * sx, -dy * sy]);
    b.push(dy);
  }
  // Gaussian elimination with partial pivoting
  for (let col = 0; col < 8; col++) {
    let maxRow = col;
    for (let row = col + 1; row < 8; row++) {
      if (Math.abs(A[row][col]) > Math.abs(A[maxRow][col])) maxRow = row;
    }
    [A[col], A[maxRow]] = [A[maxRow], A[col]];
    [b[col], b[maxRow]] = [b[maxRow], b[col]];
    const pivot = A[col][col] || 1e-12;
    for (let j = col; j < 8; j++) A[col][j] /= pivot;
    b[col] /= pivot;
    for (let row = 0; row < 8; row++) {
      if (row === col) continue;
      const factor = A[row][col];
      for (let j = col; j < 8; j++) A[row][j] -= factor * A[col][j];
      b[row] -= factor * b[col];
    }
  }
  const [m0, m1, m2, m3, m4, m5, m6, m7] = b;
  // Column-major 4x4 CSS matrix3d
  return `matrix3d(${m0}, ${m3}, 0, ${m6}, ${m1}, ${m4}, 0, ${m7}, 0, 0, 1, 0, ${m2}, ${m5}, 0, 1)`;
}

const PHONE_SCREEN_W = 284;
const PHONE_SCREEN_H = 708;
// Exact measured inner glass corners of public/images/hand-phone-v2.jpg (896x1200)
const PHONE_CORNERS = [
  [183, 246], // top-left
  [460, 236], // top-right
  [442, 922], // bottom-left
  [719, 875], // bottom-right
];
const PHONE_MATRIX_3D = computeMatrix3d(PHONE_SCREEN_W, PHONE_SCREEN_H, PHONE_CORNERS);

const miniHeartLine =
  'M 0 32 L 5 30 L 9 33 L 14 27 L 19 29 L 24 22 L 29 25 L 34 20 L 39 24 L 45 27 L 50 23 L 55 26 L 61 18 L 66 21 L 72 17 L 78 22 L 84 19 L 90 23 L 96 20 L 102 15 L 108 18 L 114 13 L 120 17 L 126 11 L 132 15 L 138 9 L 144 16 L 150 18 L 156 14 L 162 17 L 168 12 L 174 15 L 180 18';

const STRAIN_MODES = [
  { label: 'Yesterday', value: 11.6, status: 'Balanced load: steady recovery' },
  { label: 'Today', value: 12.4, status: 'Moderate load: room to push more' },
  { label: '7d Avg', value: 13.1, status: 'Optimal training adaptation' },
];

function PhoneAppScreen() {
  const ticks = Array.from({ length: 27 }, (_, i) => i);

  return (
    <div
      style={{
        width: `${PHONE_SCREEN_W}px`,
        height: `${PHONE_SCREEN_H}px`,
        transform: PHONE_MATRIX_3D,
        transformOrigin: '0 0',
      }}
      className="absolute top-0 left-0 rounded-[40px] bg-[#06070a] text-white overflow-hidden select-none shadow-[inset_0_0_16px_rgba(0,0,0,0.9)]"
    >
      {/* Subtle diagonal glass reflection sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30"
        style={{
          background:
            'linear-gradient(125deg, rgba(255,255,255,0.06) 0%, transparent 32%, transparent 70%, rgba(255,255,255,0.03) 100%)',
        }}
      />

      <div className="relative z-10 px-4 pt-3.5 pb-4 h-full flex flex-col">
        {/* Top iOS Status Bar + Dynamic Island */}
        <div className="flex items-center justify-between px-2 mb-4 text-[10px] font-medium text-white/90">
          <span>9:41</span>
          <div className="w-[78px] h-[20px] rounded-full bg-black border border-white/5" />
          <div className="flex items-center gap-1">
            <span className="inline-block w-3 h-2 border border-white/80 rounded-[2px] relative">
              <span className="absolute inset-[1.5px] bg-white rounded-[1px]" />
            </span>
          </div>
        </div>

        {/* User Greeting Row */}
        <div className="flex items-center justify-between px-1 mb-4">
          <div className="flex items-center gap-2">
            <img
              src="/images/portrait-man.jpg"
              alt="Gin"
              className="w-7 h-7 rounded-full object-cover grayscale border border-white/30"
            />
            <span className="text-[11px] font-normal text-white/90">
              Morning, Gin!
            </span>
          </div>
          <span className="w-7 h-7 rounded-full bg-white/10 border border-white/10 flex items-center justify-center">
            <Settings className="w-3.5 h-3.5 text-white/75" />
          </span>
        </div>

        {/* Crimson Age Health Card inside Phone */}
        <div
          className="rounded-[24px] p-4 border border-white/10"
          style={{
            background:
              'radial-gradient(ellipse 110% 65% at 60% 0%, rgba(235, 56, 84, 0.96) 0%, rgba(162, 22, 46, 0.85) 38%, rgba(24, 5, 10, 0.98) 72%, #050508 100%)',
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
              <svg viewBox="0 0 16 16" fill="none" className="w-3 h-3 text-white">
                <circle cx="8" cy="4.2" r="1.6" fill="currentColor" />
                <path
                  d="M5 7.4C5 6.8 5.6 6.4 8 6.4C10.4 6.4 11 6.8 11 7.4L10.3 10.5H9.2L9.5 13.5H6.5L6.8 10.5H5.7L5 7.4Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="text-[10.5px] text-white/90">Age Health</span>
          </div>

          {/* Dot-Matrix 24 years */}
          <div className="my-3 flex items-center justify-center gap-2">
            <div className="flex items-center gap-1.5">
              <DotDigit char="2" dotClass="w-[3px] h-[3px]" gapClass="gap-[2.2px]" />
              <DotDigit char="4" dotClass="w-[3px] h-[3px]" gapClass="gap-[2.2px]" />
            </div>
            <span className="text-[9px] text-white/75 mt-1">years</span>
          </div>

          {/* Mini Pace Scale */}
          <div className="mt-2 mb-2.5">
            <div className="flex items-end justify-between text-[8px] mb-1">
              <span className="text-white/40">Slow</span>
              <span className="text-[10px] font-medium text-white">0.8x</span>
              <span className="text-white/40">Fast</span>
            </div>
            <div className="flex items-center justify-between h-4">
              {ticks.map((t) => (
                <span
                  key={t}
                  className={`rounded-full ${
                    t === 11
                      ? 'w-[2px] h-4 bg-white shadow-[0_0_6px_#fff]'
                      : t === 13
                      ? 'w-[1px] h-3 bg-white/45'
                      : 'w-[1px] h-2 bg-white/20'
                  }`}
                />
              ))}
            </div>
            <div className="flex justify-between text-[7px] text-white/35 mt-1">
              <span>-1.0x</span>
              <span>1.0x</span>
              <span>3.0x</span>
            </div>
          </div>

          <div className="text-center pt-1">
            <p className="text-[8.5px] text-white/45">Steady and Healthy</p>
            <p className="text-[10px] font-medium text-white/95 mt-0.5">
              Bio Age 4.7 younger
            </p>
          </div>
        </div>

        {/* Section Label */}
        <p className="text-[14px] font-light text-white/90 mt-4 mb-2.5 px-1">
          Health Parameter
        </p>

        {/* Bottom Heart Report Card */}
        <div
          className="rounded-[20px] p-3.5 border border-white/10 flex-1 flex flex-col justify-between"
          style={{
            background:
              'linear-gradient(180deg, rgba(22, 23, 28, 0.9) 0%, rgba(7, 8, 12, 0.98) 100%)',
          }}
        >
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-white/15 flex items-center justify-center text-[8px]">
              ♥
            </span>
            <span className="text-[10px] text-white/90">Heart Report</span>
          </div>

          <svg viewBox="0 0 180 40" className="w-full h-9 overflow-visible my-1">
            <defs>
              <linearGradient id="phoneMiniHr" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`${miniHeartLine} L 180 40 L 0 40 Z`} fill="url(#phoneMiniHr)" />
            <path
              d={miniHeartLine}
              fill="none"
              stroke="#dbeafe"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <p className="text-[13px] font-light text-white leading-none">
                47<span className="text-[7px] text-white/65 ml-0.5">bpm</span>
              </p>
              <p className="text-[6.5px] text-white/45 mt-1">Resting heart rate</p>
            </div>
            <div>
              <p className="text-[13px] font-light text-white leading-none">
                62<span className="text-[7px] text-white/65 ml-0.5">ms</span>
              </p>
              <p className="text-[6.5px] text-white/45 mt-1">Heart Rate Variability</p>
            </div>
            <div>
              <p className="text-[13px] font-light text-white leading-none">
                95<span className="text-[7px] text-white/65 ml-0.5">%</span>
              </p>
              <p className="text-[6.5px] text-white/45 mt-1">Oxygen saturation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LeftHandPhoneCard() {
  const frameRef = useRef(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const update = () => {
      setScale((el.clientWidth || 448) / 896);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-[28px] overflow-hidden bg-[#050914] border border-white/10 h-[460px] sm:h-[520px] lg:h-[560px] group"
    >
      {/* Scaled 896x1200 photo + perspective-locked React UI inside phone glass */}
      <div
        ref={frameRef}
        className="absolute -top-[15%] -left-[5%] w-[112%] aspect-[896/1200]"
      >
        <div
          style={{
            width: '896px',
            height: '1200px',
            transform: `scale(${scale})`,
            transformOrigin: '0 0',
          }}
          className="relative"
        >
          <img
            src="/images/hand-phone-v2.jpg"
            alt="Hand holding titanium smartphone with EURA app"
            className="w-full h-full block select-none pointer-events-none"
          />
          <PhoneAppScreen />
        </div>
      </div>
    </motion.div>
  );
}

function StrainBentoCard() {
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: true, amount: 0.3 });
  const [modeIdx, setModeIdx] = useState(1); // Default: Today (12.4)
  const [displayStrain, setDisplayStrain] = useState(0);

  const currentMode = STRAIN_MODES[modeIdx];

  useEffect(() => {
    if (!inView) return;
    const ctrl = animate(0, currentMode.value, {
      duration: 1.35,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplayStrain(v),
    });
    return () => ctrl.stop();
  }, [inView, currentMode.value]);

  const strainStr = displayStrain.toFixed(1).padStart(4, '0'); // e.g. "12.4"

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-[28px] overflow-hidden border border-white/15 h-[460px] sm:h-[520px] lg:h-[560px] flex items-center justify-center"
      style={{
        background:
          'linear-gradient(108deg, #d7cff5 0%, #98aef0 36%, #2f56c8 68%, #10246b 100%)',
      }}
    >
      {/* Blurred Runner Silhouette Behind Widget */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-65">
        <img
          src="/images/hero-runner-raw.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-[58%_18%] -scale-x-100 blur-[26px] brightness-[0.22] contrast-[1.4] scale-110"
        />
      </div>

      {/* Floating Strain 12.4 Frosted Widget */}
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="relative z-10 w-[275px] sm:w-[305px] h-[225px] sm:h-[245px] rounded-[28px] p-5 sm:p-6 flex flex-col justify-between select-none overflow-hidden border border-white/40 shadow-[0_32px_70px_rgba(6,12,42,0.65)]"
        style={{
          background:
            'linear-gradient(180deg, rgba(145, 175, 252, 0.86) 0%, rgba(62, 98, 206, 0.90) 38%, rgba(11, 18, 52, 0.97) 72%, #04060e 100%)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
        }}
      >
        {/* Starry Sparkles in Lower Dark Band */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.75) 0.9px, transparent 0.9px)',
            backgroundSize: '20px 20px',
            maskImage:
              'linear-gradient(to bottom, transparent 42%, black 75%, black 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 42%, black 75%, black 100%)',
          }}
        />

        {/* Header: Strain + < Today > */}
        <div className="relative z-10 flex items-center justify-between text-[11px] text-white/90">
          <span className="font-normal tracking-tight">Strain</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setModeIdx((i) => (i - 1 + STRAIN_MODES.length) % STRAIN_MODES.length)
              }
              aria-label="Previous day strain"
              className="p-0.5 text-white/65 hover:text-white cursor-pointer"
            >
              <ChevronLeft className="w-3 h-3" />
            </button>
            <span className="px-2.5 py-0.5 rounded-full bg-white/20 border border-white/25 text-[9.5px] font-medium text-white">
              {currentMode.label}
            </span>
            <button
              type="button"
              onClick={() => setModeIdx((i) => (i + 1) % STRAIN_MODES.length)}
              aria-label="Next day strain"
              className="p-0.5 text-white/65 hover:text-white cursor-pointer"
            >
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Center Dot-Matrix 12.4 */}
        <div className="relative z-10 flex items-center justify-center gap-2 my-1">
          {strainStr.split('').map((ch, idx) => (
            <DotDigit
              key={idx}
              char={ch}
              dotClass="w-[4px] h-[4px]"
              gapClass="gap-[3px]"
            />
          ))}
        </div>

        {/* Bottom 2-Line Caption */}
        <div className="relative z-10 text-center">
          <p className="text-[11px] text-white/65 leading-tight">Daily Strain</p>
          <p className="text-[11.5px] font-normal text-white/95 mt-1 tracking-tight">
            {currentMode.status}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function BentoCardsSection() {
  return (
    <section className="relative bg-[#08080a] text-white pt-10 pb-5">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <LeftHandPhoneCard />
          <StrainBentoCard />
        </div>
      </div>
    </section>
  );
}
