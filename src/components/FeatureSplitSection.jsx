import React from 'react';
import { Droplets, HeartPulse, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { AnimatedNumber } from './AnimatedNumber';

const features = [
  {
    icon: HeartPulse,
    label: 'Real-time heart rate tracking',
  },
  {
    icon: Moon,
    label: 'Sleep & recovery insights',
  },
  {
    icon: Droplets,
    label: 'Waterproof & ultra-light',
  },
];

// High-frequency biometric Heart Report waveform path matching the exact jagged peaks & valleys
const heartReportLine =
  'M 0 46 L 4 44 L 7 47 L 11 41 L 14 43 L 18 35 L 21 37 L 25 31 L 28 34 L 31 39 L 35 32 L 38 35 L 42 26 L 46 21 L 49 25 L 53 29 L 56 35 L 60 32 L 63 36 L 67 33 L 71 29 L 74 34 L 78 36 L 82 32 L 85 35 L 89 31 L 93 36 L 97 34 L 101 38 L 105 35 L 109 39 L 113 37 L 117 40 L 122 36 L 126 32 L 130 34 L 134 29 L 138 25 L 142 20 L 146 24 L 150 18 L 153 23 L 157 20 L 161 25 L 165 18 L 169 21 L 173 25 L 177 21 L 181 26 L 185 28 L 189 24 L 193 26 L 197 22 L 201 25 L 205 19 L 209 12 L 212 19 L 216 14 L 220 20 L 224 18 L 228 9 L 232 23 L 236 28 L 240 24 L 244 26 L 248 22 L 252 17 L 256 16 L 260 22 L 264 19 L 268 23 L 272 25 L 276 22 L 280 26';

const heartReportArea = `${heartReportLine} L 280 58 L 0 58 Z`;

export function FeatureSplitSection() {
  return (
    <section
      id="science"
      className="relative bg-[#08080a] text-white py-20 md:py-28 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[10px] uppercase tracking-[0.22em] text-white/40 font-semibold mb-12">
              MADE TO MOVE
            </p>

            <div className="border-l-2 border-blue-500/80 pl-4 mb-5">
              <p className="text-[12px] font-medium text-blue-400 tracking-wide">
                Move, recover, repeat
              </p>
            </div>

            <h2 className="text-[24px] sm:text-[28px] md:text-[31px] font-light leading-[1.28] tracking-[-0.025em] text-white/95 mb-10 max-w-[400px]">
              Your heart rate tracked effortlessly. EURA keeps up with every run,
              every recovery, your best.
            </h2>

            <div className="space-y-4">
              {features.map(({ icon: Icon, label }, idx) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  whileHover={{ x: 6 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-center gap-3 pl-3 border-l border-white/15 py-1 text-white/65 hover:text-white hover:border-blue-400 transition-colors cursor-default"
                >
                  <Icon className="w-4 h-4 text-blue-400/90 shrink-0" />
                  <span className="text-[13px] font-normal">{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Outdoor Runner Photo + Overlapping Heart Report Card */}
          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-[28px] overflow-hidden border border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.6)]"
            >
              <img
                src="/images/outdoor-runner.jpg"
                alt="Outdoor runner training in sunlight"
                className="w-full h-[380px] sm:h-[440px] md:h-[480px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080a]/75 via-transparent to-transparent" />
            </motion.div>

            {/* Overlapping Heart Report Card (Exact Match) */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -4, scale: 1.015 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative sm:absolute sm:bottom-5 sm:left-5 mt-4 sm:mt-0 w-full sm:w-[375px] rounded-[24px] px-6 py-5 border border-white/10 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.75)] select-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(22, 23, 28, 0.80) 0%, rgba(8, 9, 12, 0.94) 55%, rgba(2, 2, 4, 0.98) 100%)',
              }}
            >
              {/* Header: Silver Heart-Pulse Icon + Heart Report */}
              <div className="flex items-center gap-2.5 mb-3">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="w-[15px] h-[15px] shrink-0"
                >
                  <defs>
                    <linearGradient id="heartBadgeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="100%" stopColor="#94a3b8" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M10 17.2C10 17.2 2.5 12.6 2.5 6.9C2.5 4.4 4.4 2.6 6.7 2.6C8.1 2.6 9.3 3.3 10 4.3C10.7 3.3 11.9 2.6 13.3 2.6C15.6 2.6 17.5 4.4 17.5 6.9C17.5 12.6 10 17.2 10 17.2Z"
                    fill="url(#heartBadgeGrad)"
                  />
                  <path
                    d="M10.4 5.5L8.6 9.2H10.8L9.6 13L11.6 8.8H9.5L10.4 5.5Z"
                    fill="#111217"
                  />
                </svg>
                <span className="text-[13.5px] font-normal text-white/95 tracking-[-0.01em]">
                  Heart Report
                </span>
              </div>

              {/* High-Frequency Biometric Waveform SVG */}
              <div className="my-2">
                <svg
                  viewBox="0 0 280 58"
                  className="w-full h-[58px] overflow-visible"
                >
                  <defs>
                    <linearGradient id="hrReportArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4f63b8" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="hrReportStroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#93a5df" stopOpacity="0.45" />
                      <stop offset="35%" stopColor="#e2e8ff" stopOpacity="0.95" />
                      <stop offset="75%" stopColor="#ffffff" stopOpacity="1" />
                      <stop offset="100%" stopColor="#93a5df" stopOpacity="0.55" />
                    </linearGradient>
                  </defs>

                  <motion.path
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.9, delay: 0.2 }}
                    d={heartReportArea}
                    fill="url(#hrReportArea)"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    d={heartReportLine}
                    fill="none"
                    stroke="url(#hrReportStroke)"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* 3 Animated Bottom Metrics (No Divider Line) */}
              <div className="grid grid-cols-3 gap-3 mt-2">
                <div>
                  <p className="text-[21px] font-light text-white leading-none tracking-[-0.02em] tabular-nums">
                    <AnimatedNumber value={47} duration={1.3} />
                    <span className="text-[10.5px] font-normal text-white/75 ml-1">
                      bpm
                    </span>
                  </p>
                  <p className="text-[9.5px] text-white/45 mt-1.5">
                    Resting heart rate
                  </p>
                </div>
                <div>
                  <p className="text-[21px] font-light text-white leading-none tracking-[-0.02em] tabular-nums">
                    <AnimatedNumber value={62} duration={1.4} />
                    <span className="text-[10.5px] font-normal text-white/75 ml-1">
                      ms
                    </span>
                  </p>
                  <p className="text-[9.5px] text-white/45 mt-1.5">
                    Heart Rate Variability
                  </p>
                </div>
                <div>
                  <p className="text-[21px] font-light text-white leading-none tracking-[-0.02em] tabular-nums">
                    <AnimatedNumber value={95} duration={1.5} />
                    <span className="text-[10.5px] font-normal text-white/75 ml-1">
                      %
                    </span>
                  </p>
                  <p className="text-[9.5px] text-white/45 mt-1.5">
                    Oxygen saturation
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
