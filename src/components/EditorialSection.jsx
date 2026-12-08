import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Moon } from 'lucide-react';
import { AnimatedNumber } from './AnimatedNumber';

export function EditorialSection() {
  return (
    <section
      id="about"
      className="relative bg-white text-[#0b0d12] pt-6 md:pt-10 pb-28 md:pb-36 overflow-x-clip"
    >
      {/* Top Row: Left Floating Frosted Portrait Card overlapping hero-to-white transition & top of bodyhealth */}
      <div className="relative z-20 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          whileHover={{ y: -6 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="md:ml-[4%] lg:ml-[3%] -mt-24 sm:-mt-28 md:-mt-32 w-[300px] sm:w-[335px] md:w-[350px]"
        >
          <div
            className="relative rounded-[34px] pt-8 pb-8 px-7 border border-white/85 backdrop-blur-2xl shadow-[0_28px_65px_rgba(15,23,42,0.08)] overflow-hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(226, 234, 248, 0.72) 0%, rgba(244, 247, 253, 0.88) 48%, rgba(247, 249, 254, 0.94) 100%)',
            }}
          >
            {/* Borderless Feathered Portrait with Soft Shoulder Mist */}
            <div className="relative mx-auto w-[235px] sm:w-[255px] h-[185px] sm:h-[198px] flex items-end justify-center overflow-hidden">
              {/* Soft motion/mist blur around shoulders */}
              <img
                src="/images/portrait-card.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-[50%_10%] scale-[1.16] mix-blend-multiply blur-[10px] opacity-65"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 64% 58% at 50% 74%, #000 18%, rgba(0,0,0,0.45) 55%, transparent 86%)',
                  maskImage:
                    'radial-gradient(ellipse 64% 58% at 50% 74%, #000 18%, rgba(0,0,0,0.45) 55%, transparent 86%)',
                }}
              />
              {/* Crisp Portrait */}
              <img
                src="/images/portrait-card.jpg"
                alt="EURA member portrait"
                className="relative z-10 w-full h-full object-cover object-[50%_10%] scale-[1.12] mix-blend-multiply contrast-[1.06] saturate-[1.08]"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 58% 66% at 50% 42%, #000 36%, rgba(0,0,0,0.6) 60%, rgba(0,0,0,0.14) 80%, transparent 95%)',
                  maskImage:
                    'radial-gradient(ellipse 58% 66% at 50% 42%, #000 36%, rgba(0,0,0,0.6) 60%, rgba(0,0,0,0.14) 80%, transparent 95%)',
                }}
              />
              {/* Bottom Mist Fade into Card Copy */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(246,248,253,0) 0%, rgba(246,248,253,0.95) 92%)',
                }}
              />
            </div>

            {/* Centered Editorial Headline + Uppercase LEARN MORE */}
            <div className="relative z-20 -mt-3 text-center">
              <h3 className="text-[22px] sm:text-[24px] font-light text-[#0b0d12] leading-[1.22] tracking-[-0.032em]">
                Freedom to move,
                <br />
                backed by trusted data
              </h3>
              <a
                href="#science"
                className="inline-block mt-6 text-[10.5px] uppercase tracking-[0.08em] font-normal text-[#334155] hover:text-[#1d64dc] transition-colors"
              >
                LEARN MORE
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Giant Cropped Royal Blue Display Typography behind bottom of Portrait Card & top of Phone Card */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 pointer-events-none select-none w-full overflow-hidden flex justify-center items-center -mt-20 sm:-mt-24 md:-mt-28"
      >
        <span className="text-[23vw] md:text-[18.5vw] font-normal tracking-[-0.045em] leading-[0.88] text-[#1460dc] whitespace-nowrap">
          bodyhealth
        </span>
      </motion.div>

      {/* Right Floating Phone App Card (top overlaps bottom of bodyhealth 'lth') & Bottom-Left Editorial Copy */}
      <div className="relative z-20 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-12 -mt-[8vw] sm:-mt-[6vw] md:-mt-[5vw]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
          {/* Bottom-Left Editorial Copy Block */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-6 lg:col-span-5 order-2 md:order-1 pb-6"
          >
            <p className="text-[20px] md:text-[23px] font-light text-[#0f172a] leading-[1.34] tracking-[-0.02em] max-w-[410px]">
              One wearable. One score. A clearer read on how your body is really
              doing today.
            </p>
            <p className="mt-4 text-[10.5px] uppercase tracking-[0.14em] text-[#64748b] font-medium">
              Learn more
            </p>
            <motion.a
              href="#waitlist"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center justify-center mt-5 px-6 py-2.5 rounded-full bg-[#0b132b] hover:bg-[#162347] text-white text-[12px] font-normal transition-colors shadow-md"
            >
              Explore membership
            </motion.a>
          </motion.div>

          {/* Right Floating Phone App Card */}
          <div className="md:col-span-6 lg:col-span-7 flex justify-start md:justify-end order-1 md:order-2 md:mr-[2%]">
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-[34px] pt-9 pb-8 px-7 sm:px-9 border border-white/85 backdrop-blur-2xl shadow-[0_28px_65px_rgba(15,23,42,0.09)] w-full max-w-[355px]"
              style={{
                background:
                  'linear-gradient(155deg, rgba(214, 228, 250, 0.78) 0%, rgba(242, 246, 253, 0.92) 48%, rgba(247, 249, 254, 0.96) 100%)',
              }}
            >
              {/* Crisp iPhone Hardware Mockup */}
              <div className="relative mx-auto w-[212px]">
                {/* Hardware Side Buttons */}
                <span className="absolute -left-[2px] top-[52px] w-[2px] h-4 bg-[#1c2028] rounded-l" />
                <span className="absolute -left-[2px] top-[76px] w-[2px] h-7 bg-[#1c2028] rounded-l" />
                <span className="absolute -left-[2px] top-[110px] w-[2px] h-7 bg-[#1c2028] rounded-l" />
                <span className="absolute -right-[2px] top-[86px] w-[2px] h-10 bg-[#1c2028] rounded-r" />

                <div className="rounded-[34px] bg-[#0a0b0e] p-[6px] shadow-[0_24px_50px_rgba(0,0,0,0.28)] border-[1.5px] border-[#262a34]">
                  {/* Screen Surface */}
                  <div className="rounded-[28px] bg-[#060609] px-2.5 pt-2 pb-2 text-white overflow-hidden">
                    {/* iOS Status Bar + Dynamic Island */}
                    <div className="flex items-center justify-between px-2 mb-2 text-[7px] font-medium text-white/90">
                      <span>9:41</span>
                      <div className="w-14 h-[10px] bg-black rounded-full border border-white/5" />
                      <div className="flex items-center gap-1">
                        <span className="inline-block w-2 h-1.5 border border-white/75 rounded-[1px]" />
                      </div>
                    </div>

                    {/* App Header Row: < Sleep Monitor   < Today > */}
                    <div className="flex items-center justify-between mb-2 px-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center">
                          <ChevronLeft className="w-2.5 h-2.5 text-white/80" />
                        </span>
                        <span className="text-[7.5px] text-white/85 font-normal">
                          Sleep Monitor
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-[6.5px] text-white/75">
                        <ChevronLeft className="w-2 h-2 text-white/50" />
                        <span className="px-1.5 py-[1px] rounded-full bg-white/10 border border-white/10">
                          Today
                        </span>
                        <ChevronRight className="w-2 h-2 text-white/50" />
                      </div>
                    </div>

                    {/* Purple Glow Sleep Score Hero Card */}
                    <div
                      className="rounded-[14px] p-2.5 border border-white/10 mb-2.5"
                      style={{
                        background:
                          'linear-gradient(180deg, #0b0a0f 0%, #1c1026 55%, #551e6e 100%)',
                      }}
                    >
                      <p className="text-[22px] font-light leading-none tracking-tight text-white tabular-nums">
                        <AnimatedNumber value={91} suffix="%" duration={1.45} />
                      </p>
                      <p className="text-[6.5px] text-white/65 mt-1 mb-2.5">
                        Good Sleep score, Dhi!
                      </p>

                      {/* 3-Column Metrics */}
                      <div className="grid grid-cols-3 gap-1 pt-1.5 border-t border-white/10">
                        <div>
                          <p className="text-[7.5px] font-medium text-white">
                            6:30 <span className="text-[5.5px] text-white/60">h</span>
                          </p>
                          <p className="text-[5px] text-white/55 mt-0.5">Hours of Sleep</p>
                        </div>
                        <div>
                          <p className="text-[7.5px] font-medium text-white">
                            7:50 <span className="text-[5.5px] text-white/60">h</span>
                          </p>
                          <p className="text-[5px] text-white/55 mt-0.5">Sleep Needed</p>
                        </div>
                        <div>
                          <p className="text-[7.5px] font-medium text-white tabular-nums">
                            <AnimatedNumber value={75} duration={1.3} />{' '}
                            <span className="text-[5.5px] text-white/60">%</span>
                          </p>
                          <p className="text-[5px] text-white/55 mt-0.5">Consistency</p>
                        </div>
                      </div>
                    </div>

                    {/* Insight Text */}
                    <div className="px-0.5 mb-2">
                      <p className="text-[7px] font-medium text-white/90">
                        Try to get more sleep
                      </p>
                      <p className="text-[5.5px] text-white/45 leading-[1.35] mt-0.5">
                        REM and deep sleep are 41%, which is optimal enough for
                        healthy restorative sleep.
                      </p>
                    </div>

                    {/* Deep Sleep Line Chart */}
                    <div className="relative rounded-xl bg-white/[0.03] border border-white/[0.06] px-2 pt-2 pb-1.5 mb-2">
                      <div className="flex justify-center mb-1">
                        <span className="px-1.5 py-[1px] rounded bg-white/10 text-[5px] text-white/75">
                          Deep Sleep
                        </span>
                      </div>

                      <svg viewBox="0 0 150 42" className="w-full h-9 overflow-visible">
                        <defs>
                          <linearGradient id="sleepStageArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <motion.path
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          d="M0 31 L14 27 L24 29 L36 24 L48 27 L60 22 L72 24 L84 19 L96 20 L108 14 L118 17 L130 13 L142 15 L150 14 L150 42 L0 42 Z"
                          fill="url(#sleepStageArea)"
                        />
                        <motion.path
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                          d="M0 31 L14 27 L24 29 L36 24 L48 27 L60 22 L72 24 L84 19 L96 20 L108 14 L118 17 L130 13 L142 15 L150 14"
                          fill="none"
                          stroke="#93c5fd"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="142" cy="15" r="1.8" fill="#ffffff" />
                      </svg>

                      <div className="flex justify-between text-[4.8px] text-white/35 mt-0.5">
                        <span>1:00 AM</span>
                        <span>3:00 AM</span>
                        <span>5:00 AM</span>
                        <span className="text-white/65">06:40 AM</span>
                      </div>
                    </div>

                    {/* Bottom 2 Mini Cards: Deep Sleep 90% Ring + Awake Bar */}
                    <div className="grid grid-cols-2 gap-1.5 mb-2">
                      {/* Deep Sleep Ring */}
                      <div className="rounded-xl bg-[#111217] border border-white/10 p-1.5 flex flex-col items-center">
                        <div className="w-full flex items-center justify-between text-[5.5px] text-white/75 mb-1">
                          <span>Deep Sleep</span>
                          <Moon className="w-2 h-2 text-purple-300" />
                        </div>
                        <div className="relative w-8 h-8 flex items-center justify-center">
                          <svg viewBox="0 0 36 36" className="w-8 h-8 -rotate-90">
                            <circle
                              cx="18"
                              cy="18"
                              r="14"
                              fill="none"
                              stroke="rgba(255,255,255,0.08)"
                              strokeWidth="3"
                            />
                            <motion.circle
                              cx="18"
                              cy="18"
                              r="14"
                              fill="none"
                              stroke="#a855f7"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeDasharray="88"
                              initial={{ strokeDashoffset: 88 }}
                              whileInView={{ strokeDashoffset: 10 }}
                              viewport={{ once: true, amount: 0.4 }}
                              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                            />
                          </svg>
                          <span className="absolute text-[6px] font-medium text-white tabular-nums">
                            <AnimatedNumber value={90} suffix="%" duration={1.4} />
                          </span>
                        </div>
                      </div>

                      {/* Awake Bar */}
                      <div className="rounded-xl bg-[#111217] border border-white/10 p-1.5 flex flex-col justify-between">
                        <p className="text-[5.5px] text-white/75">Awake</p>
                        <div className="my-auto">
                          <p className="text-[5px] text-white/40 mb-1">2%</p>
                          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden p-[1px]">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: '24%' }}
                              viewport={{ once: true, amount: 0.4 }}
                              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-sky-400"
                            />
                          </div>
                        </div>
                        <div className="h-1" />
                      </div>
                    </div>

                    {/* iOS Home Bar */}
                    <div className="w-16 h-[2.5px] rounded-full bg-white/80 mx-auto" />
                  </div>
                </div>
              </div>

              {/* Card Caption */}
              <div className="mt-6 text-center px-1">
                <p className="text-[21px] sm:text-[23px] font-light text-[#0b0d12] leading-[1.24] tracking-[-0.03em]">
                  A live pulse on your
                  <br />
                  recovery on your wrist
                </p>
                <a
                  href="#product"
                  className="inline-block mt-5 text-[10.5px] uppercase tracking-[0.08em] font-normal text-[#334155] hover:text-[#1d64dc] transition-colors"
                >
                  LEARN MORE
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
