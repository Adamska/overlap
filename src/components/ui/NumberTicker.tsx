'use client';

import gsap from 'gsap';
import { useEffect, useRef } from 'react';

interface NumberTickerProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

/** Rolls between values by writing text directly to the DOM, outside the React render cycle. */
export function NumberTicker({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}: NumberTickerProps) {
  const element = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);

  useEffect(() => {
    const state = { current: shown.current };
    const tween = gsap.to(state, {
      current: value,
      duration: 1.2,
      ease: 'power3.out',
      onUpdate: () => {
        shown.current = state.current;
        if (element.current) {
          element.current.textContent = `${prefix}${state.current.toFixed(decimals)}${suffix}`;
        }
      },
    });
    return () => {
      tween.kill();
    };
  }, [value, decimals, prefix, suffix]);

  return (
    <span ref={element} className={`tabular ${className}`}>
      {`${prefix}${value.toFixed(decimals)}${suffix}`}
    </span>
  );
}
