import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  Clock,
  Check,
  ChevronRight,
  ChevronLeft,
  User,
  Scissors,
  Phone,
  Mail,
  MessageSquare,
  Loader2,
  Sparkles,
  ShieldCheck,
  CreditCard,
  MapPin,
  PartyPopper,
  CalendarDays,
  Sun,
  Sunset,
  Moon,
  Droplets,
  Flame,
  Smile,
  Palette,
  Coffee,
} from "lucide-react";
import { api, BookingRequest, OWNER } from "../api/api";
import { useServices, useAvailableSlots } from "../api/useData";

const STEPS = [
  { id: 1, label: "Service" },
  { id: 2, label: "Date & Time" },
  { id: 3, label: "Your Details" },
];

// Group times of day for a more scannable grid
const TIME_PERIODS = [
  { id: "morning", label: "Morning", icon: Sun, from: "06:00", to: "11:59" },
  { id: "afternoon", label: "Afternoon", icon: Sunset, from: "12:00", to: "16:59" },
  { id: "evening", label: "Evening", icon: Moon, from: "17:00", to: "21:00" },
];

function getPeriod(time: string) {
  return TIME_PERIODS.find((p) => time >= p.from && time <= p.to) || TIME_PERIODS[1];
}

function formatDateLong(date: string) {
  if (!date) return "—";
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function formatDateShort(date: string) {
  if (!date) return "—";
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export default function Booking() {
  const { data: services } = useServices();

  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<{ code?: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { data: slots, loading: slotsLoading } = useAvailableSlots(date);

  // Calendar month navigation
  const today = useMemo(() => new Date(), []);
  const [viewMonth, setViewMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const selectedService = services.find((s) => s.id === serviceId);

  const canNextFromStep = (s: number) => {
    if (s === 1) return !!serviceId;
    if (s === 2) return !!date && !!time;
    if (s === 3) return name.trim() && phone.trim() && email.trim();
    return false;
  };

  const handleSubmit = async () => {
    if (!canNextFromStep(3)) return;
    setSubmitting(true);
    setError(null);
    try {
      const payload: BookingRequest = {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        serviceId,
        barberId: OWNER.id,
        date,
        time,
        notes: notes.trim() || undefined,
      };
      const res = await api.createBooking(payload);
      setSuccess({ code: res.confirmationCode });
      setTimeout(() => {
        document
          .getElementById("booking")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    } catch (e: any) {
      setError(e?.message || "Could not complete booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setStep(1);
    setServiceId("");
    setDate("");
    setTime("");
    setName("");
    setPhone("");
    setEmail("");
    setNotes("");
    setTouched({});
    setSuccess(null);
    setError(null);
  };

  useEffect(() => {
    setTime("");
  }, [date]);

  // Success state
  if (success) {
    return <SuccessCard email={email} code={success.code} service={selectedService} date={date} time={time} onReset={reset} />;
  }

  const progress = (step / STEPS.length) * 100;

  return (
    <section
      id="booking"
      className="relative py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px divider-gold" />
      <div className="absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-gold/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 mb-5"
          >
            <CalendarDays className="h-3.5 w-3.5 text-gold" />
            <span className="text-[10px] sm:text-xs font-medium tracking-[0.18em] sm:tracking-[0.2em] uppercase text-soft-white/90">
              Reserve Your Seat
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-6xl text-soft-white leading-[1.05]"
          >
            Book a session
            <br />
            <span className="gold-gradient italic">with {OWNER.name}.</span>
          </motion.h2>
          <p className="mt-4 sm:mt-5 text-soft-gray text-sm sm:text-base">
            Three quick steps. We'll confirm by email within the hour.
          </p>
        </div>

        {/* Modern stepper — progress bar + dots */}
        <div className="mt-10 sm:mt-12 max-w-xl mx-auto">
          <div className="flex items-center justify-between mb-2.5">
            {STEPS.map((s) => (
              <button
                key={s.id}
                onClick={() => (canNextFromStep(s.id) || s.id < step) && setStep(s.id)}
                className={`flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-widest transition-colors ${
                  step >= s.id ? "text-soft-white" : "text-soft-gray"
                }`}
              >
                <span
                  className={`flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full text-[11px] font-semibold transition-all ${
                    step > s.id
                      ? "gold-bg-gradient text-matte-black shadow-lg shadow-gold/30"
                      : step === s.id
                      ? "bg-gold/20 text-gold ring-2 ring-gold/50"
                      : "bg-white/5 text-soft-gray"
                  }`}
                >
                  {step > s.id ? <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={3} /> : s.id}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
              </button>
            ))}
          </div>
          <div className="relative h-1 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 gold-bg-gradient rounded-full"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Two-panel layout */}
        <div className="mt-10 sm:mt-12 grid lg:grid-cols-12 gap-5 lg:gap-6">
          {/* LEFT: Step content */}
          <div className="lg:col-span-8">
            <div className="relative rounded-3xl glass-strong overflow-hidden">
              {/* Top gold accent line */}
              <div className="absolute top-0 left-0 right-0 h-px gold-bg-gradient opacity-50" />

              <div className="p-5 sm:p-8 lg:p-10 min-h-[520px] flex flex-col">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <Step1Service
                      key="step1"
                      services={services}
                      serviceId={serviceId}
                      onSelect={setServiceId}
                    />
                  )}
                  {step === 2 && (
                    <Step2DateTime
                      key="step2"
                      viewMonth={viewMonth}
                      setViewMonth={setViewMonth}
                      today={today}
                      date={date}
                      onSelectDate={setDate}
                      slots={slots}
                      slotsLoading={slotsLoading}
                      time={time}
                      onSelectTime={setTime}
                    />
                  )}
                  {step === 3 && (
                    <Step3Details
                      key="step3"
                      name={name}
                      setName={setName}
                      phone={phone}
                      setPhone={setPhone}
                      email={email}
                      setEmail={setEmail}
                      notes={notes}
                      setNotes={setNotes}
                      touched={touched}
                      setTouched={setTouched}
                    />
                  )}
                </AnimatePresence>

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 text-sm text-red-300 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3"
                  >
                    {error}
                  </motion.p>
                )}

                {/* Actions */}
                <div className="mt-auto pt-8 sm:pt-10 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                    disabled={step === 1}
                    className="group inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-4 sm:px-5 py-2.5 text-sm font-medium text-soft-white border border-white/10 hover:border-white/30 hover:bg-white/[0.04] disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-white/10 disabled:hover:bg-transparent transition-all"
                  >
                    <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                    <span className="hidden sm:inline">Back</span>
                  </button>
                  {step < STEPS.length ? (
                    <button
                      onClick={() =>
                        canNextFromStep(step) && setStep((s) => s + 1)
                      }
                      disabled={!canNextFromStep(step)}
                      className="group inline-flex items-center gap-2 rounded-full gold-bg-gradient px-6 sm:px-7 py-3 text-sm font-semibold text-matte-black disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-gold/30 transition-all active:scale-[0.98]"
                    >
                      <span>Continue</span>
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      disabled={!canNextFromStep(3) || submitting}
                      className="group inline-flex items-center gap-2 rounded-full gold-bg-gradient px-6 sm:px-7 py-3 text-sm font-semibold text-matte-black disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-gold/30 transition-all active:scale-[0.98]"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Booking…
                        </>
                      ) : (
                        <>
                          Confirm Booking
                          <Check className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Live summary */}
          <div className="lg:col-span-4">
            <SummaryPanel
              service={selectedService}
              date={date}
              time={time}
            />
          </div>
        </div>
      </div>

      {/* Mobile sticky summary bar */}
      <MobileSummary
        serviceName={selectedService?.name}
        servicePrice={selectedService?.price}
        date={date}
        time={time}
        step={step}
      />
    </section>
  );
}

/* -------------------------- Step 1: Service -------------------------- */

function Step1Service({
  services,
  serviceId,
  onSelect,
}: {
  services: any[];
  serviceId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35 }}
    >
      <div className="mb-5 sm:mb-7">
        <h3 className="font-serif text-2xl sm:text-3xl text-soft-white">
          Choose your service
        </h3>
        <p className="text-sm text-soft-gray mt-1">
          What can {OWNER.name} do for you today?
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {services.map((s, i) => {
          const iconName = s.icon || "Scissors";
          const Icon: any =
            iconName === "Scissors"
              ? Scissors
              : iconName === "Sparkles"
              ? Sparkles
              : iconName === "Droplets"
              ? Droplets
              : iconName === "Flame"
              ? Flame
              : iconName === "Smile"
              ? Smile
              : iconName === "Palette"
              ? Palette
              : iconName === "Coffee"
              ? Coffee
              : Scissors;
          const isSelected = serviceId === s.id;
          return (
            <motion.button
              key={s.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.3 }}
              onClick={() => onSelect(s.id)}
              className={`group relative text-left rounded-2xl border p-4 sm:p-5 transition-all active:scale-[0.98] overflow-hidden ${
                isSelected
                  ? "border-gold bg-gradient-to-br from-gold/15 to-gold/5"
                  : "border-white/10 hover:border-white/25 bg-white/[0.02] hover:bg-white/[0.04]"
              }`}
            >
              {/* Selection glow */}
              {isSelected && (
                <motion.div
                  layoutId="service-glow"
                  className="absolute -inset-px rounded-2xl gold-bg-gradient opacity-20 pointer-events-none"
                  transition={{ duration: 0.3 }}
                />
              )}

              <div className="relative flex items-start gap-3.5">
                <div
                  className={`flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl transition-all flex-shrink-0 ${
                    isSelected
                      ? "gold-bg-gradient shadow-lg shadow-gold/30"
                      : "bg-white/5 group-hover:bg-white/10"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 sm:h-5.5 sm:w-5.5 ${
                      isSelected ? "text-matte-black" : "text-soft-white"
                    }`}
                    strokeWidth={2.2}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-serif text-base sm:text-lg text-soft-white leading-tight">
                      {s.name}
                    </p>
                    <motion.div
                      animate={{
                        scale: isSelected ? 1 : 0,
                        opacity: isSelected ? 1 : 0,
                      }}
                      className="flex h-5 w-5 items-center justify-center rounded-full gold-bg-gradient flex-shrink-0 mt-0.5"
                    >
                      <Check className="h-3 w-3 text-matte-black" strokeWidth={3} />
                    </motion.div>
                  </div>
                  <p className="text-[11px] sm:text-xs text-soft-gray mt-1 line-clamp-2 leading-relaxed">
                    {s.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-soft-gray">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {s.duration}m
                      </span>
                    </div>
                    <p className="font-serif text-lg sm:text-xl text-gold">
                      ${s.price}
                    </p>
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

/* -------------------------- Step 2: Date & Time -------------------------- */

function Step2DateTime({
  viewMonth,
  setViewMonth,
  today,
  date,
  onSelectDate,
  slots,
  slotsLoading,
  time,
  onSelectTime,
}: {
  viewMonth: Date;
  setViewMonth: (d: Date) => void;
  today: Date;
  date: string;
  onSelectDate: (d: string) => void;
  slots: { time: string; available: boolean }[];
  slotsLoading: boolean;
  time: string;
  onSelectTime: (t: string) => void;
}) {
  // Build calendar grid for current viewMonth
  const calendarDays = useMemo(() => {
    const first = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1);
    const last = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0);
    const startDay = first.getDay(); // 0=Sun
    const totalDays = last.getDate();
    const days: { date: Date; inMonth: boolean; isToday: boolean; isPast: boolean; disabled: boolean; iso: string }[] = [];

    // Leading days
    for (let i = 0; i < startDay; i++) {
      const d = new Date(first);
      d.setDate(d.getDate() - (startDay - i));
      days.push({
        date: d,
        inMonth: false,
        isToday: false,
        isPast: d < new Date(today.getFullYear(), today.getMonth(), today.getDate()),
        disabled: true,
        iso: d.toISOString().slice(0, 10),
      });
    }
    // Month days
    for (let i = 1; i <= totalDays; i++) {
      const d = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), i);
      const isToday = d.toDateString() === today.toDateString();
      const isPast = d < new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const isMonday = d.getDay() === 1;
      days.push({
        date: d,
        inMonth: true,
        isToday,
        isPast,
        disabled: isPast || isMonday,
        iso: d.toISOString().slice(0, 10),
      });
    }
    // Trailing days
    while (days.length % 7 !== 0) {
      const lastDay = days[days.length - 1].date;
      const d = new Date(lastDay);
      d.setDate(d.getDate() + 1);
      days.push({
        date: d,
        inMonth: false,
        isToday: false,
        isPast: false,
        disabled: true,
        iso: d.toISOString().slice(0, 10),
      });
    }
    return days;
  }, [viewMonth, today]);

  const isPrevDisabled =
    viewMonth.getFullYear() === today.getFullYear() &&
    viewMonth.getMonth() === today.getMonth();

  // Group available slots by period
  const slotsByPeriod = useMemo(() => {
    const groups: Record<string, { time: string; available: boolean }[]> = {
      morning: [],
      afternoon: [],
      evening: [],
    };
    slots.forEach((s) => {
      const p = getPeriod(s.time);
      groups[p.id].push(s);
    });
    return groups;
  }, [slots]);

  const hasAnyAvailable = slots.some((s) => s.available);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35 }}
    >
      <div className="mb-5 sm:mb-7">
        <h3 className="font-serif text-2xl sm:text-3xl text-soft-white">
          Pick a date & time
        </h3>
        <p className="text-sm text-soft-gray mt-1">
          Mondays are {OWNER.name}'s day off.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-5 lg:gap-6">
        {/* Calendar */}
        <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-4 sm:p-5">
          {/* Month nav */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => {
                if (isPrevDisabled) return;
                setViewMonth(
                  new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1)
                );
              }}
              disabled={isPrevDisabled}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous month"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <h4 className="font-serif text-lg sm:text-xl text-soft-white">
              {viewMonth.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </h4>
            <button
              onClick={() =>
                setViewMonth(
                  new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1)
                )
              }
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              aria-label="Next month"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <div
                key={i}
                className="text-center text-[10px] uppercase tracking-widest text-soft-gray/60 py-1"
              >
                {d}
              </div>
            ))}
          </div>

          {/* Day cells */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((d, i) => {
              const isSelected = date === d.iso;
              return (
                <button
                  key={i}
                  onClick={() => !d.disabled && onSelectDate(d.iso)}
                  disabled={d.disabled}
                  className={`relative aspect-square flex items-center justify-center rounded-xl text-sm font-medium transition-all ${
                    d.disabled
                      ? "text-soft-gray/20 cursor-not-allowed"
                      : isSelected
                      ? "text-matte-black"
                      : d.inMonth
                      ? "text-soft-white hover:bg-white/10 active:scale-95"
                      : "text-soft-gray/30 hover:bg-white/5"
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="selected-day"
                      className="absolute inset-1 gold-bg-gradient rounded-lg"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      d.isToday && !isSelected ? "text-gold font-bold" : ""
                    }`}
                  >
                    {d.date.getDate()}
                  </span>
                  {d.isToday && !isSelected && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-4 text-[10px] uppercase tracking-widest text-soft-gray">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              Today
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-sm gold-bg-gradient" />
              Selected
            </span>
          </div>
        </div>

        {/* Time slots */}
        <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-serif text-lg text-soft-white">
              {date ? formatDateShort(date) : "Available Times"}
            </h4>
            {date && (
              <span className="text-[10px] uppercase tracking-widest text-soft-gray">
                {OWNER.name}'s hours
              </span>
            )}
          </div>

          {!date ? (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center rounded-xl border border-dashed border-white/10 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 mb-3">
                <Calendar className="h-5 w-5 text-soft-gray" />
              </div>
              <p className="text-sm text-soft-gray">
                Choose a date to see
                <br />
                available times
              </p>
            </div>
          ) : slotsLoading ? (
            <div className="h-full min-h-[260px] flex items-center justify-center">
              <Loader2 className="h-6 w-6 text-gold animate-spin" />
            </div>
          ) : !hasAnyAvailable ? (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center rounded-xl border border-dashed border-white/10 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 mb-3">
                <Clock className="h-5 w-5 text-soft-gray" />
              </div>
              <p className="text-sm text-soft-gray">
                No availability on this day
                <br />
                <span className="text-xs">Try another date</span>
              </p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[300px] overflow-y-auto no-scrollbar pr-1">
              {TIME_PERIODS.map((period) => {
                const periodSlots = slotsByPeriod[period.id];
                if (periodSlots.length === 0) return null;
                const PeriodIcon = period.icon;
                return (
                  <div key={period.id}>
                    <div className="flex items-center gap-2 mb-2.5">
                      <PeriodIcon className="h-3.5 w-3.5 text-gold" />
                      <span className="text-[10px] uppercase tracking-widest text-soft-gray font-semibold">
                        {period.label}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {periodSlots.map((slot) => {
                        const isSelected = time === slot.time;
                        return (
                          <button
                            key={slot.time}
                            onClick={() => slot.available && onSelectTime(slot.time)}
                            disabled={!slot.available}
                            className={`relative py-2.5 rounded-xl text-sm font-medium border transition-all active:scale-95 overflow-hidden ${
                              isSelected
                                ? "border-gold text-matte-black"
                                : slot.available
                                ? "border-white/10 text-soft-white hover:border-gold/50 hover:bg-white/[0.04]"
                                : "border-white/5 text-soft-gray/30 cursor-not-allowed line-through"
                            }`}
                          >
                            {isSelected && (
                              <motion.div
                                layoutId="selected-time"
                                className="absolute inset-0 gold-bg-gradient"
                                transition={{
                                  type: "spring",
                                  stiffness: 300,
                                  damping: 30,
                                }}
                              />
                            )}
                            <span className="relative z-10">{slot.time}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* -------------------------- Step 3: Details -------------------------- */

function Step3Details({
  name,
  setName,
  phone,
  setPhone,
  email,
  setEmail,
  notes,
  setNotes,
  touched,
  setTouched,
}: {
  name: string;
  setName: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  notes: string;
  setNotes: (v: string) => void;
  touched: Record<string, boolean>;
  setTouched: (t: Record<string, boolean>) => void;
}) {
  const showNameError = touched.name && !name.trim();
  const showPhoneError = touched.phone && !phone.trim();
  const showEmailError = touched.email && !email.trim();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35 }}
    >
      <div className="mb-5 sm:mb-7">
        <h3 className="font-serif text-2xl sm:text-3xl text-soft-white">
          Your details
        </h3>
        <p className="text-sm text-soft-gray mt-1">
          We'll only use these to confirm your visit.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
        <FormField
          label="Full Name"
          icon={User}
          type="text"
          value={name}
          onChange={setName}
          onBlur={() => setTouched({ ...touched, name: true })}
          placeholder="John Doe"
          autoComplete="name"
          error={showNameError ? "Please enter your name" : undefined}
          fullWidth
        />
        <FormField
          label="Phone"
          icon={Phone}
          type="tel"
          value={phone}
          onChange={setPhone}
          onBlur={() => setTouched({ ...touched, phone: true })}
          placeholder="+1 (555) 123-4567"
          autoComplete="tel"
          error={showPhoneError ? "Please enter your phone" : undefined}
        />
        <FormField
          label="Email"
          icon={Mail}
          type="email"
          value={email}
          onChange={setEmail}
          onBlur={() => setTouched({ ...touched, email: true })}
          placeholder="you@example.com"
          autoComplete="email"
          error={showEmailError ? "Please enter your email" : undefined}
        />
        <div className="sm:col-span-2">
          <FormField
            label="Notes (optional)"
            icon={MessageSquare}
            value={notes}
            onChange={setNotes}
            placeholder="Any preferences or requests for your barber?"
            multiline
          />
        </div>
      </div>

      {/* Trust badge */}
      <div className="mt-6 flex items-start gap-3 rounded-2xl bg-white/[0.03] border border-white/5 p-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full gold-bg-gradient flex-shrink-0">
          <ShieldCheck className="h-4 w-4 text-matte-black" strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-sm text-soft-white font-medium">Instant confirmation</p>
          <p className="text-xs text-soft-gray mt-0.5 leading-relaxed">
            Free cancellation up to 24 hours before your visit. We'll send a
            reminder the day before.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* -------------------------- Form field -------------------------- */

function FormField({
  label,
  icon: Icon,
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  error,
  multiline,
  fullWidth,
}: {
  label: string;
  icon: any;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  autoComplete?: string;
  error?: string;
  multiline?: boolean;
  fullWidth?: boolean;
}) {
  return (
    <div className={fullWidth ? "sm:col-span-2" : ""}>
      <label className="block text-[10px] sm:text-xs uppercase tracking-widest text-soft-gray mb-1.5">
        {label}
      </label>
      <div
        className={`relative rounded-xl bg-white/[0.04] border transition-all ${
          error
            ? "border-red-500/40"
            : "border-white/10 focus-within:border-gold/60 focus-within:bg-white/[0.06]"
        }`}
      >
        {Icon && (
          <Icon
            className={`absolute left-3.5 h-4 w-4 ${
              error ? "text-red-400" : "text-soft-gray"
            } ${multiline ? "top-3.5" : "top-1/2 -translate-y-1/2"} pointer-events-none`}
          />
        )}
        {multiline ? (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            placeholder={placeholder}
            rows={3}
            className="w-full bg-transparent pl-10 pr-4 py-3 text-base text-soft-white placeholder-soft-gray/40 focus:outline-none resize-none"
          />
        ) : (
          <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            placeholder={placeholder}
            autoComplete={autoComplete}
            className="w-full bg-transparent pl-10 pr-4 py-3 text-base text-soft-white placeholder-soft-gray/40 focus:outline-none"
          />
        )}
      </div>
      {error && (
        <p className="text-xs text-red-400 mt-1.5 ml-1">{error}</p>
      )}
    </div>
  );
}

/* -------------------------- Summary Panel -------------------------- */

function SummaryPanel({
  service,
  date,
  time,
}: {
  service: any;
  date: string;
  time: string;
}) {
  const completion = [
    !!service,
    !!date && !!time,
    true, // step 3 is always "complete enough" to show
  ];
  const filledCount = completion.filter(Boolean).length;

  return (
    <div className="sticky top-28">
      <div className="relative rounded-3xl overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 gold-bg-gradient opacity-[0.04]" />
        <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-gold/20 blur-3xl" />

        <div className="relative rounded-3xl glass-strong p-6 lg:p-7">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold font-semibold">
              Your Appointment
            </p>
            <div className="flex items-center gap-1">
              {completion.map((done, i) => (
                <motion.div
                  key={i}
                  className={`h-1 w-4 rounded-full transition-colors ${
                    done ? "gold-bg-gradient" : "bg-white/10"
                  }`}
                  animate={{ scale: done ? 1 : 0.9 }}
                />
              ))}
            </div>
          </div>

          {/* Owner */}
          <div className="flex items-center gap-3 pb-5 mb-5 border-b border-white/10">
            <div className="relative">
              <img
                src={OWNER.photoUrl}
                alt={OWNER.name}
                className="h-12 w-12 rounded-2xl object-cover ring-2 ring-gold/30"
              />
              <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 rounded-full bg-green-500 ring-2 ring-matte-black">
                <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75" />
              </span>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-gold">
                Your barber
              </p>
              <p className="font-serif text-lg text-soft-white leading-tight">
                {OWNER.name}
              </p>
            </div>
          </div>

          {/* Rows */}
          <div className="space-y-3.5">
            <SummaryRow
              icon={Scissors}
              label="Service"
              value={service?.name || "Not selected"}
              sub={service ? `$${service.price} · ${service.duration} min` : ""}
              filled={!!service}
            />
            <SummaryRow
              icon={Calendar}
              label="Date"
              value={date ? formatDateLong(date) : "Not selected"}
              filled={!!date}
            />
            <SummaryRow
              icon={Clock}
              label="Time"
              value={time || "Not selected"}
              filled={!!time}
            />
            <SummaryRow
              icon={MapPin}
              label="Location"
              value="Bole Road, Addis Ababa"
              filled
              muted
            />
          </div>

          {/* Total */}
          <div className="mt-6 pt-5 border-t border-white/10">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] uppercase tracking-widest text-soft-gray">
                Estimated Total
              </span>
              <motion.span
                key={service?.price ?? 0}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                className="font-serif text-3xl text-soft-white"
              >
                ${service?.price ?? 0}
              </motion.span>
            </div>
            <p className="text-[10px] text-soft-gray leading-relaxed">
              Pay in studio. Free cancellation up to 24h before.
            </p>
          </div>

          {/* Progress hint */}
          <div className="mt-5 rounded-xl bg-white/[0.03] border border-white/5 p-3 flex items-center gap-2.5">
            <CreditCard className="h-3.5 w-3.5 text-gold flex-shrink-0" />
            <p className="text-[11px] text-soft-gray leading-relaxed">
              {filledCount === 3
                ? "Ready to confirm your booking"
                : `${3 - filledCount} step${3 - filledCount > 1 ? "s" : ""} left to complete`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({
  icon: Icon,
  label,
  value,
  sub,
  filled,
  muted,
}: {
  icon: any;
  label: string;
  value: string;
  sub?: string;
  filled: boolean;
  muted?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <motion.div
        animate={{
          backgroundColor: filled ? "rgba(200, 161, 74, 0.15)" : "rgba(255, 255, 255, 0.04)",
          borderColor: filled ? "rgba(200, 161, 74, 0.3)" : "rgba(255, 255, 255, 0.05)",
        }}
        className={`flex h-9 w-9 items-center justify-center rounded-lg border flex-shrink-0`}
      >
        <Icon
          className={`h-4 w-4 ${filled ? "text-gold" : "text-soft-gray"}`}
          strokeWidth={2}
        />
      </motion.div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] uppercase tracking-widest text-soft-gray">
          {label}
        </p>
        <p
          className={`text-sm font-medium truncate transition-colors ${
            muted ? "text-soft-gray" : filled ? "text-soft-white" : "text-soft-gray/60"
          }`}
        >
          {value}
        </p>
        {sub && <p className="text-[11px] text-gold/80 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

/* -------------------------- Mobile Summary -------------------------- */

function MobileSummary({
  serviceName,
  servicePrice,
  date,
  time,
  step,
}: {
  serviceName?: string;
  servicePrice?: number;
  date?: string;
  time?: string;
  step: number;
}) {
  if (!serviceName) return null;

  let detail = "—";
  if (step === 1) detail = `${serviceName} · $${servicePrice}`;
  else if (step === 2 && date && time) {
    detail = `${formatDateShort(date)} · ${time}`;
  } else if (step === 2 && date) {
    detail = "Pick a time slot";
  } else if (step === 3) {
    detail = "Reviewing your details";
  }

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
      className="lg:hidden fixed bottom-4 left-4 right-4 z-30"
    >
      <div className="glass-strong rounded-2xl px-4 py-3 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl gold-bg-gradient flex-shrink-0">
            <Sparkles className="h-4 w-4 text-matte-black" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <p className="text-[9px] uppercase tracking-widest text-soft-gray">
              Booking
            </p>
            <p className="text-sm text-soft-white font-medium truncate">
              {detail}
            </p>
          </div>
        </div>
        <p className="font-serif text-xl text-gold flex-shrink-0">${servicePrice}</p>
      </div>
    </motion.div>
  );
}

/* -------------------------- Success Card -------------------------- */

function SuccessCard({
  email,
  code,
  service,
  date,
  time,
  onReset,
}: {
  email: string;
  code?: string;
  service: any;
  date: string;
  time: string;
  onReset: () => void;
}) {
  return (
    <section id="booking" className="relative py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative rounded-3xl glass-strong p-8 sm:p-12 lg:p-14 text-center overflow-hidden"
        >
          <div className="absolute -inset-1 gold-bg-gradient opacity-10 blur-2xl" />

          <div className="relative">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mx-auto flex h-20 w-20 items-center justify-center rounded-full gold-bg-gradient shadow-2xl shadow-gold/30"
            >
              <PartyPopper className="h-9 w-9 text-matte-black" strokeWidth={2.2} />
            </motion.div>
            <h3 className="mt-7 font-serif text-3xl sm:text-4xl text-soft-white">
              You're booked in
            </h3>
            <p className="mt-3 text-soft-gray text-sm sm:text-base">
              We've emailed{" "}
              <span className="text-soft-white break-all">{email}</span> with
              your confirmation.
            </p>
            {code && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-7 inline-flex flex-col items-center rounded-2xl border border-gold/30 bg-gold/5 px-7 py-4 sm:px-8 sm:py-5"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-gold">
                  Confirmation
                </span>
                <span className="mt-1 font-serif text-2xl sm:text-3xl text-soft-white tracking-wider">
                  {code}
                </span>
              </motion.div>
            )}
            <div className="mt-7 text-sm text-soft-gray space-y-1">
              <p className="text-soft-white font-medium">
                {service?.name}
              </p>
              <p>
                {date ? formatDateLong(date) : ""} at {time}
              </p>
              <p>with {OWNER.name}</p>
            </div>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={onReset}
                className="inline-flex items-center gap-2 rounded-full gold-bg-gradient px-6 py-3 text-sm font-semibold text-matte-black w-full sm:w-auto justify-center hover:shadow-lg hover:shadow-gold/30 transition-all"
              >
                Book another visit
              </button>
              <a
                href="#home"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-soft-white w-full sm:w-auto justify-center hover:border-gold/50 transition-colors"
              >
                Back to home
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
