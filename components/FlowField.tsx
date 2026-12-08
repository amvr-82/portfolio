"use client";
// بوم زنده‌ی هیرو: ۴۶ خط موجی که با حرکت ماوس به سمت آن برجسته می‌شوند.
// اگر کاربر «کاهش حرکت» را فعال کرده باشد فقط یک فریم ثابت رسم می‌شود؛ خارج از دید هم متوقف می‌شود.
import { useEffect, useRef } from "react";

export default function FlowField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, t = 0, frame = 0, visible = true, accent = "34 197 94";
    const m = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const resize = () => {
      const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2);
      w = r.width; h = r.height; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw();
    };
    const draw = () => {
      if (frame++ % 60 === 0) accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim(); // رنگ تم فعلی
      m.x += (m.tx - m.x) * 0.06; m.y += (m.ty - m.y) * 0.06; // حرکت نرم به سمت ماوس
      ctx.clearRect(0, 0, w, h);
      const L = 46;
      for (let i = 0; i < L; i++) {
        const p = i / (L - 1), baseY = h * (0.1 + p * 0.82);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const nx = x / w, d = Math.exp(-((nx - m.x) ** 2 + (p - m.y) ** 2) * 14); // قدرت برجستگی نزدیک ماوس
          const y = baseY + Math.sin(nx * 5 + t + p * 3) * h * 0.05 * (1 - p * 0.4) + Math.sin(nx * 11 - t * 1.3) * h * 0.012 - d * h * 0.09;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgb(${accent} / ${0.1 + p * 0.75})`; ctx.lineWidth = 1; ctx.stroke();
      }
      if (!reduce) { t += 0.012; if (visible) raf = requestAnimationFrame(draw); }
    };
    const onMove = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); m.tx = (e.clientX - r.left) / r.width; m.ty = (e.clientY - r.top) / r.height; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } });
    resize(); io.observe(cv); addEventListener("resize", resize); cv.addEventListener("pointermove", onMove);
    if (!reduce) raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", resize); cv.removeEventListener("pointermove", onMove); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}
