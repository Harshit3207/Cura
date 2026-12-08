import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { CuraLogo } from './CuraLogo';

// Exact sparse square-dot equalizer pattern along the bottom of the footer
// Each column specifies which vertical row slots (0 = bottom) contain a square
const pixelGridCols = [
  [0, 1, 2, 3, 4, 5],
  [],
  [2],
  [0, 2],
  [],
  [1, 3],
  [0],
  [2],
  [2],
  [2],
  [0, 1, 3],
  [0],
  [2],
  [2],
  [2],
  [],
  [0, 1, 2, 3, 4, 5],
  [2],
  [1, 3],
  [],
  [2],
  [0],
  [1, 3],
  [2],
  [0, 1, 2, 3, 4, 5],
  [],
  [2],
  [2],
  [0, 2],
  [],
  [1, 3],
  [0, 2],
  [2],
  [],
  [1, 2, 3, 4],
  [2],
];

const grainBg = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`;

export function FooterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <footer id="waitlist" className="bg-[#08080a] pb-6">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        <div
          className="relative rounded-[28px] overflow-hidden text-white pt-20 md:pt-24 pb-4"
          style={{
            background:
              'radial-gradient(ellipse 90% 65% at 88% 12%, rgba(162, 182, 245, 0.85) 0%, rgba(75, 114, 224, 0.72) 40%, rgba(17, 56, 174, 0.92) 72%, #051654 100%), linear-gradient(155deg, #2751cf 0%, #143bb5 48%, #041248 100%)',
          }}
        >
          {/* Subtle Photographic Grain Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.09] mix-blend-overlay"
            style={{ backgroundImage: grainBg }}
          />

          {/* Soft Periwinkle Top-Right Light Wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[420px] rounded-full opacity-55 blur-[90px]"
            style={{
              background:
                'radial-gradient(circle, rgba(212, 220, 255, 0.85) 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10 px-6 sm:px-10 md:px-14">
            {/* Centered Waitlist CTA */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[560px] mx-auto text-center pb-20 md:pb-24"
            >
              <p className="text-[10px] uppercase tracking-[0.16em] text-white/75 font-normal mb-5">
                GET EARLY ACCESS
              </p>
              <h2 className="text-[28px] sm:text-[34px] md:text-[38px] font-light leading-[1.18] tracking-[-0.03em] text-white mb-9">
                Your Eura is already telling a story.
                <br />
                Come read it.
              </h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-[13px] font-normal text-white"
                >
                  <Check className="w-4 h-4 text-sky-300" />
                  <span>You’re on the EURA list. We’ll reach out soon.</span>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row items-center justify-center gap-2.5 max-w-[430px] mx-auto"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full sm:flex-1 h-11 px-5 rounded-full bg-white/[0.10] hover:bg-white/[0.15] focus:bg-white/[0.18] border border-white/15 text-[12.5px] text-white placeholder:text-white/65 outline-none backdrop-blur-md transition-colors"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    className="w-full sm:w-auto h-11 px-6 rounded-full bg-gradient-to-b from-[#131d36] to-[#050811] hover:from-[#1a284a] hover:to-[#090f1f] text-white text-[12px] font-normal border border-white/15 shadow-[0_10px_28px_rgba(3,8,24,0.45)] transition-colors cursor-pointer shrink-0"
                  >
                    Reserve your spot
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* Full-Width Divider & Footer Links */}
            <div className="grid grid-cols-2 md:grid-cols-12 gap-10 pt-10 border-t border-white/15 pb-16">
              {/* Brand Column */}
              <div className="col-span-2 md:col-span-6">
                <div className="flex items-center gap-1.5 mb-4">
                  <CuraLogo className="w-5 h-5 text-white" />
                  <span className="text-[16px] font-light tracking-[0.22em]">
                    URA
                  </span>
                </div>
                <p className="text-[12px] text-white/75 max-w-[260px] leading-[1.55] font-light">
                  Wearable tech for a life in sync.
                  <br />
                  A clearer read on how your body is
                  <br />
                  really doing today!
                </p>
              </div>

              {/* Product */}
              <div className="col-span-1 md:col-span-2">
                <p className="text-[10px] uppercase tracking-[0.14em] text-white/55 font-normal mb-3.5">
                  PRODUCT
                </p>
                <ul className="space-y-2 text-[11.5px] text-white/85 font-light">
                  <li><a href="#hero" className="hover:text-white transition-colors">Age Health</a></li>
                  <li><a href="#about" className="hover:text-white transition-colors">Sleep Monitor</a></li>
                  <li><a href="#product" className="hover:text-white transition-colors">Stress Monitor</a></li>
                  <li><a href="#science" className="hover:text-white transition-colors">Compare Plans</a></li>
                  <li><a href="#waitlist" className="hover:text-white transition-colors">Download Apps</a></li>
                  <li><a href="#waitlist" className="hover:text-white transition-colors">FAQ</a></li>
                </ul>
              </div>

              {/* Company */}
              <div className="col-span-1 md:col-span-2">
                <p className="text-[10px] uppercase tracking-[0.14em] text-white/55 font-normal mb-3.5">
                  COMPANY
                </p>
                <ul className="space-y-2 text-[11.5px] text-white/85 font-light">
                  <li><a href="#about" className="hover:text-white transition-colors">About EURA</a></li>
                  <li><a href="#waitlist" className="hover:text-white transition-colors">Careers</a></li>
                  <li><a href="#waitlist" className="hover:text-white transition-colors">Newsletter</a></li>
                  <li><a href="#waitlist" className="hover:text-white transition-colors">Contact Us</a></li>
                </ul>
              </div>

              {/* Resources */}
              <div className="col-span-2 md:col-span-2">
                <p className="text-[10px] uppercase tracking-[0.14em] text-white/55 font-normal mb-3.5">
                  RESOURCES
                </p>
                <ul className="space-y-2 text-[11.5px] text-white/85 font-light">
                  <li><a href="#waitlist" className="hover:text-white transition-colors">Support Center</a></li>
                  <li><a href="#waitlist" className="hover:text-white transition-colors">Privacy Policy</a></li>
                  <li><a href="#waitlist" className="hover:text-white transition-colors">Terms of Service</a></li>
                  <li><a href="#waitlist" className="hover:text-white transition-colors">Blog and Community</a></li>
                  <li><a href="#waitlist" className="hover:text-white transition-colors">Warranty</a></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Pixelated Blue Square-Dot Wave */}
          <div
            aria-hidden="true"
            className="relative z-10 w-full px-3 pt-2 flex items-end justify-between gap-2 overflow-hidden"
          >
            {pixelGridCols.map((rows, colIdx) => (
              <motion.div
                key={colIdx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: (colIdx % 12) * 0.035,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col-reverse gap-2 h-[88px] sm:h-[104px] justify-start"
              >
                {Array.from({ length: 6 }, (_, rowIdx) => {
                  const active = rows.includes(rowIdx);
                  return (
                    <span
                      key={rowIdx}
                      className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[1.5px] ${
                        active ? 'bg-[#3b82f6]' : 'bg-transparent'
                      }`}
                      style={
                        active
                          ? { opacity: 0.45 + (rowIdx / 5) * 0.45 }
                          : undefined
                      }
                    />
                  );
                })}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
