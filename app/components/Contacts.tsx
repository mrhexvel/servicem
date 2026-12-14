import { useState, type CSSProperties } from "react";
import { BRAND_PAGES, FAQ, HOURS, SITE } from "~/lib/site";
import { useInView, useOpenStatus } from "~/lib/hooks";
import { Arrow, BrandMark, CropMarks, OpenNow, Reveal, SectionHead } from "./ui";
import { NAV } from "./Header";

export function Faq({ items = FAQ, index = "06" }: { items?: { q: string; a: string }[]; index?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="px-5 py-28 lg:py-40">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead index={index} label="Вопросы" lines={["Частые", "вопросы"]} />
        <div className="mt-16 grid gap-x-5 lg:grid-cols-4">
          <ul className="border-t border-ink lg:col-span-3 lg:col-start-2">
            {items.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal as="li" key={f.q} delay={i * 50} className="border-b border-rule">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 py-6 text-left sm:grid-cols-[3rem_1fr_auto]"
                  >
                    <span className="text-[13px] tabular-nums text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className={`text-[clamp(1rem,1.6vw,1.2rem)] font-medium transition-colors duration-500 ${
                        isOpen ? "text-accent" : "group-hover:text-ink-2"
                      }`}
                    >
                      {f.q}
                    </span>
                    <span className="relative block size-4" aria-hidden>
                      <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                      <span
                        className={`absolute left-0 top-1/2 h-px w-4 bg-current transition-transform duration-500 ease-out-expo ${
                          isOpen ? "rotate-0" : "rotate-90"
                        }`}
                      />
                    </span>
                  </button>
                  <div className="acc-body" data-open={isOpen}>
                    <div>
                      <p className="max-w-[44rem] pb-7 pl-[3.5rem] pr-8 text-[15.5px] leading-relaxed text-ink-2 sm:pl-[4rem]">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Week() {
  const status = useOpenStatus();
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`grid border-t border-ink sm:grid-cols-7 ${inView ? "is-in" : ""}`}>
      {HOURS.map((h, i) => {
        const today = status?.today === i;
        return (
          <div
            key={h.day}
            className={`reveal-child flex items-center justify-between border-b border-rule px-3 py-3 sm:min-h-[104px] sm:flex-col sm:items-start sm:border-b-0 sm:border-r sm:p-3 sm:last:border-r-0 ${
              today ? "bg-ink text-paper" : ""
            }`}
            style={{ "--d": `${i * 60}ms` } as CSSProperties}
          >
            <span className="text-[13px] font-medium">{h.short}</span>
            <span className={`text-[13px] leading-tight tabular-nums sm:text-[12px] ${today ? "text-paper/70" : "text-ink-2"}`}>
              {h.open ? (
                <>
                  {h.open}
                  <span className="sm:hidden"> — </span>
                  <br className="hidden sm:block" />
                  {h.close}
                </>
              ) : (
                <span className="text-ink-3"><span className="sm:hidden">выходной</span><span className="hidden sm:inline">вых.</span></span>
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function Contacts({ index = "07" }: { index?: string }) {
  return (
    <section id="contacts" className="px-5 py-28 lg:py-40">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead index={index} label="Контакты" lines={["Ибраимова, 108б.", <span className="text-ink-3">Ждём вас.</span>]} />

        <div className="mt-16 grid gap-x-5 gap-y-12 lg:grid-cols-4">
          <Reveal className="flex min-w-0 flex-col gap-12 lg:col-span-2">
            <dl className="border-t border-ink">
              {[
                {
                  k: "Адрес",
                  v: (
                    <>
                      <div className="text-[17px] font-medium">{SITE.street}</div>
                      <div className="text-ink-2">{SITE.city}</div>
                      <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="group mt-3 inline-flex items-center gap-2 text-[14px] font-medium text-accent">
                        <span className="u-link pb-0.5">Построить маршрут</span>
                        <Arrow className="size-4" />
                      </a>
                    </>
                  ),
                },
                {
                  k: "Телефон",
                  v: (
                    <a href={SITE.phoneHref} className="group font-display text-[clamp(1.4rem,2.4vw,2rem)] font-semibold tracking-tight">
                      <span className="u-link">{SITE.phone}</span>
                    </a>
                  ),
                },
                { k: "Сейчас", v: <OpenNow className="text-[15px]" /> },
              ].map((row) => (
                <div key={row.k} className="grid grid-cols-[6.5rem_1fr] gap-x-5 border-b border-rule py-5 sm:grid-cols-[8rem_1fr]">
                  <dt className="pt-1 text-[13px] text-ink-3">{row.k}</dt>
                  <dd className="min-w-0">{row.v}</dd>
                </div>
              ))}
            </dl>
            <div>
              <div className="mb-3 text-[13px] text-ink-3">Часы работы</div>
              <Week />
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-2">
            <div className="relative h-full min-h-[440px] border border-rule p-3">
              <CropMarks />
              <div className="relative h-full min-h-[414px] overflow-hidden">
                <iframe
                  title={`${SITE.name} на карте`}
                  src={SITE.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full grayscale-[0.9] contrast-[1.05]"
                />
              </div>
              <div className="absolute bottom-3 left-3 bg-paper px-4 py-3 text-[13px]">
                <div className="font-medium">{SITE.name}</div>
                <div className="text-ink-2">{SITE.street}</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="px-5 pb-8 pt-10">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-x-5 gap-y-4 border-t border-ink pt-5 lg:grid-cols-4">
          <span className="text-[13px] text-ink-2">Остались вопросы — звоните</span>
          <a href={SITE.phoneHref} className="fit group flex min-w-0 items-center justify-between gap-6 lg:col-span-3">
            <span className="h-huge whitespace-nowrap font-display font-semibold leading-[0.95] tracking-[-0.04em] transition-colors duration-500 group-hover:text-accent">
              {SITE.phone}
            </span>
            <Arrow className="size-[clamp(2rem,5vw,4.5rem)] shrink-0 transition-transform duration-700 ease-out-expo group-hover:-rotate-45 group-hover:text-accent" />
          </a>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-x-5 gap-y-10 border-t border-rule pt-8 text-[14px] lg:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
            <BrandMark />
            <p className="max-w-[16rem] text-ink-2">Авторизованный сервисный центр Samsung и Apple в Бишкеке.</p>
          </div>
          <nav className="flex flex-col gap-2">
            <span className="mb-1 text-[12px] text-ink-3">Разделы</span>
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className="group w-fit">
                <span className="u-link pb-0.5">{label}</span>
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-2">
            <span className="mb-1 text-[12px] text-ink-3">Адрес</span>
            <span>{SITE.street}</span>
            <span className="text-ink-2">Бишкек</span>
            <span className="text-ink-2">
              Пн–Сб {HOURS[0].open}–{HOURS[0].close}
            </span>
          </div>
          <div className="col-span-2 flex flex-col items-start gap-2 lg:col-span-1">
            <span className="mb-1 text-[12px] text-ink-3">Мы ремонтируем</span>
            {BRAND_PAGES.map((b) => (
              <a key={b.path} href={b.path} className="group w-fit">
                <span className="u-link pb-0.5">{b.h1.join(" ")}</span>
              </a>
            ))}
            <a href="#top" className="group mt-6 inline-flex items-center gap-2 font-medium">
              <span className="u-link pb-0.5">Наверх</span>
              <Arrow className="size-4 -rotate-90" />
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-rule pt-5 text-[12px] leading-relaxed text-ink-3 lg:flex-row">
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <span className="max-w-[46rem] lg:text-right">
            Samsung и Galaxy — товарные знаки Samsung Electronics Co., Ltd. Apple, iPhone и iPad — товарные знаки Apple
            Inc. Xiaomi, Redmi и POCO — товарные знаки Xiaomi Inc.
          </span>
        </div>
      </div>
    </footer>
  );
}
