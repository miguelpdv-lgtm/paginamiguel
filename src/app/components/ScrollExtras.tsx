import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
} from "motion/react";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed left-0 right-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-amber-300 shadow-[0_0_12px_rgba(236,72,153,0.6)]"
    />
  );
}

export function WordReveal({
  text,
  className = "",
  highlight,
}: {
  text: string;
  className?: string;
  highlight?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.3"],
  });
  const words = text.split(" ");
  return (
    <div ref={ref} className={`flex flex-wrap justify-center gap-x-3 gap-y-2 ${className}`}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        const opacity = useTransform(scrollYProgress, [start, end], [0.12, 1]);
        const y = useTransform(scrollYProgress, [start, end], [12, 0]);
        const isHL = highlight && w.toLowerCase().includes(highlight.toLowerCase());
        return (
          <motion.span
            key={i}
            style={{ opacity, y }}
            className={
              isHL
                ? "bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent"
                : "text-white"
            }
          >
            {w}
          </motion.span>
        );
      })}
    </div>
  );
}

export function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const px = useMotionValue(50);
  const py = useMotionValue(50);
  const srx = useSpring(rx, { stiffness: 200, damping: 18 });
  const sry = useSpring(ry, { stiffness: 200, damping: 18 });
  const bg = useMotionTemplate`radial-gradient(360px circle at ${px}% ${py}%, rgba(236,72,153,0.18), transparent 50%)`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        ry.set((x - 0.5) * 14);
        rx.set(-(y - 0.5) * 14);
        px.set(x * 100);
        py.set(y * 100);
      }}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900, transformStyle: "preserve-3d" }}
      className={`relative ${className}`}
    >
      <motion.div style={{ background: bg }} className="pointer-events-none absolute inset-0 rounded-2xl" />
      <div style={{ transform: "translateZ(30px)" }}>{children}</div>
    </motion.div>
  );
}

export function Marquee({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="relative my-12 overflow-hidden border-y border-white/10 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent py-6">
      <motion.div
        className="flex shrink-0 gap-12 whitespace-nowrap"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((it, i) => (
          <span key={i} className="flex items-center gap-12 text-3xl font-bold tracking-tight">
            <span
              className="bg-gradient-to-r from-white via-white/80 to-white/40 bg-clip-text text-transparent"
              style={{ WebkitTextStroke: "1px transparent" }}
            >
              {it}
            </span>
            <span className="size-2 rounded-full bg-fuchsia-400" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function HorizontalScrollPanels() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-78%"]);

  const panels = [
    {
      n: "01",
      t: "Diseño",
      d: "Wireframes, moodboard y prototipo interactivo en Figma.",
      c: "from-fuchsia-500 to-purple-600",
    },
    {
      n: "02",
      t: "Desarrollo",
      d: "Código limpio en React + Tailwind, optimizado para velocidad.",
      c: "from-cyan-500 to-blue-600",
    },
    {
      n: "03",
      t: "Animación",
      d: "Microinteracciones, efectos al hacer scroll y transiciones suaves.",
      c: "from-amber-500 to-orange-600",
    },
    {
      n: "04",
      t: "Lanzamiento",
      d: "Despliegue en producción, dominio configurado y métricas activas.",
      c: "from-emerald-500 to-teal-600",
    },
  ];

  return (
    <section ref={ref} className="relative h-[320vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto mb-6 w-full max-w-6xl px-6">
          <div className="mb-10">
            <div className="text-[10px] uppercase tracking-[0.3em] text-white/40">El proceso</div>
            <h2 className="mt-2 text-4xl font-bold text-white sm:text-5xl">
              De idea a página, <span className="text-cyan-300">en 4 pasos</span>
            </h2>
          </div>
          <motion.div style={{ x }} className="flex gap-6">
            {panels.map((p) => (
              <div
                key={p.n}
                className="relative flex h-[420px] w-[80vw] max-w-[520px] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-10"
              >
                <div className={`pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-gradient-to-br ${p.c} opacity-30 blur-3xl`} />
                <div className="relative">
                  <div className={`bg-gradient-to-br ${p.c} bg-clip-text text-7xl font-bold text-transparent`}>
                    {p.n}
                  </div>
                  <h3 className="mt-6 text-3xl font-bold text-white">{p.t}</h3>
                  <p className="mt-3 max-w-sm text-white/60">{p.d}</p>
                </div>
                <div className="relative text-xs uppercase tracking-widest text-white/30">
                  Paso {p.n}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ParallaxOrbs() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 3000], [0, -400]);
  const y2 = useTransform(scrollY, [0, 3000], [0, 600]);
  const y3 = useTransform(scrollY, [0, 3000], [0, -800]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <motion.div
        style={{ y: y1 }}
        className="absolute left-[10%] top-[40%] size-72 rounded-full bg-fuchsia-500/10 blur-3xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute right-[5%] top-[80%] size-96 rounded-full bg-cyan-500/10 blur-3xl"
      />
      <motion.div
        style={{ y: y3 }}
        className="absolute left-[50%] top-[160%] size-[28rem] rounded-full bg-amber-500/10 blur-3xl"
      />
    </div>
  );
}
