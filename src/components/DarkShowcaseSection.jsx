import React, { useEffect, useRef, useState } from 'react';
import { Activity, ShieldCheck, Sparkles } from 'lucide-react';
import { animate, motion, useInView } from 'framer-motion';
import { CuraLogo } from './CuraLogo';
import { StrainCard } from './StrainCard';
import { EuraBand3D } from './EuraBand3D';
import { AnimatedNumber } from './AnimatedNumber';

const bandColors = [
  { name: 'Heather Ivory', hex: '#d8d5ce' },
  { name: 'Mist Silver', hex: '#a3aab8' },
  { name: 'Slate Grey', hex: '#525866' },
  { name: 'Obsidian', hex: '#1e222b' },
];

function ReadinessCard() {
  const cardRef = useRef(null);
  const barRef = useRef(null);
  const inView = useInView(cardRef, { once: true, amount: 0.35 });
  const [readiness, setReadiness] = useState(0);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const ctrl = animate(0, 88, {
      duration: 1.45,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setReadiness(Math.round(v)),
    });
    return () => ctrl.stop();
  }, [inView]);

  const scrubReadiness = (clientX) => {
    const el = barRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.round(
      Math.max(10, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
    );
    setReadiness(pct);
  };

  const recoveryState =
    readiness >= 80 ? 'Peak' : readiness >= 50 ? 'Balanced' : 'Rest';

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="dark-glass-card rounded-[20px] p-4 w-[225px] select-none"
    >
      <div className="flex items-center justify-between text-[11px] text-white/65 mb-3">
        <span className="flex items-center gap-1.5">
          <span className="relative flex w-2 h-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-60" />
            <span className="relative inline-flex rounded-full w-2 h-2 bg-blue-400" />
          </span>
          Readiness
        </span>
        <span className="text-white/95 font-semibold tabular-nums">
          {readiness}%
        </span>
      </div>

      {/* Interactive & Animated Running Progress Bar */}
      <div
        ref={barRef}
        onPointerDown={(e) => {
          setDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          scrubReadiness(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging) scrubReadiness(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        title="Click or drag to adjust Readiness"
        className="relative h-3 w-full rounded-full bg-white/10 overflow-hidden p-[2px] cursor-ew-resize touch-none"
      >
        <div
          style={{ width: `${readiness}%` }}
          className="relative h-full rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.65)] overflow-hidden transition-[width] duration-75"
        >
          {/* Running Shimmer Pulse */}
          <motion.div
            animate={{ x: ['-100%', '220%'] }}
            transition={{
              duration: 2.1,
              repeat: Infinity,
              ease: 'easeInOut',
              repeatDelay: 0.5,
            }}
            className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent skew-x-[-20deg]"
          />
        </div>
      </div>

      <div className="mt-3 flex justify-between text-[10px] text-white/40">
        <span>Recovery</span>
        <span className="text-sky-300 font-medium">{recoveryState}</span>
      </div>
    </motion.div>
  );
}

function DailyGoalRingCard() {
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: true, amount: 0.35 });
  const [goalPct, setGoalPct] = useState(0);
  const [syncPulse, setSyncPulse] = useState(0);

  const circumference = 251.2;

  useEffect(() => {
    if (!inView) return;
    const ctrl = animate(0, 100, {
      duration: 1.55,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setGoalPct(Math.round(v)),
    });
    return () => ctrl.stop();
  }, [inView, syncPulse]);

  const handleResync = () => {
    setGoalPct(0);
    setSyncPulse((s) => s + 1);
  };

  // Match subtle open gap at top of 100% ring (251.2 - ~239)
  const dashOffset = circumference - (goalPct / 100) * 239;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="dark-glass-card rounded-[22px] p-5 w-[190px] flex flex-col items-center select-none"
    >
      <p className="text-[10px] uppercase tracking-[0.14em] text-white/50 mb-3">
        Daily Goal
      </p>
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="7"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="url(#ringGrad)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <span className="absolute text-[18px] font-medium text-white tabular-nums">
          {goalPct}%
        </span>
      </div>
      <motion.button
        type="button"
        onClick={handleResync}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        title="Click to re-sync sleep ring"
        className="mt-3 px-3.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] text-white/80 cursor-pointer transition-colors"
      >
        Sleep Sync
      </motion.button>
    </motion.div>
  );
}

