import { motion } from "motion/react";
import { Sun, Wind, CloudRain, CloudLightning, Snowflake, Waves, Sparkles, Sunset } from "lucide-react";
import type { Weather } from "./WeatherCanvas";

const options: { key: Weather; label: string; icon: any }[] = [
  { key: "clear", label: "Despejado", icon: Sun },
  { key: "wind", label: "Viento", icon: Wind },
  { key: "rain", label: "Lluvia", icon: CloudRain },
  { key: "storm", label: "Tormenta", icon: CloudLightning },
  { key: "snow", label: "Nieve", icon: Snowflake },
  { key: "tides", label: "Mareas", icon: Waves },
  { key: "aurora", label: "Aurora", icon: Sparkles },
  { key: "sunset", label: "Atardecer", icon: Sunset },
];

export function WeatherControl({
  weather,
  setWeather,
}: {
  weather: Weather;
  setWeather: (w: Weather) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="fixed top-4 right-4 z-50 flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/40 p-2 backdrop-blur-xl"
    >
      <div className="px-2 pt-1 text-[10px] uppercase tracking-widest text-white/60">
        Clima <span className="normal-case text-white/40">(tema)</span>
      </div>
      <div className="flex flex-col gap-1">
        {options.map(({ key, label, icon: Icon }) => {
          const active = weather === key;
          return (
            <button
              key={key}
              onClick={() => setWeather(key)}
              className={`group flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-all ${
                active
                  ? "bg-gradient-to-r from-cyan-500/30 to-fuchsia-500/30 text-white shadow-lg shadow-cyan-500/20"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className={`size-4 ${active ? "text-cyan-300" : ""}`} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
