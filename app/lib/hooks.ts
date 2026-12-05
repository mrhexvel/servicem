import { useEffect, useRef, useState } from "react";
import { HOURS } from "./site";

/** Отмечает элемент, когда он попадает в зону видимости (один раз). */
export function useInView<T extends Element>(rootMargin = "0px 0px -12% 0px") {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return { ref, inView };
}

/** Прогресс прокрутки элемента через вьюпорт: 0 → 1. */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = r.height + vh * 0.4;
      const passed = vh * 0.7 - r.top;
      setP(Math.min(1, Math.max(0, passed / total)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return { ref, progress: p };
}

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

export type OpenStatus = { open: boolean; label: string; today: number };

/** Открыт ли сервис сейчас по времени Бишкека. Считается только на клиенте. */
export function computeStatus(date = new Date()): OpenStatus {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Bishkek",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const today = Math.max(0, WEEKDAYS.indexOf(get("weekday")));
  const now = Number(get("hour")) * 60 + Number(get("minute"));
  const h = HOURS[today];

  if (h.open && h.close && now >= toMin(h.open) && now < toMin(h.close)) {
    return { open: true, label: `Открыто до ${h.close}`, today };
  }
  if (h.open && now < toMin(h.open)) {
    return { open: false, label: `Откроемся сегодня в ${h.open}`, today };
  }
  for (let i = 1; i <= 7; i++) {
    const idx = (today + i) % 7;
    const next = HOURS[idx];
    if (next.open) {
      const when = i === 1 ? "завтра" : next.day.toLowerCase();
      const prep = i === 1 ? "" : idx === 1 ? "во " : "в ";
      return { open: false, label: `Откроемся ${prep}${when} в ${next.open}`, today };
    }
  }
  return { open: false, label: "Закрыто", today };
}

export function useOpenStatus() {
  const [status, setStatus] = useState<OpenStatus | null>(null);
  useEffect(() => {
    setStatus(computeStatus());
    const id = setInterval(() => setStatus(computeStatus()), 60_000);
    return () => clearInterval(id);
  }, []);
  return status;
}

/** Ждём шрифты и включаем вступительные анимации (класс is-ready на <html>). */
export function useIntroReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      requestAnimationFrame(() => {
        document.documentElement.classList.add("is-ready");
        setReady(true);
      });
    };
    document.fonts?.ready.then(go);
    const t = setTimeout(go, 1500);
    return () => clearTimeout(t);
  }, []);
  return ready;
}
