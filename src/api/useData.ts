import { useEffect, useState } from "react";
import {
  api,
  fallbackServices,
  fallbackBarbers,
  generateFallbackSlots,
  Service,
  Barber,
  TimeSlot,
} from "./api";

// Hooks that try the backend, then fall back to placeholder data
export function useServices() {
  const [data, setData] = useState<Service[]>(fallbackServices);
  const [loading, setLoading] = useState(false);
  const [usingFallback, setUsingFallback] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .getServices()
      .then((res) => {
        if (active) {
          setData(res);
          setUsingFallback(false);
        }
      })
      .catch(() => {
        if (active) {
          setData(fallbackServices);
          setUsingFallback(true);
        }
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return { data, loading, usingFallback };
}

export function useBarbers() {
  const [data, setData] = useState<Barber[]>(fallbackBarbers);
  const [loading, setLoading] = useState(false);
  const [usingFallback, setUsingFallback] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .getBarbers()
      .then((res) => {
        if (active) {
          setData(res);
          setUsingFallback(false);
        }
      })
      .catch(() => {
        if (active) {
          setData(fallbackBarbers);
          setUsingFallback(true);
        }
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return { data, loading, usingFallback };
}

export function useAvailableSlots(date: string, barberId?: string) {
  const [data, setData] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [usingFallback, setUsingFallback] = useState(true);

  useEffect(() => {
    if (!date) {
      setData([]);
      return;
    }
    let active = true;
    setLoading(true);
    api
      .getAvailableSlots(date, barberId)
      .then((res) => {
        if (active) {
          setData(res);
          setUsingFallback(false);
        }
      })
      .catch(() => {
        if (active) {
          setData(generateFallbackSlots(date));
          setUsingFallback(true);
        }
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [date, barberId]);

  return { data, loading, usingFallback };
}
