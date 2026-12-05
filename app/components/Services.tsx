import { useEffect, useState } from "react";
import { BRAND_PAGES, SERVICES, type BrandKey } from "~/lib/site";
import { Arrow, Reveal, SectionHead } from "./ui";

const TABS: { key: BrandKey; label: string; color: string }[] = [
  { key: "samsung", label: "Samsung", color: "#1428A0" },
  { key: "apple", label: "Apple", color: "#0D0E12" },
  { key: "xiaomi", label: "Xiaomi", color: "#FF6900" },
];

function Plus({ open }: { open: boolean }) {
  return (
    <span className="relative block size-4" aria-hidden>
      <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
      <span
        className={`absolute left-0 top-1/2 h-px w-4 bg-current transition-transform duration-500 ease-out-expo ${
          open ? "rotate-0" : "rotate-90"
        }`}
      />
    </span>
  );
}

export function Services() {
  const [brand, setBrand] = useState<BrandKey>("samsung");
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const active = TABS.find((t) => t.key === brand)!;

  useEffect(() => {
    const on = (e: Event) => {
      setBrand((e as CustomEvent<BrandKey>).detail);
      setOpenIdx(0);
    };
    window.addEventListener("select-brand", on);
    return () => window.removeEventListener("select-brand", on);
  }, []);

  return (
    <section id="services" className="px-5 py-28 lg:py-40">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead index="02" label="Услуги" lines={["Что мы", "ремонтируем"]} />

        <div className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-x-5 gap-y-10 lg:grid-cols-4">
          <Reveal className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <div role="tablist" aria-label="Бренд" className="flex flex-wrap gap-x-6 gap-y-1 lg:flex-col lg:gap-1">
              {TABS.map((t) => {
                const on = brand === t.key;
                return (
                  <button
                    key={t.key}
                    role="tab"
                    type="button"
                    aria-selected={on}
                    onClick={() => {
                      setBrand(t.key);
                      setOpenIdx(0);
                    }}
                    className={`group flex items-center gap-3 py-1 text-left font-display text-[clamp(1.4rem,2.4vw,2rem)] font-semibold tracking-tight transition-colors duration-500 ${
                      on ? "text-ink" : "text-ink-3 hover:text-ink-2"
                    }`}
                  >
                    <span
                      className="size-2.5 shrink-0 transition-all duration-500 ease-out-expo"
                      style={{ background: t.color, transform: on ? "scale(1)" : "scale(0)" }}
                    />
                    <span className={`transition-transform duration-500 ease-out-expo ${on ? "" : "-translate-x-5"}`}>
                      {t.label}
                    </span>
                    <sup className="text-[11px] font-normal tabular-nums text-ink-3">
                      {String(SERVICES[t.key].length).padStart(2, "0")}
                    </sup>
                  </button>
                );
              })}
            </div>
            <p className="mt-8 max-w-[18rem] text-[14px] leading-relaxed text-ink-2">
              Стоимость и срок называем после диагностики — до начала работ.
            </p>
            <a href={BRAND_PAGES.find((b) => b.key === brand)!.path} className="group mt-6 inline-flex items-center gap-2 text-[14px] font-medium">
              <span className="u-link pb-0.5">{BRAND_PAGES.find((b) => b.key === brand)!.h1.join(" ")}</span>
              <Arrow className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          </Reveal>

          <ul key={brand} className="min-w-0 border-t border-ink lg:col-span-3">
            {SERVICES[brand].map((s, i) => {
              const isOpen = openIdx === i;
              return (
                <li
                  key={s.title}
                  className="animate-[fadeUp_.7s_var(--ease-out-expo)_both] border-b border-rule"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                    className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 py-6 text-left sm:grid-cols-[3rem_1fr_9rem_auto]"
                  >
                    <span className="text-[13px] tabular-nums text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className="min-w-0 font-display text-[clamp(1.1rem,2vw,1.6rem)] font-medium tracking-tight transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-2"
                      style={{ color: isOpen ? active.color : undefined }}
                    >
                      {s.title}
                    </span>
                    <span className="hidden items-center gap-2 text-[13px] text-ink-2 sm:flex">
                      <span
                        className="size-1.5"
                        style={{ background: s.tag === "Официально" ? active.color : "var(--color-ink-3)" }}
                      />
                      {s.tag}
                    </span>
                    <Plus open={isOpen} />
                  </button>
                  <div className="acc-body" data-open={isOpen}>
                    <div>
                      <div className="grid gap-4 pb-8 pl-[3.5rem] pr-8 sm:grid-cols-[1fr_auto] sm:items-end sm:pl-[4rem]">
                        <p className="max-w-[40rem] text-[15.5px] leading-relaxed text-ink-2">{s.text}</p>
                        <a href="#request" className="group/l flex items-center gap-2 whitespace-nowrap text-[14px] font-medium">
                          <span className="u-link pb-0.5">Записаться</span>
                          <Arrow className="size-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
