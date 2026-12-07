'use client';

import { useEffect, useRef } from 'react';
import './Aurora.css';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const resolveColor = (value) => {
  const token = /^var\((--[\w-]+)/.exec(String(value));
  return token ? getComputedStyle(document.documentElement).getPropertyValue(token[1]).trim() || value : value;
};

export default function Aurora({
  colorStops = ['var(--sky)', 'var(--meadow)', 'var(--paper)'], amplitude = 1, speed = 0.35,
  height = 0.48, layers = 2, direction = 'top', mouseInteraction = true,
  opacity = 0.92, lightMode = true, paused = false, dpr, className = '', style,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const settingsRef = useRef(null);
  settingsRef.current = { colorStops, amplitude, speed, height, layers, direction, mouseInteraction, opacity, lightMode, paused, dpr };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!container || !canvas || !ctx) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: 0.5, active: false };
    let raf = 0;
    let start = performance.now();
    let width = 1;
    let heightPx = 1;
    const palette = settingsRef.current.colorStops.map(resolveColor);

    const resize = () => {
      const settings = settingsRef.current;
      width = Math.max(1, container.clientWidth);
      heightPx = Math.max(1, container.clientHeight);
      const ratio = Math.min(settings.dpr || window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(heightPx * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = now => {
      const settings = settingsRef.current;
      const t = reduced.matches || settings.paused ? 0 : (now - start) / 1000 * settings.speed;
      ctx.clearRect(0, 0, width, heightPx);
      const stops = palette;
      const count = clamp(Math.round(settings.layers), 1, 3);
      for (let layer = count - 1; layer >= 0; layer--) {
        const shift = layer * 0.13;
        const base = settings.direction === 'bottom' ? heightPx * (1 - settings.height + shift) : heightPx * (settings.height + shift);
        const influence = settings.mouseInteraction && pointer.active ? (pointer.x - 0.5) * width * 0.035 : 0;
        const grad = ctx.createLinearGradient(0, 0, width, 0);
        stops.forEach((color, i) => grad.addColorStop(i / (stops.length - 1), color));
        ctx.beginPath();
        ctx.moveTo(0, settings.direction === 'bottom' ? heightPx : 0);
        const segments = 36;
        for (let i = 0; i <= segments; i++) {
          const x = width * i / segments;
          const wave = Math.sin(i / 5.3 + t + layer) * 17 * settings.amplitude + Math.sin(i / 2.8 - t * 0.7 + layer) * 8 * settings.amplitude;
          const pull = Math.exp(-Math.pow((i / segments - pointer.x) * 3, 2)) * influence * (pointer.active ? 1 : 0);
          const y = base + wave + pull;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, settings.direction === 'bottom' ? heightPx : 0);
        ctx.closePath();
        ctx.globalAlpha = settings.opacity * (settings.lightMode ? 0.2 : 0.52) / (layer + 1);
        ctx.fillStyle = grad;
        ctx.shadowColor = stops[Math.floor(stops.length / 2)];
        ctx.shadowBlur = settings.lightMode ? 34 : 44;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      if (!settings.paused && !reduced.matches) raf = requestAnimationFrame(draw);
    };

    const onPointer = event => {
      const rect = container.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.active = pointer.x >= 0 && pointer.x <= 1;
    };
    const onLeave = () => { pointer.active = false; };
    const onReduce = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    container.addEventListener('pointermove', onPointer, { passive: true });
    container.addEventListener('pointerleave', onLeave);
    reduced.addEventListener?.('change', onReduce);
    resize();
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      container.removeEventListener('pointermove', onPointer);
      container.removeEventListener('pointerleave', onLeave);
      reduced.removeEventListener?.('change', onReduce);
    };
  }, [colorStops, amplitude, speed, height, layers, direction, mouseInteraction, opacity, lightMode, paused, dpr]);

  return <div ref={containerRef} className={`aurora-container ${className}`.trim()} style={style} aria-hidden="true"><canvas ref={canvasRef} className="aurora-canvas" /></div>;
}
