import React, { useEffect, useRef } from 'react';

// Fullscreen canvas rendering a slowly drifting 3D-projected particle field
// with connection lines and subtle mouse parallax.
export default function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;
    let running = true;

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const DEPTH = 600;
    const FOV = 500;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 45 : 90;
      particles = Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * width * 1.4,
        y: (Math.random() - 0.5) * height * 1.4,
        z: Math.random() * DEPTH,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        vz: 0.25 + Math.random() * 0.45,
        r: 0.8 + Math.random() * 1.6,
      }));
    };

    const project = (p) => {
      const scale = FOV / (FOV + p.z);
      return {
        x: width / 2 + (p.x + (mouse.x - 0.5) * -60 * (1 - p.z / DEPTH)) * scale,
        y: height / 2 + (p.y + (mouse.y - 0.5) * -60 * (1 - p.z / DEPTH)) * scale,
        scale,
      };
    };

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      // ease mouse for smooth parallax
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      const projected = [];
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.z -= p.vz;
        if (p.z < 1) {
          p.z = DEPTH;
          p.x = (Math.random() - 0.5) * width * 1.4;
          p.y = (Math.random() - 0.5) * height * 1.4;
        }
        projected.push({ p, s: project(p) });
      }

      // connection lines between near particles
      const light = document.body.classList.contains('light-theme');
      const lineLightness = light ? 35 : 60;
      const dotLightness = light ? 40 : 65;
      const linkDist = width < 768 ? 90 : 130;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i].s;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j].s;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.14 * Math.min(a.scale, b.scale);
            ctx.strokeStyle = `hsla(110, 75%, ${lineLightness}%, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // particles
      for (const { p, s } of projected) {
        const alpha = 0.15 + s.scale * 0.45;
        ctx.fillStyle = `hsla(110, 70%, ${dotLightness}%, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, p.r * s.scale, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    const onMouseMove = (e) => {
      mouse.tx = e.clientX / width;
      mouse.ty = e.clientY / height;
    };

    const onVisibility = () => {
      running = !document.hidden;
      if (running) draw();
      else if (rafId) cancelAnimationFrame(rafId);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />;
}
