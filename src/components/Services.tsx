import { motion } from "framer-motion";
import {
  Clock,
  ArrowRight,
  Scissors,
  Sparkles,
  Droplets,
  Flame,
  Smile,
  Palette,
  Coffee,
} from "lucide-react";
import { useServices } from "../api/useData";

const iconMap: Record<string, any> = {
  Scissors,
  Sparkles,
  Droplets,
  Flame,
  Smile,
  Palette,
  Coffee,
};

export default function Services() {
  const { data: services, loading } = useServices();

  return (
    <section
      id="services"
      className="relative py-20 sm:py-24 lg:py-32 bg-charcoal/30"
    >
      <div className="absolute top-0 left-0 right-0 h-px divider-gold" />
      <div className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-3 sm:mb-4"
          >
            Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-6xl text-soft-white leading-[1.1]"
          >
            Tailored services for the
            <br />
            <span className="gold-gradient italic">modern gentleman.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 sm:mt-5 text-soft-gray text-base sm:text-lg"
          >
            Every service is performed personally by the owner using premium
            products.
          </motion.p>
        </div>

        <div className="mt-12 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon || "Scissors"] || Scissors;
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group relative"
              >
                <div className="relative h-full rounded-3xl glass p-5 sm:p-7 transition-all duration-500 hover:border-gold/50 hover:-translate-y-1 active:scale-[0.99] overflow-hidden">
                  <div className="absolute inset-0 gold-bg-gradient opacity-0 group-hover:opacity-5 transition-opacity duration-500" />

                  <div className="relative">
                    <div className="flex items-start justify-between mb-5 sm:mb-6">
                      <div className="relative">
                        <div className="absolute inset-0 gold-bg-gradient blur-lg opacity-30 group-hover:opacity-60 transition-opacity" />
                        <div className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl gold-bg-gradient">
                          <Icon
                            className="h-5 w-5 sm:h-6 sm:w-6 text-matte-black"
                            strokeWidth={2.2}
                          />
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] uppercase tracking-widest text-soft-gray">
                          From
                        </p>
                        <p className="font-serif text-xl sm:text-2xl text-gold mt-0.5">
                          ${s.price}
                        </p>
                      </div>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl text-soft-white mb-2 sm:mb-3">
                      {s.name}
                    </h3>
                    <p className="text-soft-gray text-xs sm:text-sm leading-relaxed">
                      {s.description}
                    </p>

                    <div className="mt-5 sm:mt-6 flex items-center justify-between border-t border-white/5 pt-4 sm:pt-5">
                      <div className="flex items-center gap-2 text-[10px] sm:text-xs text-soft-gray">
                        <Clock className="h-3.5 w-3.5 text-gold" />
                        <span>{s.duration} min</span>
                      </div>
                      <a
                        href="#booking"
                        className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:gap-2.5"
                      >
                        Book
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {loading && (
          <p className="mt-8 text-center text-sm text-soft-gray">
            Loading services…
          </p>
        )}
      </div>
    </section>
  );
}
