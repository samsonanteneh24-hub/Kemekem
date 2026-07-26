import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, AtSign, Globe, Send, ArrowRight } from "lucide-react";
import { OWNER } from "../api/api";

const details = [
  {
    icon: MapPin,
    label: "Visit",
    primary: "Bole Road, Friendship Heights",
    secondary: "Addis Ababa, Ethiopia",
  },
  {
    icon: Phone,
    label: "Call",
    primary: "+251 91 234 5678",
    secondary: "Tue – Sun, 9am – 7pm",
  },
  {
    icon: Mail,
    label: "Email",
    primary: "hello@kemekem.et",
    secondary: "We reply within 24 hours",
  },
  {
    icon: Clock,
    label: "Hours",
    primary: "Tue – Fri: 9:00 – 20:00",
    secondary: "Sat – Sun: 10:00 – 18:00",
  },
];

const socials = [
  { icon: AtSign, label: "@kemekem.barbershop" },
  { icon: Globe, label: "facebook.com/kemekem" },
  { icon: Send, label: "@kemekem" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 lg:py-32"
    >
      <div className="absolute top-0 left-0 right-0 h-px divider-gold" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-3"
          >
            Get in Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl text-soft-white leading-[1.1]"
          >
            Come say <span className="gold-gradient italic">hello.</span>
          </motion.h2>
        </div>

        {/* Info cards */}
        <div className="mt-12 sm:mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {details.map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="rounded-2xl glass p-5 sm:p-6 transition-all duration-300 hover:border-gold/40 hover:-translate-y-1"
            >
              <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl gold-bg-gradient mb-4">
                <d.icon className="h-4 w-4 sm:h-5 sm:w-5 text-matte-black" strokeWidth={2.5} />
              </div>
              <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gold">
                {d.label}
              </p>
              <p className="font-serif text-base sm:text-lg text-soft-white mt-1.5">
                {d.primary}
              </p>
              <p className="text-xs sm:text-sm text-soft-gray mt-1">
                {d.secondary}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Social row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-3xl glass-strong p-6 sm:p-8"
        >
          <div>
            <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gold">
              Follow along
            </p>
            <p className="font-serif text-xl sm:text-2xl text-soft-white mt-1">
              {OWNER.name}'s journal
            </p>
          </div>
          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full glass text-soft-white hover:text-gold hover:border-gold/50 transition-all"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <a
            href="#booking"
            className="group inline-flex items-center gap-2 rounded-full gold-bg-gradient px-6 py-2.5 text-sm font-semibold text-matte-black"
          >
            Book a Visit
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
