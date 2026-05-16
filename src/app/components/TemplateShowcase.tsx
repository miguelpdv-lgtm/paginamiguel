import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingBag,
  BookOpen,
  LayoutDashboard,
  UtensilsCrossed,
  Briefcase,
  Building2,
  Star,
  TrendingUp,
  Users,
  DollarSign,
  Heart,
  MessageSquare,
  Calendar,
  Clock,
  ChevronRight,
  Search,
  ShoppingCart,
  Menu,
} from "lucide-react";

type TemplateKey = "ecommerce" | "blog" | "saas" | "restaurante" | "portafolio" | "agencia";

const templates: { key: TemplateKey; label: string; icon: any; tag: string }[] = [
  { key: "ecommerce", label: "E-commerce", icon: ShoppingBag, tag: "Tienda online" },
  { key: "blog", label: "Blog", icon: BookOpen, tag: "Editorial / Magazine" },
  { key: "saas", label: "SaaS", icon: LayoutDashboard, tag: "Dashboard de producto" },
  { key: "restaurante", label: "Restaurante", icon: UtensilsCrossed, tag: "Menú + reservas" },
  { key: "portafolio", label: "Portafolio", icon: Briefcase, tag: "Profesional creativo" },
  { key: "agencia", label: "Agencia", icon: Building2, tag: "Servicios corporativos" },
];

function MockBrowser({ children, theme = "dark" }: { children: React.ReactNode; theme?: "dark" | "light" }) {
  return (
    <div className={`overflow-hidden rounded-2xl border ${theme === "dark" ? "border-white/10 bg-slate-950" : "border-slate-200 bg-white"} shadow-2xl`}>
      <div className={`flex items-center gap-2 border-b px-4 py-3 ${theme === "dark" ? "border-white/10 bg-slate-900" : "border-slate-200 bg-slate-50"}`}>
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-red-400" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className={`ml-3 flex-1 rounded-md px-3 py-1 text-[10px] ${theme === "dark" ? "bg-slate-800 text-white/40" : "bg-slate-200 text-slate-500"}`}>
          tuproyecto.com
        </div>
      </div>
      <div className="relative h-[480px] overflow-hidden">{children}</div>
    </div>
  );
}

function EcommerceTemplate() {
  const products = [
    { name: "Sneakers Nova", price: "$129", c: "from-pink-400 to-rose-500" },
    { name: "Bolso Urban", price: "$89", c: "from-amber-400 to-orange-500" },
    { name: "Reloj Minimal", price: "$249", c: "from-cyan-400 to-blue-500" },
    { name: "Auriculares Pro", price: "$179", c: "from-violet-400 to-fuchsia-500" },
  ];
  return (
    <MockBrowser theme="light">
      <div className="h-full overflow-y-auto bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="font-bold text-slate-900">NOVA<span className="text-pink-500">.</span></div>
          <div className="flex items-center gap-4 text-xs text-slate-600">
            <span>Tienda</span><span>Marcas</span><span>Ofertas</span>
            <Search className="size-4" />
            <div className="relative">
              <ShoppingCart className="size-4" />
              <span className="absolute -right-1 -top-1 grid size-3.5 place-items-center rounded-full bg-pink-500 text-[8px] text-white">3</span>
            </div>
          </div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gradient-to-br from-pink-50 via-rose-50 to-amber-50 px-6 py-8">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-pink-500">Nueva colección</div>
          <h3 className="mt-1 text-2xl font-bold text-slate-900">Diseñado para destacar.</h3>
          <p className="mt-1 text-xs text-slate-500">Envío gratis en compras mayores a $100.</p>
          <button className="mt-3 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-medium text-white">Comprar ahora</button>
        </motion.div>
        <div className="grid grid-cols-2 gap-3 px-6 py-6">
          {products.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="overflow-hidden rounded-xl border border-slate-100">
              <div className={`aspect-square bg-gradient-to-br ${p.c}`} />
              <div className="p-2">
                <div className="text-xs font-medium text-slate-900">{p.name}</div>
                <div className="flex items-center justify-between text-[10px] text-slate-500">
                  <span>{p.price}</span>
                  <Heart className="size-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MockBrowser>
  );
}

function BlogTemplate() {
  const posts = [
    { tag: "Diseño", title: "Tipografía variable: el futuro de la web", time: "5 min", c: "from-indigo-500 to-purple-600" },
    { tag: "Tecnología", title: "Cómo React 19 cambia el desarrollo", time: "8 min", c: "from-emerald-500 to-teal-600" },
    { tag: "UX", title: "Microinteracciones que enamoran al usuario", time: "4 min", c: "from-amber-500 to-orange-600" },
  ];
  return (
    <MockBrowser theme="light">
      <div className="h-full overflow-y-auto bg-stone-50">
        <div className="border-b border-stone-200 bg-white px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="font-serif text-xl text-stone-900">Editorial</div>
            <div className="flex gap-4 text-xs text-stone-600"><span>Diseño</span><span>Tecnología</span><span>Cultura</span></div>
          </div>
        </div>
        <motion.article initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-6 py-6">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-indigo-600">Destacado</div>
          <h3 className="mt-2 font-serif text-2xl leading-tight text-stone-900">El renacimiento del diseño minimalista en 2026</h3>
          <div className="mt-2 flex items-center gap-3 text-[10px] text-stone-500">
            <span>Por Ana López</span><span>·</span><span>12 min de lectura</span>
          </div>
          <div className="mt-4 aspect-[16/8] rounded-xl bg-gradient-to-br from-stone-200 via-stone-300 to-stone-400" />
        </motion.article>
        <div className="space-y-3 px-6 pb-6">
          {posts.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08 }} className="flex gap-3 rounded-xl bg-white p-3 shadow-sm">
              <div className={`size-16 shrink-0 rounded-lg bg-gradient-to-br ${p.c}`} />
              <div>
                <div className="text-[9px] font-semibold uppercase tracking-widest text-stone-500">{p.tag}</div>
                <div className="text-xs font-medium leading-tight text-stone-900">{p.title}</div>
                <div className="mt-1 flex items-center gap-1 text-[9px] text-stone-400"><Clock className="size-2.5" />{p.time}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MockBrowser>
  );
}