export function DarkShowcaseSection() {
  const [selectedColor, setSelectedColor] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0.5);
  const stageRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const el = stageRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const stageCenter = rect.top + rect.height * 0.5;
      const totalTravel = vh + rect.height * 0.7;
      const raw = (vh + rect.height * 0.35 - stageCenter) / totalTravel;
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      id="product"
      className="relative bg-[#08080a] text-white pt-28 pb-24 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        {/* Centered Statement with Inline Mini Badges */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[780px] mx-auto text-center mb-24"
        >
          <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-light leading-[1.32] tracking-[-0.03em] text-white/95">
            Freedom to move{' '}
            <motion.span
              whileHover={{ scale: 1.15, rotate: -6 }}
              className="inline-flex items-center justify-center align-middle w-8 h-8 md:w-9 md:h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 shadow-[0_6px_18px_rgba(59,130,246,0.45)] mx-1 -mt-1 cursor-default"
            >
              <Activity className="w-4 h-4 text-white" />
            </motion.span>{' '}
            clarity to
            <br className="hidden sm:inline" /> understand{' '}
            <motion.span
              whileHover={{ scale: 1.15, rotate: 6 }}
              className="inline-flex items-center justify-center align-middle w-8 h-8 md:w-9 md:h-9 rounded-xl bg-white/10 border border-white/20 mx-1 -mt-1 cursor-default"
            >
              <Sparkles className="w-4 h-4 text-sky-300" />
            </motion.span>{' '}
            confidence to trust
            <br className="hidden sm:inline" /> wellness the way it{' '}
            <motion.span
              whileHover={{ scale: 1.15, rotate: -6 }}
              className="inline-flex items-center justify-center align-middle w-8 h-8 md:w-9 md:h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 shadow-[0_6px_18px_rgba(37,99,235,0.45)] mx-1 -mt-1 cursor-default"
            >
              <ShieldCheck className="w-4 h-4 text-white" />
            </motion.span>{' '}
            should feel
          </h2>
        </motion.div>

        {/* Sub-Header Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-white/[0.06] pb-10 mb-14"
        >
          <div className="text-center sm:text-left">
            <p className="text-[15px] font-medium text-white/95 tracking-[-0.01em]">
              Your Data in Motion
            </p>
            <p className="text-[11px] text-white/45 mt-0.5">
              Every beat, every breath
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.1, rotate: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            className="w-11 h-11 rounded-[14px] bg-white flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.2)] cursor-pointer"
          >
            <CuraLogo className="w-6 h-6 text-[#08080a]" />
          </motion.div>

          <div className="text-center sm:text-right">
            <p className="text-[15px] font-medium text-white/95 tracking-[-0.01em]">
              Your Health, Simplified
            </p>
            <p className="text-[11px] text-white/45 mt-0.5">
              Designed for 24/7 wear
            </p>
          </div>
        </motion.div>

        {/* Centerpiece Scroll-Scrubbed 3D Wearable Band + Flanking Cards */}
        <div ref={stageRef} className="relative py-10 md:py-16">
          {/* Subtle Dot-Matrix Texture */}
          <div className="absolute inset-0 dot-matrix-bg opacity-45 pointer-events-none [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black_30%,transparent_100%)]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Readiness Card */}
            <div className="lg:col-span-3 flex justify-center lg:justify-start">
              <ReadinessCard />
            </div>

            {/* Center Product: Interactive Scroll-Driven 3D EURA Band */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/40 mb-2">
                EURA BAND · {bandColors[selectedColor].name.toUpperCase()}
              </p>
              <div className="relative w-[300px] sm:w-[380px] md:w-[440px] h-[280px] sm:h-[340px] md:h-[380px] flex items-center justify-center">
                <EuraBand3D
                  scrollProgress={scrollProgress}
                  bandColor={bandColors[selectedColor].hex}
                />
              </div>
            </div>

            {/* Right Swatches + Animated +31K Stat */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-3 flex flex-col items-center lg:items-start gap-6"
            >
              <div>
                <div className="flex items-center gap-3">
                  {bandColors.map((swatch, idx) => (
                    <motion.button
                      key={swatch.name}
                      type="button"
                      onClick={() => setSelectedColor(idx)}
                      whileHover={{ scale: 1.16 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={`Select ${swatch.name} band`}
                      className="relative w-6 h-6 rounded-full cursor-pointer flex items-center justify-center"
                    >
                      <span
                        style={{ backgroundColor: swatch.hex }}
                        className="w-6 h-6 rounded-full border border-white/25 block"
                      />
                      {selectedColor === idx && (
                        <motion.span
                          layoutId="swatch-active-ring"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 26,
                          }}
                          className="absolute -inset-1 rounded-full border-2 border-white pointer-events-none"
                        />
                      )}
                    </motion.button>
                  ))}
                </div>

                <p className="mt-5 text-[36px] md:text-[42px] font-light tracking-[-0.03em] leading-none text-white tabular-nums">
                  <AnimatedNumber value={31} prefix="+" suffix="K" duration={1.45} />
                </p>
                <p className="mt-2 text-[12px] text-white/50 leading-relaxed max-w-[190px]">
                  Active members tracking daily recovery, strain, and sleep
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* App Sync & Metrics Row */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          {/* Left Sync Copy + Animated Sleep Score Ring Card */}
          <div className="md:col-span-6 flex flex-col items-start gap-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[360px]"
            >
              <div className="inline-flex items-center gap-1.5 mb-3">
                <CuraLogo className="w-5 h-5 text-white" />
                <span className="text-[14px] font-light tracking-[0.18em] text-white">
                  URA
                </span>
              </div>
              <p className="text-[19px] md:text-[21px] font-light text-white/90 leading-[1.35] tracking-[-0.02em]">
                Your data syncs straight to the app and your preferred health
                system
              </p>
            </motion.div>

            <DailyGoalRingCard />
          </div>

          {/* Right Animated & Interactive Age Health Card */}
          <div className="md:col-span-6 flex justify-start md:justify-end">
            <StrainCard
              className="w-[270px] sm:w-[292px] h-[270px] sm:h-[292px]"
              label="Age Health"
              targetAge={24}
              targetPace={0.8}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
