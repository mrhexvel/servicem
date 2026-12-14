import type { CSSProperties } from "react";
import { SITE, STEPS } from "~/lib/site";
import { useInView, useScrollProgress } from "~/lib/hooks";
import { SectionHead } from "./ui";

const COMPARE = [
  { k: "Запчасти", ours: "Оригинальные, по официальным каналам", theirs: "Часто копии или б/у" },
  { k: "Гарантия производителя", ours: "Сохраняется после ремонта", theirs: "Может быть потеряна" },
  { k: "Диагностика", ours: "ПО и инструменты бренда", theirs: "Универсальное оборудование" },
  { k: "Инженеры", ours: "Обучены и сертифицированы брендом", theirs: "Квалификация не подтверждена" },
  { k: "Гарантийный ремонт", ours: "По программе Samsung и Apple", theirs: "Не выполняется" },
  { k: "Стоимость", ours: "Согласуем до начала работ", theirs: "Зависит от мастерской" },
];

function Check({ delay }: { delay: number }) {
  return (
    <svg viewBox="0 0 20 20" className="draw size-5 shrink-0" aria-hidden style={{ "--d": `${delay}ms` } as CSSProperties}>
      <path d="M3 10.5l4.5 4.5L17 5" stroke="currentColor" strokeWidth="1.6" fill="none" />
    </svg>
  );
}

export function Compare() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section className="px-5 py-28 lg:py-40">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead
          index="03"
          label="Почему официальный сервис"
          lines={["Разница видна", "внутри корпуса."]}
          aside="Снаружи отремонтированные телефоны выглядят одинаково. Отличия — в деталях, гарантии и том, как устройство проверили."
        />

        <div ref={ref} className={`mt-16 ${inView ? "is-in" : ""}`}>
          <div className="grid gap-x-5 md:grid-cols-4">
            {/* Шапка таблицы (на мобильном — только синяя плашка) */}
            <div className="hidden items-end border-b border-ink pb-4 text-[13px] text-ink-3 md:flex">Критерий</div>
            <div className="bg-accent px-5 pb-5 pt-8 text-white sm:px-6 md:col-span-2">
              <div className="font-display text-[clamp(1.3rem,2.2vw,1.8rem)] font-semibold tracking-tight">{SITE.name}</div>
              <div className="mt-1 text-[13px] text-white/65">Авторизованный сервис Samsung и Apple</div>
            </div>
            <div className="hidden items-end border-b border-ink pb-4 text-[15px] font-medium text-ink-2 md:flex">
              Неавторизованная мастерская
            </div>

            {COMPARE.map((r, i) => {
              const d = 200 + i * 110;
              return (
                <div
                  key={r.k}
                  className="reveal-child grid gap-x-5 border-b border-rule py-5 md:col-span-4 md:grid-cols-4 md:border-0 md:py-0"
                  style={{ "--d": `${d}ms` } as CSSProperties}
                >
                  <div className="flex min-w-0 items-center gap-3 text-[15px] font-medium md:border-b md:border-rule md:py-5">
                    <span className="w-5 shrink-0 text-[12px] tabular-nums text-ink-3">{i + 1}</span>
                    {r.k}
                  </div>
                  <div className="mt-3 flex min-w-0 items-center gap-3 text-[15px] text-accent md:col-span-2 md:mt-0 md:border-b md:border-white/15 md:bg-accent md:px-6 md:py-5 md:text-white">
                    <Check delay={d + 250} />
                    {r.ours}
                  </div>
                  <div className="mt-2 flex min-w-0 items-center gap-3 text-[15px] text-ink-3 md:mt-0 md:border-b md:border-rule md:py-5">
                    <span className="h-px w-4 shrink-0 bg-ink-3" />
                    <span>
                      <span className="md:hidden">Мастерская: </span>
                      {r.theirs}
                    </span>
                  </div>
                </div>
              );
            })}
            <div className="hidden md:block" />
            <div className="hidden h-6 bg-accent md:col-span-2 md:block" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Process({ index = "04" }: { index?: string }) {
  const { ref, progress } = useScrollProgress<HTMLOListElement>();

  return (
    <section id="process" className="bg-ink px-5 py-28 text-paper lg:py-40">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead
          dark
          index={index}
          label="Как мы работаем"
          lines={["Четыре шага", <span className="text-paper/35">без сюрпризов.</span>]}
          aside="Вы всегда знаете, что происходит с устройством. Цена фиксируется до ремонта и не меняется по ходу работ."
        />

        <ol ref={ref} className="relative mt-20 grid gap-x-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute inset-x-0 top-0 hidden h-px bg-paper/15 lg:block">
            <div className="h-full origin-left bg-accent-2" style={{ transform: `scaleX(${progress})` }} />
          </div>
          {STEPS.map((s, i) => {
            const reached = progress >= (i + 0.35) / STEPS.length;
            return (
              <li key={s.n} className="border-t border-paper/15 pb-12 pt-8 lg:border-t-0">
                <span
                  className={`block font-display text-[clamp(3.5rem,7vw,6.5rem)] font-semibold leading-none tracking-[-0.04em] transition-colors duration-700 ${
                    reached ? "text-paper" : "text-stroke-paper"
                  }`}
                >
                  {s.n}
                </span>
                <h3 className="mt-8 font-display text-[22px] font-medium tracking-tight">{s.title}</h3>
                <p className="mt-3 max-w-[20rem] text-[15px] leading-relaxed text-paper/55">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
