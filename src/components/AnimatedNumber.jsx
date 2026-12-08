import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

export function AnimatedNumber({
  value,
  from = 0,
  duration = 1.4,
  decimals = 0,
  prefix = '',
  suffix = '',
  formatComma = false,
  className = '',
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState(from);
  const prevRef = useRef(from);

  useEffect(() => {
    if (!inView) return;
    const start = prevRef.current;
    const controls = animate(start, value, {
      duration: start === from ? duration : 0.35,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        prevRef.current = latest;
        setDisplay(latest);
      },
    });
    return () => controls.stop();
  }, [inView, value, from, duration]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : formatComma
      ? Math.round(display).toLocaleString()
      : String(Math.round(display));

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
