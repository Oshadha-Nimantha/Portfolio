import React, { useRef } from 'react';

// Wraps content in a mouse-tracking 3D tilt with a cursor-following glare.
// Falls back to a static element on touch devices / reduced motion.
export default function TiltCard({
  children,
  className = '',
  style = {},
  maxTilt = 7,
  scale = 1.02,
  glare = true,
  onMouseMove,
  onMouseLeave,
  ...rest
}) {
  const ref = useRef(null);
  const glareRef = useRef(null);
  const frame = useRef(null);

  const canTilt = () =>
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleMove = (e) => {
    if (onMouseMove) onMouseMove(e);
    const el = ref.current;
    if (!el || !canTilt()) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const rx = (0.5 - py) * maxTilt * 2;
      const ry = (px - 0.5) * maxTilt * 2;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`;
      if (glare && glareRef.current) {
        glareRef.current.style.opacity = '1';
        glareRef.current.style.background = `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, hsla(var(--hue), 100%, 85%, 0.12), transparent 60%)`;
      }
    });
  };

  const handleLeave = (e) => {
    if (onMouseLeave) onMouseLeave(e);
    const el = ref.current;
    if (!el) return;
    if (frame.current) cancelAnimationFrame(frame.current);
    el.style.transform = '';
    if (glareRef.current) glareRef.current.style.opacity = '0';
  };

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...rest}
    >
      {children}
      {glare && <span ref={glareRef} className="tilt-glare" aria-hidden="true"></span>}
    </div>
  );
}