function SaaSTemplate() {
  const bars = [40, 65, 45, 80, 60, 90, 75];
  return (
    <MockBrowser theme="dark">
      <div className="flex h-full bg-slate-950">
        <div className="w-32 border-r border-white/5 bg-slate-900/50 p-3">
          <div className="mb-4 text-xs font-bold text-white">⚡ Pulse</div>
          {["Dashboard", "Clientes", "Ventas", "Reportes", "Configuración"].map((it, i) => (
            <div key={it} className={`mb-1 rounded-md px-2 py-1.5 text-[10px] ${i === 0 ? "bg-cyan-500/20 text-cyan-300" : "text-white/50"}`}>{it}</div>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Dashboard</h3>
              <p className="text-[10px] text-white/40">Resumen de los últimos 30 días</p>
            </div>
            <div className="size-7 rounded-full bg-gradient-to-br from-cyan-400 to-fuchsia-500" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { l: "Ingresos", v: "$48.2k", c: "text-emerald-300", icon: DollarSign },
              { l: "Usuarios", v: "12,847", c: "text-cyan-300", icon: Users },
              { l: "Crecimiento", v: "+24%", c: "text-fuchsia-300", icon: TrendingUp },
            ].map((s, i) => (
              <motion.div key={s.l} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <s.icon className={`size-3.5 ${s.c}`} />
                <div className={`mt-1 text-lg font-bold ${s.c}`}>{s.v}</div>
                <div className="text-[9px] text-white/40">{s.l}</div>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-white/50">Ventas por día</div>
            <div className="flex h-32 items-end gap-2">
              {bars.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 0.3 + i * 0.07, type: "spring" }}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-cyan-500 to-fuchsia-500"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </MockBrowser>
  );
}

function RestauranteTemplate() {
  const dishes = [
    { name: "Risotto de hongos", price: "$18", c: "from-amber-600 to-orange-700" },
    { name: "Salmón al grill", price: "$24", c: "from-rose-500 to-red-600" },
    { name: "Tarta de chocolate", price: "$9", c: "from-stone-700 to-stone-900" },
  ];
  return (
    <MockBrowser theme="dark">
      <div className="h-full overflow-y-auto bg-gradient-to-br from-stone-950 via-amber-950/30 to-stone-950">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="font-serif text-xl italic text-amber-200">Maison</div>
          <Menu className="size-4 text-amber-200" />
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-6 py-6 text-center">
          <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-amber-300/60">Cocina de autor</div>
          <h3 className="mt-2 font-serif text-3xl italic text-amber-100">Sabores que cuentan historias.</h3>
          <button className="mt-4 rounded-full border border-amber-300/40 px-5 py-1.5 text-[10px] tracking-widest text-amber-100">RESERVAR MESA</button>
        </motion.div>
        <div className="px-6 pb-6">
          <div className="mb-3 border-b border-amber-200/10 pb-2 text-[10px] uppercase tracking-widest text-amber-300/60">Especialidades</div>
          {dishes.map((d, i) => (
            <motion.div key={d.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center gap-3 border-b border-amber-200/10 py-3">
              <div className={`size-12 rounded-lg bg-gradient-to-br ${d.c}`} />
              <div className="flex-1">
                <div className="font-serif text-sm text-amber-100">{d.name}</div>
                <div className="text-[9px] text-amber-200/40">Plato del chef · disponible hoy</div>
              </div>
              <div className="font-serif text-amber-200">{d.price}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </MockBrowser>
  );
}

function PortafolioTemplate() {
  const works = [
    { c: "from-violet-500 to-fuchsia-500", t: "Branding Aurora" },
    { c: "from-emerald-500 to-teal-500", t: "App FitLife" },
    { c: "from-amber-500 to-rose-500", t: "Web Solène" },
    { c: "from-sky-500 to-indigo-500", t: "Editorial Vol.3" },
  ];
  return (
    <MockBrowser theme="dark">
      <div className="h-full overflow-y-auto bg-black text-white">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="font-bold tracking-tight">M · STUDIO</div>
          <div className="flex gap-4 text-[10px] uppercase tracking-widest text-white/60">
            <span>Trabajos</span><span>Acerca</span><span>Contacto</span>
          </div>
        </div>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="px-6 py-8">
          <div className="text-[10px] uppercase tracking-[0.3em] text-fuchsia-400">Diseñadora multidisciplinar</div>
          <h3 className="mt-2 text-3xl font-bold leading-none">Creo identidades<br />que se sienten vivas.</h3>
        </motion.div>
        <div className="grid grid-cols-2 gap-3 px-6 pb-6">
          {works.map((w, i) => (
            <motion.div
              key={w.t}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="group relative aspect-[4/5] overflow-hidden rounded-xl"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${w.c}`} />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                <div className="text-xs font-medium">{w.t}</div>
                <div className="text-[9px] text-white/60">Ver caso ↗</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MockBrowser>
  );
}

function AgenciaTemplate() {
  const services = [
    { t: "Estrategia digital", icon: TrendingUp },
    { t: "Identidad de marca", icon: Star },
    { t: "Desarrollo web", icon: LayoutDashboard },
    { t: "Performance", icon: Users },
  ];
  return (
    <MockBrowser theme="dark">
      <div className="h-full overflow-y-auto bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 text-white">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="font-bold">◆ Northbound</div>
          <div className="flex items-center gap-4 text-[10px] text-white/60">
            <span>Servicios</span><span>Casos</span><span>Equipo</span>
            <button className="rounded-full bg-white px-3 py-1 text-[10px] font-medium text-slate-900">Contactar</button>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="px-6 py-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[9px] uppercase tracking-widest text-white/70">
            <span className="size-1.5 rounded-full bg-emerald-400" /> Agencia full-service
          </div>
          <h3 className="mt-3 text-2xl font-bold leading-tight">
            Llevamos marcas <span className="bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">más lejos</span>.
          </h3>
          <p className="mt-2 text-xs text-white/60">Estrategia, diseño y tecnología que generan resultados medibles.</p>
        </motion.div>
        <div className="grid grid-cols-2 gap-2 px-6 pb-4">
          {services.map((s, i) => (
            <motion.div key={s.t} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <s.icon className="size-4 text-cyan-300" />
              <div className="text-xs">{s.t}</div>
              <ChevronRight className="ml-auto size-3 text-white/30" />
            </motion.div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 border-t border-white/10 px-6 py-4 text-center">
          {[["120+", "clientes"], ["8 años", "experiencia"], ["27", "premios"]].map(([a, b]) => (
            <div key={b}>
              <div className="bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-lg font-bold text-transparent">{a}</div>
              <div className="text-[9px] uppercase tracking-widest text-white/40">{b}</div>
            </div>
          ))}
        </div>
      </div>
    </MockBrowser>
  );
}

const renderers: Record<TemplateKey, () => JSX.Element> = {
  ecommerce: EcommerceTemplate,
  blog: BlogTemplate,
  saas: SaaSTemplate,
  restaurante: RestauranteTemplate,
  portafolio: PortafolioTemplate,
  agencia: AgenciaTemplate,
};

export function TemplateShowcase({ whatsapp }: { whatsapp: string }) {
  const [active, setActive] = useState<TemplateKey>("ecommerce");
  const Renderer = renderers[active];
  const current = templates.find((t) => t.key === active)!;

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:items-start">
      <div className="space-y-2">
        {templates.map((t) => {
          const isActive = active === t.key;
          return (
            <motion.button
              key={t.key}
              onClick={() => setActive(t.key)}
              whileHover={{ x: 4 }}
              className={`group flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition-all ${
                isActive
                  ? "border-fuchsia-400/40 bg-gradient-to-r from-fuchsia-500/15 to-cyan-500/10 shadow-lg shadow-fuchsia-500/10"
                  : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05]"
              }`}
            >
              <div className={`grid size-10 place-items-center rounded-xl ${isActive ? "bg-gradient-to-br from-fuchsia-500 to-cyan-500 text-white" : "bg-white/5 text-white/60"}`}>
                <t.icon className="size-5" />
              </div>
              <div className="flex-1">
                <div className={`font-semibold ${isActive ? "text-white" : "text-white/80"}`}>{t.label}</div>
                <div className="text-xs text-white/40">{t.tag}</div>
              </div>
              <ChevronRight className={`size-4 transition ${isActive ? "translate-x-1 text-fuchsia-300" : "text-white/20"}`} />
            </motion.button>
          );
        })}
        <a
          href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
            `Hola, me interesa la plantilla ${current.label}.`
          )}`}
          target="_blank"
          rel="noreferrer"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-emerald-500/20 transition hover:scale-[1.02]"
        >
          <MessageSquare className="size-4" />
          Pedir esta plantilla
        </a>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-fuchsia-500/20 via-purple-500/10 to-cyan-500/20 blur-3xl" />
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30, rotateX: -8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 1200 }}
            >
              <Renderer />
            </motion.div>
          </AnimatePresence>
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/40">
            <Calendar className="size-3.5" />
            <span>Cada plantilla se adapta 100% a tu marca y contenido.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
