import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Scissors, Phone } from "lucide-react";
import { BRAND } from "../api/api";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#team" },
  { label: "Gallery", href: "#gallery" },
  { label: "Book", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = links.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY + 120 >= el.offsetTop) {
          setActive(sections[i]);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-2.5 sm:py-3" : "py-3.5 sm:py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between rounded-2xl px-3.5 sm:px-5 py-2.5 sm:py-3 transition-all duration-500 ${
              scrolled
                ? "glass-strong shadow-2xl shadow-black/40"
                : "bg-transparent"
            }`}
          >
            <a href="#home" className="flex items-center gap-2 sm:gap-2.5 group">
              <div className="relative">
                <div className="absolute inset-0 gold-bg-gradient blur-md opacity-40 group-hover:opacity-70 transition-opacity" />
                <div className="relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl gold-bg-gradient">
                  <Scissors className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-matte-black" strokeWidth={2.5} />
                </div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-base sm:text-lg font-semibold tracking-wide text-soft-white">
                  {BRAND}
                </span>
                <span className="text-[8px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-gold">
                  Barbershop
                </span>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors ${
                    active === l.href.replace("#", "")
                      ? "text-gold"
                      : "text-soft-white/80 hover:text-soft-white"
                  }`}
                >
                  {l.label}
                  {active === l.href.replace("#", "") && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-1/2 -translate-x-1/2 bottom-0 h-px w-6 gold-bg-gradient"
                    />
                  )}
                </a>
              ))}
            </nav>

            <div className="hidden lg:block">
              <a
                href="#booking"
                className="group relative inline-flex items-center gap-2 rounded-full gold-bg-gradient px-5 py-2.5 text-sm font-semibold text-matte-black transition-transform hover:scale-105 active:scale-100"
              >
                <span>Book Now</span>
                <span className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </a>
            </div>

            {/* Mobile: phone icon + menu */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href="tel:+12125550182"
                aria-label="Call"
                className="flex h-9 w-9 items-center justify-center rounded-xl glass text-soft-white"
              >
                <Phone className="h-4 w-4" />
              </a>
              <button
                onClick={() => setOpen((v) => !v)}
                className="flex h-10 w-10 items-center justify-center rounded-xl glass text-soft-white"
                aria-label="Toggle navigation"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-0 z-40 bg-matte-black/95 backdrop-blur-xl"
          >
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="h-full flex flex-col pt-24 pb-8 px-6"
            >
              <div className="flex-1 flex flex-col gap-1">
                {links.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.04 }}
                    className="group flex items-center justify-between py-4 border-b border-white/5 text-soft-white active:text-gold"
                  >
                    <span className="font-serif text-2xl">{l.label}</span>
                    <span className="text-gold opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  </motion.a>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="space-y-3"
              >
                <a
                  href="#booking"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 w-full rounded-2xl gold-bg-gradient py-4 text-base font-semibold text-matte-black"
                >
                  Book an Appointment
                </a>
                <a
                  href="tel:+12125550182"
                  className="flex items-center justify-center gap-2 w-full rounded-2xl border border-white/10 py-3.5 text-sm font-medium text-soft-white"
                >
                  <Phone className="h-4 w-4" /> Call the studio
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
