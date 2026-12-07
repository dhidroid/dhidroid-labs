'use client';

import { useEffect, useId, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import './TextLoop.css';

const W = 1200;
const H = 260;

function makePath(shape, amplitude) {
  if (shape === 'arch') return `M -40 200 Q 600 ${200 - amplitude} 1240 200`;
  if (shape === 'circle') return 'M 430 130 a 170 100 0 1 1 340 0 a 170 100 0 1 1 -340 0';
  if (shape === 'infinity') return 'M 600 130 C 500 10 380 10 380 130 C 380 250 500 250 600 130 C 700 10 820 10 820 130 C 820 250 700 250 600 130';
  if (shape === 'line') return 'M -40 130 L 1240 130';
  return `M -40 130 Q 120 ${130 - amplitude} 280 130 T 600 130 T 920 130 T 1240 130`;
}

export default function TextLoop({
  text = 'React ✦ Bits', shape = 'wave', speed = 90, direction = 'forward', separator = '✦',
  curviness = 40, tilt = 0, fontSize = 18, fontWeight = 700, letterSpacing = 2,
  uppercase = true, color = 'currentColor', ribbon = false, ribbonColor = 'var(--accent)',
  ribbonWidth = 40, pauseOnHover = true, className = '', style = {}
}) {
  const rootRef = useRef(null);
  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const pathId = `text-loop-${rawId}`;
  const d = useMemo(() => makePath(shape, Math.max(8, curviness)), [shape, curviness]);
  const unit = `${uppercase ? text.toUpperCase() : text}${separator ? ` ${separator} ` : '   '}`;
  const loopText = unit.repeat(24);

  useEffect(() => {
    const pathEl = document.getElementById(pathId);
    const root = rootRef.current;
    const head = firstRef.current;
    const tail = secondRef.current;
    if (!pathEl || !root || !head || !tail) return;

    let length = 0;
    try { length = pathEl.getTotalLength(); } catch { return; }
    if (!length) return;
    const travel = { value: 0 };
    const update = () => {
      const offset = ((travel.value % length) + length) % length;
      head.setAttribute('startOffset', `${offset}`);
      tail.setAttribute('startOffset', `${offset - length}`);
    };
    const tween = gsap.to(travel, { value: direction === 'reverse' ? -length : length, duration: length / Math.max(1, speed), ease: 'none', repeat: -1, onUpdate: update });
    const pause = () => tween.pause();
    const resume = () => tween.resume();
    if (pauseOnHover) {
      root.addEventListener('pointerenter', pause);
      root.addEventListener('pointerleave', resume);
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) tween.pause();
    const onReduce = event => event.matches ? tween.pause() : tween.resume();
    reduce.addEventListener?.('change', onReduce);
    return () => {
      tween.kill();
      root.removeEventListener('pointerenter', pause);
      root.removeEventListener('pointerleave', resume);
      reduce.removeEventListener?.('change', onReduce);
    };
  }, [pathId, d, direction, speed, pauseOnHover]);

  return (
    <div ref={rootRef} className={`text-loop ${className}`.trim()} style={style} aria-label={text}>
      <svg className="text-loop-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs><path id={pathId} d={d} /></defs>
        <g transform={`rotate(${tilt} ${W / 2} ${H / 2})`}>
          {ribbon && <use href={`#${pathId}`} fill="none" stroke={ribbonColor} strokeWidth={ribbonWidth} strokeLinecap="round" />}
          <text className="text-loop-text" fill={color} fontSize={fontSize} fontWeight={fontWeight} letterSpacing={letterSpacing}>
            <textPath ref={firstRef} href={`#${pathId}`} startOffset="0">{loopText}</textPath>
          </text>
          <text className="text-loop-text" fill={color} fontSize={fontSize} fontWeight={fontWeight} letterSpacing={letterSpacing}>
            <textPath ref={secondRef} href={`#${pathId}`} startOffset="-1">{loopText}</textPath>
          </text>
        </g>
      </svg>
    </div>
  );
}
