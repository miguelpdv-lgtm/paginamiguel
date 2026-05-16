import { useEffect, useMemo, useState } from "react";
import faviconUrl from "../imports/image.png";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "motion/react";
import {
  Code2,
  Rocket,
  Sparkles,
  Palette,
  Smartphone,
  ShoppingCart,
  Search,
  Wrench,
  Check,
  ArrowRight,
  MessageCircle,
  Mail,
  MapPin,
  Github,
  Instagram,
  Linkedin,
  Zap,
} from "lucide-react";
import {
  WeatherCanvas,
  type Weather,
} from "./components/WeatherCanvas";
import { WeatherControl } from "./components/WeatherControl";
import { WelcomeFlyer } from "./components/WelcomeFlyer";
import { TemplateShowcase } from "./components/TemplateShowcase";
import {
  ScrollProgressBar,
  WordReveal,
  TiltCard,
  Marquee,
  HorizontalScrollPanels,
  ParallaxOrbs,
} from "./components/ScrollExtras";

const WHATSAPP = "573003117197"; 

const services = [
  {
    icon: Palette,
    title: "Landing pages",
    desc: "Páginas de una sola vista, rapidísimas y hechas para que la gente te compre.",
  },
  {
    icon: ShoppingCart,
    title: "Tiendas online",
    desc: "E-commerce con pasarela de pagos, carrito y panel para que manejes todo tú mismo.",
  },
  {
    icon: Smartphone,
    title: "Web apps",
    desc: "Aplicaciones a la medida: reservas, dashboards, CRMs, lo que necesites.",
  },
  {
    icon: Search,
    title: "SEO técnico",
    desc: "Que tu página aparezca en Google: velocidad, metadata y contenido bien armado.",
  },
  {
    icon: Wrench,
    title: "Mantenimiento",
    desc: "Mejoras continuas, hosting, dominios y soporte mensual.",
  },
  {
    icon: Sparkles,
    title: "Animaciones",
    desc: "Microinteracciones y efectos que sorprenden (sí, como esta misma página).",
  },
];

const plans = [
  {
    name: "Starter",
    from: "COP $700.000",
    usd: "≈ USD $185",
    tag: "Ideal para comenzar",
    perks: [
      "Landing de una sola sección",
      "Diseño totalmente responsive",
      "Formulario de contacto por WhatsApp",
      "Demo gratuita",
    ],
    accent: "from-cyan-400 to-sky-500",
  },
  {
    name: "Pro",
    from: "COP $1.800.000",
    usd: "≈ USD $475",
    tag: "El más solicitado",
    perks: [
      "Hasta 6 secciones o 4 páginas",
      "Animaciones avanzadas",
      "SEO básico + Analytics",
      "Panel de administración de contenido",
      "1 mes de soporte incluido",
    ],
    accent: "from-fuchsia-400 to-purple-500",
    featured: true,
  },
  {
    name: "E-commerce",
    from: "COP $3.000.000",
    usd: "≈ USD $790",
    tag: "Vende en línea",
    perks: [
      "Catálogo y carrito de compras",
      "Pasarela de pagos integrada",
      "Gestión de inventario",
      "SEO y envíos automatizados",
    ],
    accent: "from-amber-400 to-orange-500",
  },
];

