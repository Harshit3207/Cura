import React from 'react';
import { motion } from 'framer-motion';
import { StrainCard } from './StrainCard';
import { AnimatedNumber } from './AnimatedNumber';
import { HeroRunnerCanvas } from './HeroRunnerCanvas';
import { HeroAuraParticles } from './HeroAuraParticles';

const arrowMatrix = [
  [0, 1, 1, 1, 1],
  [0, 0, 0, 1, 1],
  [0, 0, 1, 0, 1],
  [0, 1, 0, 0, 1],
  [1, 0, 0, 0, 0],
];

function DotArrowUpRight() {
  return (
    <div className="grid grid-cols-5 gap-[2.2px]">
      {arrowMatrix.flatMap((row, rIdx) =>
        row.map((on, cIdx) => (
          <span
            key={`${rIdx}-${cIdx}`}
            className={`w-[2.3px] h-[2.3px] rounded-full ${
              on ? 'bg-white' : 'bg-transparent'
            }`}
          />
        ))
      )}
    </div>
  );
}

function AvatarStack({ className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`flex -space-x-2.5 ${className}`}
    >
      <img
        src="/images/portrait-man.jpg"
        alt="EURA member"
        className="w-10 h-10 rounded-full object-cover object-top border-[1.5px] border-white/90 shadow-md"
      />
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-200 to-slate-400 border-[1.5px] border-white/90 shadow-md flex items-center justify-center text-[11px] font-semibold text-slate-800">
        EL
      </div>
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-200 to-indigo-500 border-[1.5px] border-white/90 shadow-md flex items-center justify-center text-[11px] font-semibold text-white">
        MK
      </div>
    </motion.div>
  );
}

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[880px] lg:min-h-[960px] w-full overflow-hidden"
      style={{
        background:
          'linear-gradient(155deg, #0d1646 0%, #162b7c 38%, #2e6ce0 72%, #6ab2ff 100%)',
      }}
    >
      {/* Background Slow-Motion Animated Runner with Pulsing Cyan-White Aura */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute inset-y-0 left-[18%] right-[-4%]">
          <HeroRunnerCanvas />
        </div>

        {/* Slow-Motion Aerodynamic Aura Particles */}
        <div className="absolute inset-0 opacity-75">
          <HeroAuraParticles />
        </div>

        {/* Luminous Cobalt & Sky Atmosphere Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, rgba(14, 24, 72, 0.72) 0%, rgba(25, 58, 152, 0.25) 48%, rgba(64, 134, 248, 0.28) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 45% at 52% 84%, rgba(112, 182, 255, 0.52) 0%, rgba(46, 110, 232, 0.16) 55%, transparent 100%)',
          }}
        />

        {/* Smooth Bottom Fade into White Editorial Section */}
        <div
          className="absolute inset-x-0 bottom-0 h-[210px]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(210,228,255,0.62) 50%, rgba(255,255,255,1) 100%)',
          }}
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-12 pt-28 md:pt-32 pb-44 md:pb-52">
        {/* TOP BAND: Left-rail label + Main Headline & Subcopy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-6 items-start">
          {/* Far-Left Rail (Aligned directly under EURA logo) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2"
          >
            <p className="text-[12.5px] text-white/80 font-normal tracking-[-0.01em] lg:pt-3">
              Life, in sync
            </p>
          </motion.div>

          {/* Main Left-Center Column */}
          <div className="lg:col-span-10 xl:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="text-[64px] sm:text-[88px] lg:text-[104px] xl:text-[118px] font-light text-white leading-[0.93] tracking-[-0.04em]"
            >
              Feel the
              <br />
              science of
              <br />
              aura
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-[14px] sm:text-[14.5px] text-white/80 max-w-[390px] leading-[1.55] font-normal"
            >
              EURA reads your body’s real signals and turns them into one number
              you can actually trust: your biological age.
            </motion.p>
          </div>
        </div>

        {/* BOTTOM BAND: CTA + Social Proof aligned with Age Health Card */}
        <div className="mt-12 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-6 items-end">
          {/* Far-Left Rail Bottom: 3 Avatars aligned opposite Trusted by 12,000+ */}
          <div className="hidden lg:flex lg:col-span-2 items-center pb-14">
            <AvatarStack />
          </div>

          {/* Main Left-Center Bottom: CTA + Trusted by 12,000+ + SEE THEIR STORIES */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.a
                href="#waitlist"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-5 pl-6 pr-2.5 py-2 rounded-full bg-gradient-to-b from-[#131e38] to-[#050811] hover:from-[#1b2a4d] hover:to-[#0a1020] text-white text-[13.5px] font-normal border border-white/20 shadow-[0_14px_38px_rgba(3,10,30,0.45),0_0_26px_rgba(125,185,255,0.24)] transition-colors duration-200 group"
              >
                <span className="tracking-[-0.01em]">Reserve your spot</span>
                <span className="w-9 h-9 rounded-full bg-white/[0.08] border border-white/15 flex items-center justify-center group-hover:bg-white/[0.18] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                  <DotArrowUpRight />
                </span>
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-14 lg:mt-16"
            >
              <div className="flex items-center gap-4 lg:block">
                <AvatarStack className="lg:hidden shrink-0" />
                <p className="text-[20px] sm:text-[22px] font-light text-white/95 leading-[1.28] tracking-[-0.02em] max-w-[355px]">
                  Trusted by{' '}
                  <AnimatedNumber
                    value={12000}
                    suffix="+"
                    formatComma
                    duration={1.6}
                    className="tabular-nums"
                  />{' '}
                  people rethinking how they measure health
                </p>
              </div>
              <a
                href="#science"
                className="inline-block mt-6 text-[10.5px] uppercase tracking-[0.14em] text-white/75 hover:text-white font-normal transition-colors"
              >
                SEE THEIR STORIES
              </a>
            </motion.div>
          </div>

          {/* Right Column: Age Health 24 years Card aligned with Download Apps */}
          <div className="lg:col-span-4 flex items-end justify-start lg:justify-end">
            <StrainCard
              className="w-[275px] sm:w-[300px] h-[275px] sm:h-[300px]"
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
