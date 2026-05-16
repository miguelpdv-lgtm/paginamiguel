import { useEffect, useRef } from "react";

export type Weather = "clear" | "wind" | "rain" | "storm" | "snow" | "tides" | "aurora" | "sunset";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  alpha: number;
};

export function WeatherCanvas({ weather }: { weather: Weather }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    let particles: Particle[] = [];
    let lightningTimer = 0;

    const spawn = () => {
      if (weather === "rain" || weather === "storm") {
        const count = weather === "storm" ? 8 : 4;
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * w,
            y: -10,
            vx: weather === "storm" ? -6 : -2,
            vy: weather === "storm" ? 22 : 14,
            size: 1 + Math.random() * 1.5,
            life: 200,
            alpha: 0.5 + Math.random() * 0.5,
          });
        }
      } else if (weather === "snow") {
        for (let i = 0; i < 2; i++) {
          particles.push({
            x: Math.random() * w,
            y: -10,
            vx: Math.sin(Date.now() / 1000) * 0.5,
            vy: 1 + Math.random() * 2,
            size: 1 + Math.random() * 3,
            life: 400,
            alpha: 0.7,
          });
        }
      } else if (weather === "wind") {
        for (let i = 0; i < 2; i++) {
          particles.push({
            x: -10,
            y: Math.random() * h,
            vx: 6 + Math.random() * 6,
            vy: Math.sin(Date.now() / 500) * 0.5,
            size: 0.5 + Math.random() * 1.2,
            life: 300,
            alpha: 0.3 + Math.random() * 0.3,
          });
        }
      } else if (weather === "tides") {
        // ambient bubbles
        if (Math.random() < 0.3) {
          particles.push({
            x: Math.random() * w,
            y: h + 10,
            vx: 0,
            vy: -1 - Math.random(),
            size: 2 + Math.random() * 4,
            life: 500,
            alpha: 0.3,
          });
        }
      }
    };

    const drawAurora = (t: number) => {
      ctx.save();
      for (let i = 0; i < 4; i++) {
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        const hue1 = (140 + i * 30 + Math.sin(t / 2000 + i) * 20) % 360;
        const hue2 = (220 + i * 20) % 360;
        grad.addColorStop(0, `hsla(${hue1},80%,55%,0)`);
        grad.addColorStop(0.4, `hsla(${hue1},80%,55%,${0.18 - i * 0.03})`);
        grad.addColorStop(1, `hsla(${hue2},80%,40%,0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 8) {
          const y =
            h * 0.2 +
            Math.sin(x * 0.004 + t / 1500 + i) * 60 +
            Math.sin(x * 0.012 + t / 800 + i * 2) * 30 +
            i * 40;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, 0);
        ctx.lineTo(0, 0);
        ctx.closePath();
        ctx.fill();
      }
      // stars
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      for (let i = 0; i < 30; i++) {
        const sx = (i * 137.5) % w;
        const sy = (i * 47) % (h * 0.6);
        const tw = 0.5 + Math.sin(t / 400 + i) * 0.5;
        ctx.globalAlpha = 0.3 + tw * 0.5;
        ctx.fillRect(sx, sy, 1.5, 1.5);
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    };

    const drawSunset = (t: number) => {
      ctx.save();
      // sun
      const sunY = h * 0.55 + Math.sin(t / 4000) * 10;
      const sunGrad = ctx.createRadialGradient(w / 2, sunY, 20, w / 2, sunY, 220);
      sunGrad.addColorStop(0, "rgba(255,220,150,0.9)");
      sunGrad.addColorStop(0.4, "rgba(255,140,80,0.4)");
      sunGrad.addColorStop(1, "rgba(255,80,120,0)");
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, w, h);
      ctx.beginPath();
      ctx.arc(w / 2, sunY, 70, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,200,120,0.95)";
      ctx.fill();
      // shimmer particles
      for (let i = 0; i < 15; i++) {
        const px = (i * 91 + t * 0.05) % w;
        const py = sunY + 80 + Math.sin(t / 300 + i) * 15;
        ctx.globalAlpha = 0.4 + Math.sin(t / 200 + i) * 0.3;
        ctx.fillStyle = "rgba(255,200,120,0.8)";
        ctx.beginPath();
        ctx.arc(px, py, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    };

    const drawTides = (t: number) => {
      // animated wave at bottom
      ctx.save();
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        ctx.moveTo(0, h);
        const amp = 18 + layer * 8;
        const freq = 0.008 - layer * 0.001;
        const speed = t / (800 + layer * 400);
        const baseY = h - 80 - layer * 30;
        for (let x = 0; x <= w; x += 6) {
          const y = baseY + Math.sin(x * freq + speed) * amp;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, baseY, 0, h);
        grad.addColorStop(0, `rgba(56,189,248,${0.15 + layer * 0.1})`);
        grad.addColorStop(1, `rgba(14,165,233,${0.4 + layer * 0.15})`);
        ctx.fillStyle = grad;
        ctx.fill();
      }
      ctx.restore();
    };

    const tick = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      spawn();

      if (weather === "tides") drawTides(t);
      if (weather === "aurora") drawAurora(t);
      if (weather === "sunset") drawSunset(t);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;

        if (weather === "rain") {
          ctx.strokeStyle = `rgba(165,210,255,${p.alpha})`;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 0.8, p.y - p.vy * 0.8);
          ctx.stroke();
        } else if (weather === "storm") {
          ctx.strokeStyle = `rgba(200,220,255,${p.alpha})`;
          ctx.lineWidth = p.size + 0.3;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 1.2, p.y - p.vy * 1.2);
          ctx.stroke();
        } else if (weather === "snow") {
          ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (weather === "wind") {
          ctx.strokeStyle = `rgba(200,230,255,${p.alpha})`;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 30, p.y);
          ctx.stroke();
        } else if (weather === "tides") {
          ctx.fillStyle = `rgba(186,230,253,${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      particles = particles.filter(
        (p) => p.life > 0 && p.y < h + 20 && p.x < w + 50 && p.x > -50
      );

      // Lightning
      if (weather === "storm") {
        lightningTimer -= 1;
        if (lightningTimer <= 0) {
          lightningTimer = 80 + Math.random() * 200;
          if (flashRef.current) {
            flashRef.current.style.transition = "none";
            flashRef.current.style.opacity = "0.85";
            requestAnimationFrame(() => {
              if (!flashRef.current) return;
              flashRef.current.style.transition = "opacity 600ms ease-out";
              flashRef.current.style.opacity = "0";
            });
          }
          // draw bolt
          ctx.save();
          ctx.strokeStyle = "rgba(220,235,255,0.95)";
          ctx.lineWidth = 2;
          ctx.shadowColor = "#a5d8ff";
          ctx.shadowBlur = 20;
          let x = Math.random() * w;
          let y = 0;
          ctx.beginPath();
          ctx.moveTo(x, y);
          while (y < h * 0.7) {
            x += (Math.random() - 0.5) * 60;
            y += 20 + Math.random() * 30;
            ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.restore();
        }
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [weather]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-40"
        style={{ mixBlendMode: weather === "snow" ? "screen" : "normal" }}
      />
      <div
        ref={flashRef}
        className="pointer-events-none fixed inset-0 z-30 bg-white"
        style={{ opacity: 0 }}
      />
    </>
  );
}
