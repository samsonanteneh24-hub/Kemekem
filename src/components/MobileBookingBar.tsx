import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Calendar } from "lucide-react";

export default function MobileBookingBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Show after scrolling past the hero, hide when near footer/booking
      setVisible(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
          className="lg:hidden fixed bottom-0 left-0 right-0 z-30"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="mx-3 mb-3 rounded-2xl glass-strong shadow-2xl shadow-black/50">
            <div className="grid grid-cols-2 divide-x divide-white/10">
              <a
                href="tel:+12125550182"
                className="flex items-center justify-center gap-2 py-3.5 text-soft-white active:bg-white/5 transition-colors rounded-l-2xl"
              >
                <Phone className="h-4 w-4 text-gold" />
                <span className="text-sm font-medium">Call</span>
              </a>
              <a
                href="#booking"
                className="flex items-center justify-center gap-2 py-3.5 gold-bg-gradient text-matte-black rounded-r-2xl"
              >
                <Calendar className="h-4 w-4" strokeWidth={2.5} />
                <span className="text-sm font-semibold">Book</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
