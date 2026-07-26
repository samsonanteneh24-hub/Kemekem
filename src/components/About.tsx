import { motion } from "framer-motion";
import { Award, Shield, Heart, Sparkles, Quote } from "lucide-react";
import { OWNER } from "../api/api";
import { KemisAccent } from "./EthiopianMotif";

const promises = [
  {
    icon: Award,
    title: "Master Craftsmanship",
  },
  {
    icon: Shield,
    title: "Immaculate Hygiene",
  },
  {
    icon: Heart,
    title: "Personal Attention",
  },
  {
    icon: Sparkles,
    title: "Premium Products",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Owner spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl glass-strong overflow-hidden"
        >
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[460px] overflow-hidden">
              <img
                src={OWNER.photoUrl}
                alt={OWNER.name}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/30 to-transparent md:bg-gradient-to-r" />
              <div className="absolute bottom-5 left-5 right-5 md:hidden">
                <p className="text-[10px] uppercase tracking-widest text-gold">
                  {OWNER.title}
                </p>
                <p className="font-serif text-3xl text-soft-white mt-1">
                  {OWNER.name}
                </p>
              </div>
            </div>
            <div className="p-7 sm:p-10 lg:p-14 flex flex-col justify-center">
              <KemisAccent className="mb-5" />
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-soft-white leading-[1.1]">
                One barber.
                <br />
                <span className="gold-gradient italic">One obsession.</span>
              </h2>
              <p className="mt-6 text-soft-gray leading-relaxed text-base sm:text-lg">
                {OWNER.bio}
              </p>
              <p className="mt-3 text-soft-gray leading-relaxed">
                After a decade of cutting in some of the city's most
                respected studios, {OWNER.name} opened the studio with a
                simple idea: do fewer things, but do them perfectly.
              </p>

              {/* Promises row */}
              <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {promises.map((p) => (
                  <div
                    key={p.title}
                    className="flex flex-col items-start gap-1.5"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg gold-bg-gradient">
                      <p.icon
                        className="h-3.5 w-3.5 text-matte-black"
                        strokeWidth={2.5}
                      />
                    </div>
                    <p className="text-[11px] sm:text-xs text-soft-white font-medium leading-tight">
                      {p.title}
                    </p>
                  </div>
                ))}
              </div>

              {/* Quote */}
              <div className="mt-7 flex items-start gap-3 rounded-2xl bg-white/[0.03] border border-gold/15 p-4 sm:p-5">
                <Quote className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-soft-white italic">
                  "When you book {OWNER.name}, you get me. Every cut, every
                  shave, every time."
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
