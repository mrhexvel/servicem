import type { CSSProperties, ReactNode } from "react";
import { useInView, useOpenStatus } from "~/lib/hooks";
import { SITE } from "~/lib/site";

export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag
      // @ts-expect-error — ref подходит для обоих тегов
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/** Заголовок, строки которого «выезжают» снизу по очереди. */
export function Lines({
  lines,
  className = "",
  as: Tag = "h2",
  delay = 0,
  step = 90,
  show,
}: {
  lines: ReactNode[];
  className?: string;
  as?: "h1" | "h2" | "h3";
  delay?: number;
  step?: number;
  /** управлять появлением снаружи */
  show?: boolean;
}) {
  const { ref, inView } = useInView<HTMLHeadingElement>();
  const visible = show ?? inView;
  return (
    <Tag ref={ref} className={`${visible ? "is-in" : ""} ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <span style={{ "--d": `${delay + i * step}ms` } as CSSProperties}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Шапка секции: прочерчиваемая линейка, номер, подпись и заголовок.
 * Сетка 4 колонки совпадает с направляющими на фоне страницы.
 */
export function SectionHead({
  index,
  label,
  lines,
  aside,
  dark = false,
}: {
  index: string;
  label: string;
  lines: ReactNode[];
  aside?: ReactNode;
  dark?: boolean;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={inView ? "is-in" : ""}>
      <div className={`rule-draw h-px ${dark ? "bg-paper/40" : "bg-ink"}`} />
      <div className="grid gap-x-5 gap-y-6 pt-5 lg:grid-cols-4">
        <div className={`flex gap-3 text-[13px] ${dark ? "text-paper/70" : "text-ink-2"}`}>
          <span className={`tabular-nums ${dark ? "text-paper/40" : "text-ink-3"}`}>({index})</span>
          {label}
        </div>
        <div className="fit min-w-0 lg:col-span-3">
          <Lines
            show={inView}
            delay={150}
            className="h-section font-display font-semibold leading-[1.02] tracking-[-0.03em]"
            lines={lines}
          />
          {aside && (
            <div
              className={`reveal mt-7 max-w-[36rem] text-[16px] leading-relaxed ${inView ? "is-in" : ""} ${
                dark ? "text-paper/60" : "text-ink-2"
              }`}
              style={{ "--d": "350ms" } as CSSProperties}
            >
              {aside}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

export function Button({
  href,
  children,
  variant = "ink",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "ink" | "accent" | "line" | "white";
  className?: string;
}) {
  return (
    <a href={href} className={`btn btn-${variant} ${className}`}>
      <span>{children}</span>
      <Arrow className="btn-arrow size-5" />
    </a>
  );
}

/** Метки обреза по углам рамки, как на чертеже. */
export function CropMarks({ className = "border-ink" }: { className?: string }) {
  const base = `pointer-events-none absolute size-3.5 ${className}`;
  return (
    <>
      <span className={`${base} -left-px -top-px border-l border-t`} />
      <span className={`${base} -right-px -top-px border-r border-t`} />
      <span className={`${base} -bottom-px -left-px border-b border-l`} />
      <span className={`${base} -bottom-px -right-px border-b border-r`} />
    </>
  );
}

/** «Сейчас открыто до 20:00» — строкой текста, без плашек. */
export function OpenNow({ className = "", tone = "ink" }: { className?: string; tone?: "ink" | "white" }) {
  const status = useOpenStatus();
  const off = tone === "white" ? "bg-white/40" : "bg-ink-3";
  return (
    <span className={`items-center gap-2 ${className.includes("hidden") ? "" : "inline-flex"} ${className}`}>
      <span className={`size-[7px] shrink-0 ${status?.open ? "soft-pulse bg-signal" : off}`} />
      {status ? status.label : "Пн–Сб, 11:00–20:00"}
    </span>
  );
}

/* ---------- Знаки ---------- */

/**
 * Знак сервиса: буква «S» одной линией в метках обреза — как рамки чертежей на сайте.
 */
export function LogoGlyph({ tone = "ink", className = "size-8" }: { tone?: "ink" | "paper"; className?: string }) {
  const line = tone === "ink" ? "#0d0e12" : "#f4f3ee";
  return (
    <svg viewBox="0 0 32 32" className={`shrink-0 ${className}`} aria-hidden>
      <path d="M1 8V1h7M24 1h7v7M31 24v7h-7M8 31H1v-7" stroke="#2f4bdc" strokeWidth="2" fill="none" />
      <path
        d="M23.5 9.5H12a3.25 3.25 0 0 0 0 6.5h8a3.25 3.25 0 0 1 0 6.5H8.5"
        stroke={line}
        strokeWidth="4.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function BrandMark({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  const fg = tone === "ink" ? "#0d0e12" : "#f4f3ee";
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
      <LogoGlyph tone={tone} />
      <span className="font-display text-[12px] font-bold leading-none tracking-[0.02em] min-[360px]:text-[15px] sm:text-[17px]" style={{ color: fg }}>
        {SITE.name}
      </span>
    </span>
  );
}

/**
 * Логотип из файла через CSS-маску: форма берётся из файла, цвет — из currentColor.
 * Поэтому логотипы можно перекрашивать (например, в белый при наведении).
 */
function MaskLogo({
  src,
  ratio,
  label,
  height,
  className = "",
  style,
}: {
  src: string;
  ratio: number;
  label: string;
  height: string;
  className?: string;
  style?: CSSProperties;
}) {
  const mask = `url(${src}) left center / contain no-repeat`;
  return (
    <span
      role="img"
      aria-label={label}
      className={`inline-block shrink-0 bg-current transition-colors duration-500 ${className}`}
      style={{ height, width: `calc(${height} * ${ratio})`, WebkitMask: mask, mask, ...style }}
    />
  );
}

/** Официальный логотип Samsung (public/brands/samsung.svg, 7051×1080). Цвет — Samsung Blue по умолчанию. */
export function SamsungLogo({ className = "text-accent" }: { className?: string }) {
  return <MaskLogo src="/brands/samsung.svg" ratio={7051.4 / 1080} label="Samsung" height="0.74em" className={className} />;
}

/** Логотип Apple (public/brands/apple-asp.svg, viewBox 69×24 — с выносными элементами букв «p»). */
export function AppleWordmark({ className = "" }: { className?: string }) {
  return (
    <MaskLogo
      src="/brands/apple-asp.svg"
      ratio={69 / 24}
      label="Apple"
      height="1em"
      className={className}
      style={{ verticalAlign: "-0.2em" }}
    />
  );
}

export function XiaomiMark({ className = "", dotClass = "bg-xiaomi" }: { className?: string; dotClass?: string }) {
  return (
    <span role="img" aria-label="Xiaomi" className={`inline-flex items-center gap-[0.3em] whitespace-nowrap ${className}`}>
      <span className={`size-[0.36em] transition-colors duration-500 ${dotClass}`} />
      <span className="font-display font-semibold leading-none tracking-tight">Xiaomi</span>
    </span>
  );
}

/** Направляющие модульной сетки на фоне страницы. */
export function Guides() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 hidden px-5 lg:block">
      <div className="mx-auto grid h-full max-w-[1320px] grid-cols-4 gap-x-5">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`border-l border-ink/[0.05] ${i === 3 ? "border-r" : ""}`} />
        ))}
      </div>
    </div>
  );
}
