import type { CSSProperties, ReactNode } from "react";
import type { BrandKey } from "~/lib/site";
import { AppleWordmark, Arrow, Reveal, SamsungLogo, SectionHead, XiaomiMark } from "./ui";

export function selectBrand(key: BrandKey) {
  window.dispatchEvent(new CustomEvent<BrandKey>("select-brand", { detail: key }));
  document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
}

export function Marquee() {
  const items = [
    "Замена дисплея",
    "Оригинальные запчасти",
    "Гарантийный ремонт",
    "Замена аккумулятора",
    "Диагностика производителя",
    "Ремонт после воды",
    "Сертифицированные инженеры",
    "Прошивка и ПО",
  ];
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t) => (
        <span
          key={t}
          className="flex items-center gap-8 pr-8 font-display text-[clamp(1.25rem,2.6vw,2.1rem)] font-medium tracking-tight"
        >
          {t}
          <span className="font-sans text-[0.8em] font-light text-accent">/</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee relative mt-6 overflow-hidden border-y border-ink py-5" aria-hidden>
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}

type Row = {
  key: BrandKey;
  logo: ReactNode;
  color: string;
  status: string;
  official: boolean;
  text: string;
  devices: string[];
};

const ROWS: Row[] = [
  {
    key: "samsung",
    logo: <SamsungLogo className="text-accent transition-colors duration-500 group-hover:text-white" />,
    color: "#1428A0",
    status: "Авторизованный сервисный центр",
    official: true,
    text: "Официальный ремонт Galaxy по стандартам Samsung: оригинальные детали и гарантийное обслуживание.",
    devices: ["Galaxy S", "Galaxy Z Fold / Flip", "Galaxy A", "Galaxy Tab"],
  },
  {
    key: "apple",
    logo: <AppleWordmark />,
    color: "#0D0E12",
    status: "Apple Authorized Service Provider",
    official: true,
    text: "Ремонт с оригинальными деталями Apple, системной диагностикой и обслуживанием по гарантии.",
    devices: ["iPhone", "iPad", "Гарантия Apple", "AppleCare+"],
  },
  {
    key: "xiaomi",
    logo: <XiaomiMark dotClass="bg-xiaomi group-hover:bg-white" />,
    color: "#FF6900",
    status: "Ремонт и обслуживание",
    official: false,
    text: "Xiaomi, Redmi и POCO ремонтируют те же инженеры и на том же оборудовании, что и Samsung с Apple.",
    devices: ["Xiaomi", "Redmi", "POCO", "Планшеты"],
  },
];

export function Brands() {
  return (
    <section id="brands" className="px-5 py-28 lg:py-40">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead
          index="01"
          label="Бренды"
          lines={["Два официальных", "статуса. Одна", "планка качества."]}
          aside="Мы авторизованы Samsung и Apple: инженеры обучены брендами, детали приходят по официальным каналам, ремонт идёт по регламенту производителя."
        />

        <div className="mt-20 border-b border-rule">
          {ROWS.map((r, i) => (
            <Reveal key={r.key} delay={i * 100}>
              <button
                type="button"
                onClick={() => selectBrand(r.key)}
                style={{ "--brand": r.color } as CSSProperties}
                className="brand-row group grid w-full gap-x-5 gap-y-5 border-t border-rule py-9 text-left transition-colors duration-500 hover:text-white lg:grid-cols-4 lg:py-12"
              >
                <div className="flex min-w-0 items-baseline gap-5 transition-transform duration-700 ease-out-expo lg:col-span-2 lg:group-hover:translate-x-5">
                  <span className="w-6 shrink-0 text-[13px] tabular-nums text-ink-3 transition-colors group-hover:text-white/60">
                    0{i + 1}
                  </span>
                  <span className="text-[clamp(2rem,5.4vw,4.4rem)] leading-none">{r.logo}</span>
                </div>

                <div className="pl-11 lg:pl-0">
                  <div className="flex items-center gap-2 text-[13px] font-medium">
                    {r.official ? (
                      <svg viewBox="0 0 16 16" className="size-3.5 shrink-0" aria-hidden>
                        <path d="M2.5 8.5l3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="1.6" fill="none" />
                      </svg>
                    ) : (
                      <span className="h-px w-3.5 bg-current" />
                    )}
                    {r.status}
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-2 transition-colors group-hover:text-white/75">
                    {r.text}
                  </p>
                </div>

                <div className="flex items-end justify-between gap-4 pl-11 lg:pl-0">
                  <ul className="text-[14px] leading-7 text-ink-2 transition-colors group-hover:text-white/75">
                    {r.devices.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <span className="flex items-center gap-2 text-[13px] font-medium">
                    <span className="hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:inline">
                      Услуги
                    </span>
                    <Arrow className="size-6 transition-transform duration-700 ease-out-expo group-hover:-rotate-45" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