function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-6xl px-6 py-24 ${className}`}
    >
      {children}
    </section>
  );
}

function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function weatherLabel(w: Weather) {
  return {
    clear: "Despejado ☀️",
    wind: "Viento 💨",
    rain: "Lluvia 🌧️",
    storm: "Tormenta ⛈️",
    snow: "Nieve ❄️",
    tides: "Mareas 🌊",
    aurora: "Aurora ✨",
    sunset: "Atardecer 🌅",
  }[w];
}

function Hero({ weather }: { weather: Weather }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <motion.div
        style={{ y, opacity }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-1/2 top-1/3 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-fuchsia-600/30 via-purple-600/20 to-cyan-500/30 blur-3xl" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute right-10 top-20 h-40 w-40 rounded-full border border-white/10"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 80,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute left-10 bottom-32 h-64 w-64 rounded-full border border-white/5"
        />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-white/80 backdrop-blur"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          ¡Aceptando proyectos! · Clima (tema):{" "}
          <strong className="text-white">
            {weatherLabel(weather)}
          </strong>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="bg-gradient-to-br from-white via-white to-white/60 bg-clip-text text-5xl font-bold leading-[1.05] tracking-tight text-transparent sm:text-7xl"
        >
          Páginas web que{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
            impactan
          </span>{" "}
          y venden.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
        >
          Diseño, desarrollo y publico tu sitio web en días, no
          en meses. Animaciones modernas, modo oscuro y
          rendimiento óptimo. La demo va por mi cuenta.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hola! Quiero cotizar mi página web 🚀")}`}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-7 py-3.5 font-medium text-white shadow-lg shadow-emerald-500/30 transition hover:scale-105"
          >
            <MessageCircle className="size-5" /> Cotizar por
            WhatsApp
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-7 py-3.5 font-medium text-white/90 backdrop-blur transition hover:bg-white/10"
          >
            Ver lo que hago
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 grid grid-cols-3 gap-6 text-center"
        >
          {[
            ["100%", "demos gratis"],
            ["24h", "respuesta"],
            ["∞", "revisiones"],
          ].map(([a, b]) => (
            <div key={b}>
              <div className="bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-3xl font-bold text-transparent">
                {a}
              </div>
              <div className="text-xs uppercase tracking-widest text-white/50">
                {b}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="text-xs"
        >
          scroll ↓
        </motion.div>
      </motion.div>
    </div>
  );
}

function Services() {
  return (
    <Section id="servicios">
      <Reveal>
        <h2 className="text-center text-4xl font-bold text-white sm:text-5xl">
          Lo que te puedo{" "}
          <span className="text-fuchsia-400">montar</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-white/60">
          Desde una landing sencilla hasta una app a la medida.
          Todo con el mismo cuidado por el detalle.
        </p>
      </Reveal>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.05}>
            <TiltCard className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 backdrop-blur">
              <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-fuchsia-500/10 opacity-0 blur-2xl transition group-hover:opacity-100" />
              <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/20 p-3">
                <s.icon className="size-6 text-cyan-300" />
              </div>
              <h3 className="text-xl font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-white/60">{s.desc}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Pricing() {
  return (
    <Section id="precios">
      <Reveal>
        <h2 className="text-center text-4xl font-bold text-white sm:text-5xl">
          Precios <span className="text-cyan-400">claros</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-white/60">
          Estos son precios estimados. La cotización real la
          cuadramos por WhatsApp según lo que necesites.
        </p>
      </Reveal>
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -8 }}
              className={`relative h-full overflow-hidden rounded-3xl border ${p.featured ? "border-fuchsia-400/40 bg-gradient-to-b from-fuchsia-500/10 to-purple-900/20 shadow-2xl shadow-fuchsia-500/20" : "border-white/10 bg-white/[0.03]"} p-8 backdrop-blur`}
            >
              {p.featured && (
                <div className="absolute right-4 top-4 rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-500 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
                  Más pedido
                </div>
              )}
              <div className="text-sm uppercase tracking-widest text-white/50">
                {p.tag}
              </div>
              <div className="mt-2 text-3xl font-bold text-white">
                {p.name}
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-xs text-white/50">
                  desde
                </span>
                <span
                  className={`bg-gradient-to-r ${p.accent} bg-clip-text text-4xl font-bold text-transparent`}
                >
                  {p.from}
                </span>
              </div>
              <div className="mt-1 text-xs text-white/40">
                {p.usd}
              </div>
              <ul className="mt-6 space-y-3">
                {p.perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-start gap-2 text-white/80"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola! Me interesa el plan ${p.name}`)}`}
                target="_blank"
                rel="noreferrer"
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 font-medium transition ${p.featured ? "bg-gradient-to-r from-fuchsia-500 to-purple-500 text-white hover:scale-[1.02]" : "border border-white/15 bg-white/5 text-white hover:bg-white/10"}`}
              >
                <MessageCircle className="size-4" /> Cotizar
                este plan
              </a>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function About() {
  return (
    <Section id="sobre-mi">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="relative">
            <motion.div
              animate={{ rotate: [0, 6, 0, -6, 0] }}
              transition={{ duration: 12, repeat: Infinity }}
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-fuchsia-500/30 via-purple-500/20 to-cyan-500/30 blur-2xl"
            />
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-slate-900 to-indigo-950 p-10">
              <div className="grid h-full place-items-center">
                <div className="text-center">
                  <div className="mx-auto flex size-32 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-fuchsia-500 text-5xl">
                    👨‍💻
                  </div>
                  <div className="mt-6 text-2xl font-bold text-white">
                    Miguel P.
                  </div>
                  <div className="mt-1 text-white/60">
                    Desarrollador Web · Full-stack
                  </div>
                  <div className="mt-6 flex justify-center gap-3">
                    {[Github, Instagram, Linkedin].map(
                      (Icon, k) => (
                        <a
                          key={k}
                          href="#"
                          className="rounded-full border border-white/15 bg-white/5 p-2 text-white/70 hover:bg-white/10 hover:text-white"
                        >
                          <Icon className="size-4" />
                        </a>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Sobre <span className="text-cyan-300">mí</span>
          </h2>
          <p className="mt-5 text-white/70">
            Llevo más de 2 años diseñando y desarrollando
            páginas web. Me obsesionan los detalles, las
            animaciones fluidas y los sitios que cargan al
            instante. Trabajo contigo paso a paso hasta lograr
            exactamente el resultado que buscas, o uno mejor.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { icon: Zap, t: "Rápido", d: "Entregas en días" },
              {
                icon: Code2,
                t: "Código limpio",
                d: "React + Tailwind",
              },
              {
                icon: Rocket,
                t: "Performance",
                d: "100/100 en Lighthouse",
              },
              {
                icon: Sparkles,
                t: "Animado",
                d: "Microinteracciones únicas",
              },
            ].map((b) => (
              <div
                key={b.t}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
              >
                <b.icon className="size-5 text-fuchsia-300" />
                <div className="mt-2 font-semibold text-white">
                  {b.t}
                </div>
                <div className="text-sm text-white/60">
                  {b.d}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "¿De verdad las demos son gratis?",
      a: "Claro que sí. Te armo una demo funcional de tu página antes de cobrarte un peso. Si te gusta, seguimos. Si no, no pagas nada.",
    },
    {
      q: "¿En cuánto tiempo está lista?",
      a: "Una landing sencilla en 3-5 días. Un sitio Pro entre 1 y 2 semanas. E-commerce de 2 a 4 semanas.",
    },
    {
      q: "¿Yo puedo editar el contenido después?",
      a: "Sí, tranquilo. En los planes Pro y E-commerce te incluyo un panel para que tú mismo edites textos e imágenes.",
    },
    {
      q: "¿Hosting y dominio están incluidos?",
      a: "Te ayudo a comprar el dominio y configuro el hosting en Vercel o Netlify (planes gratis o de bajo costo).",
    },
    {
      q: "¿Trabajas con clientes internacionales?",
      a: "Sí. Trabajo de forma 100% remota con clientes de toda Latinoamérica, Estados Unidos y Europa.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq">
      <Reveal>
        <h2 className="text-center text-4xl font-bold text-white sm:text-5xl">
          Preguntas{" "}
          <span className="text-emerald-300">frecuentes</span>
        </h2>
      </Reveal>
      <div className="mx-auto mt-10 max-w-3xl space-y-3">
        {faqs.map((f, i) => (
          <Reveal key={f.q} delay={i * 0.05}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left backdrop-blur transition hover:bg-white/[0.07]"
            >
              <div className="flex items-center justify-between px-5 py-4">
                <span className="font-medium text-white">
                  {f.q}
                </span>
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  className="text-2xl text-white/60"
                >
                  +
                </motion.span>
              </div>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-white/70">
                      {f.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function CTA() {
  return (
    <Section id="contacto">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-fuchsia-600/30 via-purple-700/20 to-cyan-600/30 p-10 text-center sm:p-16">
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-40"
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 30%, rgba(236,72,153,0.3), transparent 40%), radial-gradient(circle at 80% 70%, rgba(6,182,212,0.3), transparent 40%)",
              backgroundSize: "200% 200%",
            }}
          />
          <div className="relative">
            <h2 className="text-4xl font-bold text-white sm:text-5xl">
              ¿Listo para tu nueva página?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Escríbeme por WhatsApp, cuéntame tu idea y te
              presentaré una demo gratuita en pocos días.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hola! Quiero hablar sobre mi página 🚀")}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-3.5 font-medium text-slate-900 shadow-xl transition hover:scale-105"
              >
                <MessageCircle className="size-5" /> Hablemos
                por WhatsApp
              </a>
              <a
                href="mailto:hola@tudominio.com"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-7 py-3.5 font-medium text-white backdrop-blur transition hover:bg-white/10"
              >
                <Mail className="size-5" /> Enviar email
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-white/60">
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4" /> Trabajo 100%
                remoto
              </span>
              <span className="inline-flex items-center gap-2">
                <Zap className="size-4" /> Respondo en menos de
                24 horas
              </span>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function Nav() {
  const links = [
    ["Servicios", "#servicios"],
    ["Plantillas", "#plantillas"],
    ["Precios", "#precios"],
    ["Sobre mí", "#sobre-mi"],
    ["FAQ", "#faq"],
  ];
  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-4 left-1/2 z-50 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/10 bg-black/40 px-2 py-2 backdrop-blur-xl md:flex"
    >
      <a
        href="#top"
        className="px-4 py-1.5 text-sm font-semibold text-white"
      >
        Miguel P.
      </a>
      <div className="mx-1 h-5 w-px bg-white/10" />
      {links.map(([l, h]) => (
        <a
          key={h}
          href={h}
          className="rounded-full px-4 py-1.5 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
        >
          {l}
        </a>
      ))}
      <a
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noreferrer"
        className="ml-1 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-1.5 text-sm font-medium text-white"
      >
        WhatsApp
      </a>
    </motion.nav>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black/30 py-10 text-center text-sm text-white/50 backdrop-blur">
      <p>
        Diseñado y desarrollado con dedicación · ©{" "}
        {new Date().getFullYear()} Miguel P.
      </p>
    </footer>
  );
}

export default function App() {
  const [weather, setWeather] = useState<Weather>("clear");

  useEffect(() => {
    document.title = "Miguel P. — Diseño y desarrollo web";
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = faviconUrl;
  }, []);

  const bg = useMemo(() => {
    const map: Record<Weather, string> = {
      clear:
        "radial-gradient(ellipse at top, rgba(99,102,241,0.25), transparent 60%), linear-gradient(180deg,#0a0a1a,#050510)",
      wind: "radial-gradient(ellipse at top, rgba(56,189,248,0.18), transparent 60%), linear-gradient(180deg,#070a14,#03050a)",
      rain: "radial-gradient(ellipse at top, rgba(30,64,175,0.35), transparent 60%), linear-gradient(180deg,#05080f,#02030a)",
      storm:
        "radial-gradient(ellipse at top, rgba(15,23,42,0.9), transparent 60%), linear-gradient(180deg,#02030a,#000)",
      snow: "radial-gradient(ellipse at top, rgba(148,163,184,0.25), transparent 60%), linear-gradient(180deg,#0b1220,#05080f)",
      tides:
        "radial-gradient(ellipse at top, rgba(14,116,144,0.35), transparent 60%), linear-gradient(180deg,#031018,#020812)",
      aurora:
        "radial-gradient(ellipse at top, rgba(16,185,129,0.18), transparent 60%), linear-gradient(180deg,#020617,#030712)",
      sunset:
        "radial-gradient(ellipse at top, rgba(244,114,182,0.25), transparent 60%), linear-gradient(180deg,#1a0a14,#0a0414)",
    };
    return map[weather];
  }, [weather]);

  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-clip text-white transition-[background] duration-1000"
      style={{ background: bg }}
    >
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <WelcomeFlyer whatsapp={WHATSAPP} />
      <Nav />
      <WeatherControl
        weather={weather}
        setWeather={setWeather}
      />
      <WeatherCanvas weather={weather} />

      <ScrollProgressBar />
      <ParallaxOrbs />

      <main className="relative z-10">
        <Hero weather={weather} />

        <Section className="py-16">
          <WordReveal
            text="Diseño páginas que cargan al instante, se ven impecables en cualquier pantalla y dejan una impresión inolvidable."
            highlight="inolvidable"
            className="mx-auto max-w-4xl text-center text-3xl font-bold leading-tight sm:text-5xl"
          />
        </Section>

        <Services />
        <Marquee items={["Diseño", "Desarrollo", "Animación", "Performance", "SEO", "Modo oscuro", "Responsive"]} />
        <HorizontalScrollPanels />
        <Section id="plantillas">
          <Reveal>
            <div className="mb-12 text-center">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-widest text-white/70">
                <Sparkles className="size-3" /> Plantillas
                interactivas
              </div>
              <h2 className="text-4xl font-bold text-white sm:text-5xl">
                Explora{" "}
                <span className="bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                  lo que puedo construir
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/60">
                Cambia entre estilos y mira en tiempo real una
                vista previa funcional. Cada plantilla se
                personaliza al 100% para tu marca.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <TemplateShowcase whatsapp={WHATSAPP} />
          </Reveal>
        </Section>
        <Marquee
          reverse
          items={["E-commerce", "Blog", "SaaS", "Restaurante", "Portafolio", "Agencia", "Tu próxima idea"]}
        />
        <Pricing />
        <About />
        <FAQ />
        <CTA />
      </main>
      <Footer />

      <motion.a
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-6 right-6 z-50 grid size-14 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/40"
      >
        <MessageCircle className="size-6" />
        <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-emerald-400/40" />
      </motion.a>
    </div>
  );
}