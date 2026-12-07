'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import './RotatingText.css';

const variants = {
  slide: { initial: { y: '110%', opacity: 0 }, animate: { y: 0, opacity: 1 }, exit: { y: '-110%', opacity: 0 } },
  fade: { initial: { opacity: 0, filter: 'blur(8px)' }, animate: { opacity: 1, filter: 'blur(0px)' }, exit: { opacity: 0, filter: 'blur(8px)' } },
  scale: { initial: { opacity: 0, scale: 0.86 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 1.08 } },
};

export default function RotatingText({ texts = [], effect = 'slide', direction = 'up', highlight = false, highlightColor = 'var(--ink)', rotationInterval = 2600, pauseOnHover = true, className = '', splitLevelClassName = '', style = {} }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const phrases = texts.length ? texts : ['useful software'];
  const active = index % phrases.length;
  const preset = variants[effect] || variants.slide;
  const enter = direction === 'down' ? { ...preset.initial, y: '-110%' } : preset.initial;

  useEffect(() => {
    if (reduceMotion || paused || phrases.length < 2) return undefined;
    const timer = window.setInterval(() => setIndex(value => (value + 1) % phrases.length), rotationInterval);
    return () => window.clearInterval(timer);
  }, [phrases.length, rotationInterval, paused, reduceMotion]);

  return (
    <span
      className={`text-rotate${highlight ? ' text-rotate-highlight' : ''} ${className}`.trim()}
      style={{ ...style, ...(highlight ? { backgroundColor: highlightColor } : {}) }}
      onPointerEnter={() => pauseOnHover && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className="text-rotate-sr-only">{phrases[active]}</span>
      <span className={`text-rotate-window ${splitLevelClassName}`.trim()} aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={active} className="text-rotate-word" initial={reduceMotion ? false : enter} animate={preset.animate} exit={preset.exit} transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}>
            {phrases[active]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
