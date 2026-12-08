import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CuraLogo } from './CuraLogo';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Buy Products', href: '#product' },
  { label: 'Feature', href: '#science' },
  { label: 'Article', href: '#about' },
];

export function Navbar() {
  const [activeTab, setActiveTab] = useState('Home');

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-0 left-0 right-0 z-30 px-6 md:px-10 lg:px-12 pt-6"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-12 items-center">
        {/* Left Brand: Dotted E + URA (col-span-2 matches hero left rail) */}
        <div className="md:col-span-3 lg:col-span-2 flex items-center">
          <a href="#hero" className="inline-flex items-center gap-1.5 text-white group">
            <CuraLogo className="w-6 h-6 text-white transition-transform duration-300 group-hover:scale-105" />
            <span className="text-[18px] font-light tracking-[0.22em]">URA</span>
          </a>
        </div>

        {/* Center Glass Pill Nav */}
        <div className="hidden md:flex md:col-span-6 lg:col-span-8 justify-center">
          <nav className="flex items-center gap-1.5 p-1.5 rounded-full glass-pill-nav">
            {navLinks.map((item) => {
              const isActive = activeTab === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setActiveTab(item.label)}
                  className={`relative px-4 py-1.5 rounded-full text-[12.5px] font-normal transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-white/20 shadow-sm -z-10"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right CTA: Download Apps */}
        <div className="flex justify-end md:col-span-3 lg:col-span-2">
          <motion.a
            href="#waitlist"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="px-5 py-2.5 rounded-full bg-white/[0.12] hover:bg-white/[0.22] text-white text-[12.5px] font-normal border border-white/25 backdrop-blur-md transition-colors duration-200 shadow-[0_8px_24px_rgba(0,0,0,0.18)] whitespace-nowrap"
          >
            Download Apps
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
}
