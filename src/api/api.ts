// =====================================================================
// Kemekem Barbershop — API service layer
// =====================================================================
// The frontend speaks to a backend through the `api` object below.
// Two backends are supported transparently:
//
//  1. "Local" backend (default) — a fully-functional in-browser backend
//     that persists services, barbers, time slots, and bookings to
//     localStorage. This makes the site 100% functional out-of-the-box.
//
//  2. "Remote" backend — a real Spring Boot REST API. To switch, set
//     VITE_API_BASE_URL=http://your-server:8080/api in a .env file.
//
// In both cases the request/response shapes are identical.
// =====================================================================

export const BACKEND_MODE: "local" | "remote" =
  ((import.meta as any).env?.VITE_API_MODE as "local" | "remote") ?? "local";

const REMOTE_URL =
  (import.meta as any).env?.VITE_API_BASE_URL ?? "http://localhost:8080/api";

// ---------- Types ----------

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // minutes
  price: number;
  icon?: string;
}

export interface Barber {
  id: string;
  name: string;
  title: string;
  bio: string;
  specialty: string;
  yearsOfExperience: number;
  photoUrl: string;
  socials?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
}

export interface TimeSlot {
  time: string; // HH:mm
  available: boolean;
}

export interface BookingRequest {
  name: string;
  phone: string;
  email: string;
  serviceId: string;
  barberId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  notes?: string;
}

export interface BookingResponse {
  id: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
  confirmationCode?: string;
}

// ---------- Remote backend (Spring Boot) ----------

