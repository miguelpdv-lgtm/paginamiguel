import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Gift, X } from "lucide-react";
import { useEffect, useState } from "react";

export function WelcomeFlyer({ whatsapp }: { whatsapp: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ scale: 0.7, rotate: -8, opacity: 0, y: 60 }}
            animate={{ scale: 1, rotate: 0, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-slate-900 via-indigo-950 to-fuchsia-950 p-8 shadow-2xl shadow-fuchsia-500/30"
          >
            <motion.div
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-fuchsia-500/30 blur-3xl"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-cyan-500/30 blur-3xl"
              animate={{ scale: [1.2, 1, 1.2] }}
              transition={{ duration: 5, repeat: Infinity }}
            />

            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
            >
              <X className="size-5" />
            </button>

            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative mb-4 inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3 py-1 text-xs text-fuchsia-200"
            >
              <Sparkles className="size-3.5" />
              Promo activa
            </motion.div>

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="relative bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-200 bg-clip-text text-3xl font-bold text-transparent"
            >
              Demo gratuita de tu página web
            </motion.h2>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="relative mt-3 text-white/80"
            >
              Antes de que pagues un peso, te muestro una <strong className="text-white">demo funcional</strong> de
              tu página totalmente <strong className="text-white">gratis</strong>. Si te encanta, la
              terminamos. Si no, no pagas nada. ¡Así de fácil!
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="relative mt-6 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                  "¡Hola! Quiero mi demo gratis 🚀"
                )}`}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 font-medium text-white shadow-lg shadow-emerald-500/30 transition hover:scale-[1.03]"
              >
                <Gift className="size-4 transition group-hover:rotate-12" />
                Pedir mi demo
              </a>
              <button
                onClick={() => setOpen(false)}
                className="rounded-xl border border-white/15 px-5 py-3 text-white/80 hover:bg-white/5"
              >
                Ver la página
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
