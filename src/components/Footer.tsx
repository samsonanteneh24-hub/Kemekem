import { Scissors, ArrowRight, AtSign, Globe, Send, MapPin, Phone, Mail } from "lucide-react";
import { BRAND, OWNER } from "../api/api";

const links = {
  Navigate: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Studio", href: "#team" },
    { label: "Gallery", href: "#gallery" },
  ],
  Book: [
    { label: "Book Online", href: "#booking" },
    { label: "Contact", href: "#contact" },
    { label: "Gift Cards", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-matte-black">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 gold-bg-gradient blur-md opacity-40 group-hover:opacity-70 transition-opacity" />
                <div className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl gold-bg-gradient">
                  <Scissors className="h-4 w-4 sm:h-5 sm:w-5 text-matte-black" strokeWidth={2.5} />
                </div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-soft-white">
                  {BRAND}
                </span>
                <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-gold mt-1">
                  Barbershop · Est. 2014
                </span>
                <span className="font-ethiopic text-[10px] sm:text-xs normal-case tracking-normal text-soft-gray mt-1">
                  ኬሜኬም ፀጉር ቤት
                </span>
              </div>
            </a>
            <p className="mt-5 sm:mt-6 text-soft-gray leading-relaxed text-sm max-w-md">
              A private barbershop owned and operated by {OWNER.name}. One
              chair, one barber, and a decade of craft focused entirely on
              you.
            </p>

            <div className="mt-6 sm:mt-7 space-y-2.5 sm:space-y-3">
              <FooterDetail icon={MapPin} text="Bole Road, Addis Ababa" />
              <FooterDetail icon={Phone} text="+251 91 234 5678" />
              <FooterDetail icon={Mail} text="hello@kemekem.et" />
            </div>

            <div className="mt-6 sm:mt-7 flex items-center gap-2">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl glass text-soft-white hover:text-gold hover:border-gold/50 transition-all"
              >
                <AtSign className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl glass text-soft-white hover:text-gold hover:border-gold/50 transition-all"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-xl glass text-soft-white hover:text-gold hover:border-gold/50 transition-all"
              >
                <Send className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Links + Hours */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            {Object.entries(links).map(([title, items]) => (
              <div key={title}>
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gold font-semibold">
                  {title}
                </p>
                <ul className="mt-4 sm:mt-5 space-y-2.5 sm:space-y-3">
                  {items.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-sm text-soft-gray hover:text-soft-white transition-colors inline-flex items-center gap-1.5 group"
                      >
                        <span className="h-px w-3 bg-gold opacity-0 group-hover:opacity-100 group-hover:w-5 transition-all" />
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Hours */}
          <div className="lg:col-span-3">
            <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gold font-semibold">
              Hours
            </p>
            <div className="mt-4 sm:mt-5 rounded-2xl glass p-4 space-y-2 text-sm text-soft-gray">
              <div className="flex justify-between gap-2">
                <span>Tue – Fri</span>
                <span className="text-soft-white">9:00 – 20:00</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Sat – Sun</span>
                <span className="text-soft-white">10:00 – 18:00</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Monday</span>
                <span className="text-soft-gray/60">Closed</span>
              </div>
            </div>
            <a
              href="#booking"
              className="group mt-5 inline-flex items-center gap-2 rounded-full gold-bg-gradient px-5 py-2.5 text-sm font-semibold text-matte-black w-full justify-center"
            >
              Book a Visit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[10px] sm:text-xs text-soft-gray text-center sm:text-left">
            © {new Date().getFullYear()} {BRAND} Barbershop. All rights reserved.
          </p>
          <div className="flex items-center gap-4 sm:gap-5 text-[10px] sm:text-xs text-soft-gray">
            <a href="#" className="hover:text-soft-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-soft-white transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterDetail({
  icon: Icon,
  text,
}: {
  icon: any;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 text-xs sm:text-sm text-soft-gray">
      <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-white/5 text-gold flex-shrink-0">
        <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
      </div>
      <span className="truncate">{text}</span>
    </div>
  );
}