async function remoteRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${REMOTE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

// ---------- Local backend (in-browser, persistent) ----------
// Implements the exact same contract as the Spring Boot backend.

const LS = {
  SERVICES: "kemekem.services",
  BARBERS: "kemekem.barbers",
  BOOKINGS: "kemekem.bookings",
  SEEDED: "kemekem.seeded.v2",
};

const ALL_TIMES = [
  "09:00",
  "09:45",
  "10:30",
  "11:15",
  "12:00",
  "13:00",
  "13:45",
  "14:30",
  "15:15",
  "16:00",
  "16:45",
  "17:30",
  "18:15",
];

const DEFAULT_SERVICES: Service[] = [
  {
    id: "svc-haircut",
    name: "Signature Haircut",
    description:
      "A precision cut tailored to your face shape and lifestyle, finished with a premium styling product.",
    duration: 45,
    price: 55,
    icon: "Scissors",
  },
  {
    id: "svc-beard",
    name: "Beard Trim & Shape",
    description:
      "Detailed beard sculpting with hot towel prep and conditioning oil for a sharp, defined look.",
    duration: 30,
    price: 35,
    icon: "Sparkles",
  },
  {
    id: "svc-wash",
    name: "Hair Wash & Scalp Massage",
    description:
      "Relaxing wash with a signature shampoo blend, finished with a soothing scalp massage.",
    duration: 25,
    price: 25,
    icon: "Droplets",
  },
  {
    id: "svc-shave",
    name: "Hot Towel Shave",
    description:
      "Classic straight-razor shave with steamed towels, rich lather and a cooling after-shave balm.",
    duration: 50,
    price: 60,
    icon: "Flame",
  },
  {
    id: "svc-kids",
    name: "Kids Haircut",
    description:
      "A patient, gentle experience for younger clients aged 12 and under.",
    duration: 30,
    price: 30,
    icon: "Smile",
  },
  {
    id: "svc-color",
    name: "Hair Coloring",
    description:
      "Custom color blending and grey coverage using premium, low-ammonia formulas.",
    duration: 75,
    price: 90,
    icon: "Palette",
  },
  {
    id: "svc-ceremony",
    name: "Buna Ritual Cut",
    description:
      "The full Ambachew experience: a signature cut paired with a traditional Ethiopian buna ceremony and frankincense hot towel prep.",
    duration: 90,
    price: 120,
    icon: "Coffee",
  },
];

const DEFAULT_BARBERS: Barber[] = [
  {
    id: "barb-ambachew",
    name: "Ambachew",
    title: "Owner & Master Barber",
    bio: "Founder of Kemekem Barbershop. Twelve years of apprenticeship, one obsession: the perfect cut. Ambachew personally takes every client, from a quick cleanup to the signature Hot Towel ritual.",
    specialty: "Classic Cuts, Hot Shaves & Personalized Style",
    yearsOfExperience: 12,
    photoUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop&crop=faces",
    socials: { instagram: "#", facebook: "#" },
  },
];

function delay<T>(value: T, ms = 150): Promise<T> {
  // Tiny delay to simulate a real network round-trip — feels like a real backend.
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function readLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLS<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

function ensureSeeded() {
  if (typeof window === "undefined") return;
  if (localStorage.getItem(LS.SEEDED)) return;
  writeLS(LS.SERVICES, DEFAULT_SERVICES);
  writeLS(LS.BARBERS, DEFAULT_BARBERS);
  writeLS(LS.BOOKINGS, []);
  localStorage.setItem(LS.SEEDED, "1");
}

function generateCode(): string {
  return "KMK-" + Math.random().toString(36).slice(2, 8).toUpperCase();
}

function isClosedDay(date: string): boolean {
  // Owner takes Mondays off (realistic for a solo barber).
  const d = new Date(date + "T00:00:00");
  return d.getDay() === 1;
}

function getLocalSlots(date: string): TimeSlot[] {
  ensureSeeded();
  if (!date) return [];
  if (isClosedDay(date)) {
    return ALL_TIMES.map((t) => ({ time: t, available: false }));
  }
  const bookings = readLS<any[]>(LS.BOOKINGS, []);
  const taken = new Set(
    bookings.filter((b) => b.date === date).map((b) => b.time)
  );
  // Deterministic "lunch break" + occasional busy slot for realism
  const seed = date.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return ALL_TIMES.map((t, i) => {
    if (t === "12:00" || t === "13:00") {
      return { time: t, available: false };
    }
    if (taken.has(t)) return { time: t, available: false };
    // Hide 1-2 random slots per day for variety
    if ((seed + i) % 7 === 0) return { time: t, available: false };
    return { time: t, available: true };
  });
}

// ---------- Public API ----------

export const api = {
  async getServices(): Promise<Service[]> {
    if (BACKEND_MODE === "remote") return remoteRequest<Service[]>("/services");
    ensureSeeded();
    return delay(readLS<Service[]>(LS.SERVICES, DEFAULT_SERVICES));
  },

  async getBarbers(): Promise<Barber[]> {
    if (BACKEND_MODE === "remote") return remoteRequest<Barber[]>("/barbers");
    ensureSeeded();
    return delay(readLS<Barber[]>(LS.BARBERS, DEFAULT_BARBERS));
  },

  async getAvailableSlots(date: string, _barberId?: string): Promise<TimeSlot[]> {
    if (BACKEND_MODE === "remote") {
      return remoteRequest<TimeSlot[]>(
        `/available-slots?date=${date}${_barberId ? `&barberId=${_barberId}` : ""}`
      );
    }
    return delay(getLocalSlots(date), 200);
  },

  async createBooking(payload: BookingRequest): Promise<BookingResponse> {
    if (BACKEND_MODE === "remote") {
      return remoteRequest<BookingResponse>("/bookings", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    }
    ensureSeeded();
    // Validate
    const services = readLS<Service[]>(LS.SERVICES, DEFAULT_SERVICES);
    if (!services.find((s) => s.id === payload.serviceId)) {
      throw new Error("Invalid service");
    }
    if (!payload.name || !payload.phone || !payload.email) {
      throw new Error("Missing customer details");
    }
    if (isClosedDay(payload.date)) {
      throw new Error("Sorry — we are closed on Mondays");
    }
    const slots = getLocalSlots(payload.date);
    const slot = slots.find((s) => s.time === payload.time);
    if (!slot || !slot.available) {
      throw new Error("That time slot is no longer available");
    }
    const booking = {
      id: "bk_" + Date.now().toString(36),
      ...payload,
      createdAt: new Date().toISOString(),
      status: "CONFIRMED" as const,
      confirmationCode: generateCode(),
    };
    const bookings = readLS<any[]>(LS.BOOKINGS, []);
    bookings.push(booking);
    writeLS(LS.BOOKINGS, bookings);
    return delay(
      {
        id: booking.id,
        status: booking.status,
        confirmationCode: booking.confirmationCode,
      },
      400
    );
  },
};

// ---------- Brand & owner info (used across the site) ----------

export const BRAND = "Kemekem";
export const OWNER = DEFAULT_BARBERS[0];

// ---------- Legacy fallback exports (kept for compatibility) ----------

export const fallbackServices = DEFAULT_SERVICES;
export const fallbackBarbers = DEFAULT_BARBERS;
export const generateFallbackSlots = getLocalSlots;
