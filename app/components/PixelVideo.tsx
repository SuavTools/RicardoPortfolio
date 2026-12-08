'use client';

import { useEffect, useRef } from 'react';

// Looping video drawn to a canvas. On hover, a pixel lens follows the cursor:
// the frame under it breaks into blocks, with a stepped edge snapped to the grid.
export default function PixelVideo({ src, label }: { src: string; label: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!wrap || !canvas || !video) return;
    const ctx = canvas.getContext('2d');
    const small = document.createElement('canvas');
    const sctx = small.getContext('2d');
    if (!ctx || !sctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let hover = 0; // eased 0..1
    let target = 0;
    let tx = 0;
    let ty = 0;
    let mx = 0;
    let my = 0;
    let fresh = true;

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const onMove = (e: PointerEvent) => {
      if (reduceMotion || e.pointerType === 'touch') return;
      const r = canvas.getBoundingClientRect();
      const k = canvas.width / r.width;
      tx = (e.clientX - r.left) * k;
      ty = (e.clientY - r.top) * k;
      if (fresh) {
        mx = tx;
        my = ty;
        fresh = false;
      }
      target = 1;
    };
    const onLeave = () => {
      target = 0;
      fresh = true;
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (video.readyState < 2 || !video.videoWidth) return;
      const W = canvas.width;
      const H = canvas.height;
      const vw = video.videoWidth;
      const vh = video.videoHeight;
      const s = Math.max(W / vw, H / vh);
      const dw = vw * s;
      const dh = vh * s;

      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(video, (W - dw) / 2, (H - dh) / 2, dw, dh);

      hover += (target - hover) * 0.08;
      mx += (tx - mx) * 0.18;
      my += (ty - my) * 0.18;
      if (hover < 0.01) return;

      // Block size grows as the hover settles in
      const block = Math.max(2, Math.round((W / 592) * (6 + 22 * hover)));
      const cols = Math.ceil(W / block);
      const rows = Math.ceil(H / block);
      small.width = cols;
      small.height = rows;
      sctx.imageSmoothingEnabled = true;
      sctx.drawImage(canvas, 0, 0, W, H, 0, 0, W / block, H / block);

      // Lens = every grid cell whose centre sits inside the radius
      const radius = W * 0.3 * hover;
      const r2 = radius * radius;
      ctx.save();
      ctx.beginPath();
      const c0 = Math.max(0, Math.floor((mx - radius) / block));
      const c1 = Math.min(cols - 1, Math.ceil((mx + radius) / block));
      const r0 = Math.max(0, Math.floor((my - radius) / block));
      const r1 = Math.min(rows - 1, Math.ceil((my + radius) / block));
      for (let row = r0; row <= r1; row++) {
        for (let col = c0; col <= c1; col++) {
          const cx = col * block + block / 2 - mx;
          const cy = row * block + block / 2 - my;
          if (cx * cx + cy * cy <= r2) ctx.rect(col * block, row * block, block, block);
        }
      }
      ctx.clip();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(small, 0, 0, cols, rows, 0, 0, cols * block, rows * block);
      ctx.restore();
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, [src]);

  return (
    <div ref={wrapRef} className="relative w-full h-full">
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover opacity-0 pointer-events-none"
      />
      <canvas ref={canvasRef} role="img" aria-label={label} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
