import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HOURS, SITE } from "~/lib/site";
import { BrandMark, OpenNow } from "./ui";

export const NAV = [
  ["Бренды", "/#brands"],
  ["Услуги", "/#services"],
  ["Как работаем", "/#process"],
  ["Вопросы", "/#faq"],
  ["Контакты", "/#contacts"],
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 px-5 transition-colors duration-500 ${
          scrolled && !open ? "bg-paper/85 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="intro-fade">
        <div
          className={`mx-auto grid max-w-[1320px] grid-cols-[1fr_auto] items-center gap-x-5 transition-[height] duration-500 ease-out-expo lg:grid-cols-4 ${
            scrolled ? "h-[60px]" : "h-[76px]"
          }`}
        >
          <a href="/" aria-label={`${SITE.name} — на главную`} onClick={() => setOpen(false)} className="relative z-10">
            <BrandMark />
          </a>

          <nav className="hidden items-center gap-7 lg:col-span-2 lg:flex">
            {NAV.map(([label, href], i) => (
              <a key={href} href={href} className="group flex items-start gap-1 text-[14px]">
                <span className="u-link pb-0.5">{label}</span>
                <sup className="mt-0.5 text-[9px] tabular-nums text-ink-3">0{i + 1}</sup>
              </a>
            ))}
          </nav>

          <div className="relative z-10 flex items-center justify-end gap-6">
            <OpenNow className="hidden whitespace-nowrap text-[13px] text-ink-2 2xl:inline-flex" />
            <a href={SITE.phoneHref} className="u-link hidden whitespace-nowrap pb-0.5 text-[14px] font-medium sm:inline">
              {SITE.phone}
            </a>
            <button
              type="button"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex items-center gap-3 text-[14px] font-medium lg:hidden"
            >
              {open ? "Закрыть" : "Меню"}
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 h-px w-5 bg-ink transition-transform duration-500 ease-out-expo ${
                    open ? "top-1.5 rotate-45" : "top-0.5"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px w-5 bg-ink transition-transform duration-500 ease-out-expo ${
                    open ? "top-1.5 -rotate-45" : "top-2.5"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
        </div>

        {/* линия прокрутки страницы */}
        <div className={`absolute inset-x-0 bottom-0 h-px transition-colors ${scrolled && !open ? "bg-rule" : ""}`}>
          <div ref={barRef} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
        </div>
      </header>

      {/* Мобильное меню на весь экран */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-paper px-5 pb-8 pt-24 transition-[clip-path] duration-700 ease-out-expo lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <nav className={`flex flex-col border-t border-ink ${open ? "is-in" : ""}`}>
          {NAV.map(([label, href], i) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between border-b border-rule py-4"
            >
              <span className="line-mask">
                <span
                  className="font-display text-[clamp(1.6rem,8vw,2.6rem)] font-semibold tracking-tight"
                  style={{ "--d": `${120 + i * 60}ms` } as CSSProperties}
                >
                  {label}
                </span>
              </span>
              <span className="text-[12px] tabular-nums text-ink-3">0{i + 1}</span>
            </a>
          ))}
        </nav>
        <div className="mt-auto grid gap-1 text-[14px] text-ink-2">
          <OpenNow className="text-ink" />
          <span>
            {SITE.street}, Бишкек · {HOURS[0].short}–{HOURS[5].short} {HOURS[0].open}–{HOURS[0].close}
          </span>
          <a href={SITE.phoneHref} className="btn btn-ink mt-5 w-full">
            <span>Позвонить {SITE.phone}</span>
          </a>
        </div>
      </div>
    </>
  );
}
