import { motion } from "framer-motion";
import { ArrowRight, Calendar, Star } from "lucide-react";
import { OWNER } from "../api/api";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden flex items-center pt-24 pb-16 sm:pt-24 sm:pb-20"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1920&h=1080&fit=crop&q=80"
          alt="Kemekem Barbershop interior"
          className="h-full w-full object-cover scale-105"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-matte-black via-matte-black/85 to-matte-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/30 to-matte-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,161,74,0.18),transparent_60%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 mb-5 sm:mb-8"
        >
          <Star className="h-3 w-3 fill-gold text-gold" />
          <span className="text-[10px] sm:text-xs font-medium tracking-[0.2em] uppercase text-soft-white/90">
            One Barber · One Chair · One Promise
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-[2.75rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight text-balance"
        >
          Cut by <span className="gold-gradient italic">{OWNER.name}.</span>
          <br />
          <span className="text-soft-white">Always by him.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-5 sm:mt-7 text-base sm:text-lg md:text-xl text-soft-gray leading-relaxed max-w-xl"
        >
          A private barbershop where every cut, shave, and conversation is
          delivered personally by the owner. No rotating staff — just a
          decade of craft, focused on you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <a
            href="#booking"
            className="group inline-flex items-center justify-center gap-2.5 rounded-full gold-bg-gradient px-7 sm:px-8 py-3.5 sm:py-4 text-sm font-semibold text-matte-black shadow-xl shadow-gold/20 transition-all duration-300 hover:shadow-gold/40 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <Calendar className="h-4 w-4" strokeWidth={2.5} />
            <span>Book an Appointment</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              strokeWidth={2.5}
            />
          </a>
          <a
            href="#services"
            className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-soft-white/15 bg-white/5 backdrop-blur px-7 sm:px-8 py-3.5 sm:py-4 text-sm font-semibold text-soft-white transition-all duration-300 hover:border-gold/60 hover:bg-white/10 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span>View Services</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
