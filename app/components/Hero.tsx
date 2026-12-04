import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { SITE } from "~/lib/site";
import { AppleWordmark, Button, CropMarks, Lines, OpenNow, SamsungLogo, XiaomiMark } from "./ui";

const PARTS = [
  { n: 1, name: "Дисплей", note: "оригинальный модуль" },
  { n: 2, name: "Рамка", note: "геометрия, влагозащита" },
  { n: 3, name: "Плата", note: "диагностика бренда" },
  { n: 4, name: "Аккумулятор", note: "проверка ёмкости" },
  { n: 5, name: "Корпус", note: "задняя панель, камеры" },
];

/** Выноска-«баллон» с номером позиции, как на сборочном чертеже. */
function Balloon({ n, side, top }: { n: number; side: "left" | "right"; top: string }) {
  return (
    <div
      className={`preserve-3d absolute flex items-center ${side === "left" ? "right-full flex-row-reverse" : "left-full"}`}
      style={{ top }}
    >
      <span className="block h-px w-14 bg-ink/50" />
      <span className="balloon grid size-6 place-items-center rounded-full border border-ink bg-paper font-mono text-[10px] font-medium">
        {n}
      </span>
    </div>
  );
}

function DeviceVisual() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--rx", `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
      el.style.setProperty("--ry", `${-((e.clientY - r.top) / r.height - 0.5) * 8}deg`);
    };
    const onLeave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const layer = (i: number) => ({ "--i": i }) as CSSProperties;

  return (
    <div ref={sceneRef} className="absolute inset-0 grid place-items-center">
      <div className="scale-[0.62] [perspective:1600px] sm:scale-[0.8] xl:scale-90">
        <div className="device-stack -mt-6">
          {/* 0 — корпус */}
          <div className="device-layer bg-gradient-to-br from-[#e2e5f2] to-[#bcc3e2]" style={layer(0)}>
            <div className="absolute left-4 top-4 grid h-[92px] w-[68px] gap-2 rounded-[22px] bg-[#d0d6ee] p-2 ring-1 ring-white/60">
              {[0, 1, 2].map((k) => (
                <span key={k} className="mx-auto size-5 rounded-full bg-ink/80 ring-2 ring-[#aeb7dd]" />
              ))}
            </div>
            <Balloon n={5} side="right" top="70%" />
          </div>

          {/* 1 — аккумулятор */}
          <div className="device-layer" style={layer(1)}>
            <div className="absolute inset-x-6 bottom-8 top-[150px] rounded-[14px] bg-gradient-to-b from-[#2a2c33] to-[#14151a]">
              <div className="absolute bottom-3 left-3 right-3 h-1 bg-white/10">
                <div className="h-full w-3/4 bg-signal" />
              </div>
            </div>
            <Balloon n={4} side="left" top="62%" />
          </div>

          {/* 2 — плата */}
          <div className="device-layer" style={layer(2)}>
            <div className="absolute inset-x-4 top-4 h-[128px] rounded-[16px] bg-[#1b2a7a] p-2.5">
              <div className="grid h-full grid-cols-3 gap-1.5">
                <span className="col-span-2 rounded bg-[#0d1650] ring-1 ring-white/20" />
                <span className="rounded bg-[#c9a86a]/80" />
                <span className="rounded bg-[#c9a86a]/70" />
                <span className="col-span-2 rounded bg-[#2c3fa8]" />
              </div>
            </div>
            <Balloon n={3} side="left" top="12%" />
          </div>

          {/* 3 — рамка */}
          <div className="device-layer ring-[5px] ring-[#c5c8d0]" style={layer(3)}>
            <Balloon n={2} side="left" top="30%" />
          </div>

          {/* 4 — дисплей */}
          <div className="device-layer bg-[#0c0d14] p-[7px]" style={layer(4)}>
            <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-[radial-gradient(120%_80%_at_20%_10%,#3d5afe_0%,#1428a0_38%,#090b1c_80%)]">
              <span className="absolute left-1/2 top-2.5 size-2.5 -translate-x-1/2 rounded-full bg-black" />
              <span className="scan absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-transparent via-white/15 to-transparent" />
            </div>
            <Balloon n={1} side="right" top="44%" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const [ready, setReady] = useState(false);

  // Стартуем, когда загрузились шрифты: иначе текст перестраивается посреди анимации.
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

  const partners: { label: string; node: ReactNode }[] = [
    { label: "Авторизованный сервисный центр", node: <SamsungLogo className="text-accent text-[clamp(1.5rem,2.6vw,2.15rem)]" /> },
    { label: "Apple Authorized Service Provider", node: <AppleWordmark className="text-[clamp(1.45rem,2.4vw,2rem)]" /> },
    { label: "Также ремонтируем", node: <XiaomiMark className="text-[clamp(1.1rem,2vw,1.6rem)]" /> },
    {
      label: "Рейтинг в Google",
      node: (
        <span className="flex items-baseline gap-3">
          <span className="font-display text-[clamp(1.4rem,2.4vw,2rem)] font-semibold leading-none">
            {SITE.rating.replace(".", ",")}
          </span>
          <span className="flex gap-0.5" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className={`size-2 ${i < 4 ? "bg-ink" : "border border-ink"}`} />
            ))}
          </span>
        </span>
      ),
    },
  ];

  return (
    <section id="top" className="relative px-5 pt-[92px] lg:pt-[108px]">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-x-5 gap-y-12 lg:grid-cols-4">
          {/* Текст */}
          <div className="fit flex min-w-0 flex-col lg:col-span-2 lg:pr-4">
            <div className="intro" style={{ "--d": "0ms" } as CSSProperties}>
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-ink pt-3 text-[13px] text-ink-2">
                <span>Авторизованный сервисный центр Samsung и Apple</span>
                <span className="text-ink-3">Бишкек</span>
              </div>
            </div>

            <Lines
              as="h1"
              show={ready}
              delay={120}
              step={100}
              className="h-hero mt-10 font-display font-semibold leading-[0.98] tracking-[-0.035em] lg:mt-14"
              lines={["Сервис,", "которому", <span className="text-accent">доверяет</span>, "производитель."]}
            />

            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-auto lg:pt-12">
              <div className="intro" style={{ "--d": "500ms" } as CSSProperties}>
                <p className="text-[16px] leading-relaxed text-ink-2">
                  Официальный ремонт Samsung и Apple, обслуживание Xiaomi. Оригинальные запчасти и диагностика
                  инструментами производителя.
                </p>
              </div>
              <div className="intro flex flex-col gap-2" style={{ "--d": "650ms" } as CSSProperties}>
                <Button href="#request" variant="accent">
                  Оставить заявку
                </Button>
                <Button href={SITE.phoneHref} variant="line">
                  {SITE.phone}
                </Button>
              </div>
            </div>
          </div>

          {/* Чертёж */}
          <div
            className="intro-fade relative min-h-[440px] border border-rule sm:min-h-[560px] lg:col-span-2 lg:min-h-[640px]"
            style={{ "--d": "200ms" } as CSSProperties}
          >
            <div className="blueprint absolute inset-0" />
            <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_45%,rgb(226_230_250/0.9),transparent)]" />
            <CropMarks />

            <div className="absolute inset-x-4 top-4 z-10 flex items-start justify-between gap-4 text-[12px] text-ink-2">
              <OpenNow />
              <span className="hidden text-right text-ink-3 sm:inline">Рис. 1 — устройство в разборе</span>
            </div>

            <DeviceVisual />

            {/* Спецификация */}
            <table className="absolute bottom-4 right-4 z-10 hidden border-collapse bg-paper font-mono text-[10.5px] sm:table">
              <thead>
                <tr className="text-ink-3">
                  <th className="border border-ink/70 px-2 py-1 text-left font-normal">Поз.</th>
                  <th className="border border-ink/70 px-2 py-1 text-left font-normal">Деталь</th>
                  <th className="border border-ink/70 px-2 py-1 text-left font-normal">Проверка</th>
                </tr>
              </thead>
              <tbody>
                {PARTS.map((p) => (
                  <tr key={p.n}>
                    <td className="border border-ink/70 px-2 py-1 text-center">{p.n}</td>
                    <td className="border border-ink/70 px-2 py-1">{p.name}</td>
                    <td className="border border-ink/70 px-2 py-1 text-ink-2">{p.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Полоса партнёров */}
        <div className="intro mt-12 grid grid-cols-2 gap-x-5 border-t border-ink lg:grid-cols-4" style={{ "--d": "800ms" } as CSSProperties}>
          {partners.map((c) => (
            <div key={c.label} className="flex min-h-[112px] min-w-0 flex-col justify-between gap-4 pb-6 pt-3">
              <span className="text-[12px] text-ink-3">{c.label}</span>
              {c.node}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
