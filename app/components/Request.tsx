import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useFetcher } from "react-router";
import { SITE } from "~/lib/site";
import { Arrow, Lines, OpenNow } from "./ui";
import { useInView } from "~/lib/hooks";

type ActionData = { ok: boolean; error?: string };

const BRANDS = ["Samsung", "Apple", "Xiaomi", "Другое"];

function Field({
  name,
  label,
  type = "text",
  required,
  textarea,
  autoComplete,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  autoComplete?: string;
}) {
  const cls =
    "w-full resize-none bg-transparent pb-3 pt-1 text-[clamp(1.05rem,1.6vw,1.25rem)] outline-none placeholder:text-ink-3/50";
  return (
    <label className="field block border-b border-rule pt-5">
      <span className="text-[12px] text-ink-3">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      {textarea ? (
        <textarea name={name} rows={2} className={cls} placeholder="Не включается, разбит экран…" />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          inputMode={type === "tel" ? "tel" : undefined}
          className={cls}
          placeholder={type === "tel" ? "+996" : ""}
        />
      )}
    </label>
  );
}

export function Request() {
  const fetcher = useFetcher<ActionData>();
  const formRef = useRef<HTMLFormElement>(null);
  const [brand, setBrand] = useState("Samsung");
  const [sent, setSent] = useState(false);
  const sending = fetcher.state !== "idle";
  const { ref, inView } = useInView<HTMLDivElement>();

  useEffect(() => {
    if (fetcher.state === "idle" && fetcher.data?.ok) {
      setSent(true);
      formRef.current?.reset();
    }
  }, [fetcher.state, fetcher.data]);

  return (
    <section id="request" className="px-5 py-28 lg:py-40">
      <div ref={ref} className={`mx-auto grid max-w-[1320px] gap-x-5 lg:grid-cols-4 ${inView ? "is-in" : ""}`}>
        {/* Синяя панель */}
        <div className="fit relative flex min-h-[520px] min-w-0 flex-col overflow-hidden bg-accent p-7 text-white sm:p-10 lg:col-span-2">
          <div className="blueprint-light absolute inset-0" />
          <div className="relative flex gap-3 border-t border-white/40 pt-4 text-[13px] text-white/70">
            <span className="text-white/40">(05)</span>Заявка на ремонт
          </div>
          <Lines
            show={inView}
            delay={150}
            className="h-section relative mt-10 font-display font-semibold leading-[1.02] tracking-[-0.03em]"
            lines={["Расскажите,", "что случилось."]}
          />
          <p className="reveal-child relative mt-6 max-w-[26rem] text-[16px] leading-relaxed text-white/70" style={{ "--d": "350ms" } as CSSProperties}>
            Оставьте номер — инженер перезвонит, уточнит модель и неисправность и подскажет, когда удобнее прийти.
          </p>

          <div className="relative mt-auto grid gap-2 border-t border-white/25 pt-6">
            <span className="text-[13px] text-white/60">Или позвоните сразу</span>
            <a href={SITE.phoneHref} className="group w-fit font-display text-[clamp(1.5rem,3vw,2.4rem)] font-semibold tracking-tight">
              <span className="u-link">{SITE.phone}</span>
            </a>
            <OpenNow tone="white" className="text-[13px] text-white/75" />
          </div>
        </div>

        {/* Форма */}
        <div className="relative border border-t-0 border-rule bg-card/60 p-7 sm:p-10 lg:col-span-2 lg:border-l-0 lg:border-t">
          {!sent ? (
            <fetcher.Form ref={formRef} method="post" className="flex h-full flex-col">
              <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <input type="hidden" name="brand" value={brand} />

              <fieldset>
                <legend className="text-[12px] text-ink-3">Устройство</legend>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  {BRANDS.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBrand(b)}
                      aria-pressed={brand === b}
                      className={`flex items-center gap-2.5 py-1 text-[16px] transition-colors ${
                        brand === b ? "text-ink" : "text-ink-3 hover:text-ink-2"
                      }`}
                    >
                      <span className={`grid size-3.5 place-items-center border ${brand === b ? "border-ink" : "border-ink-3"}`}>
                        <span className={`size-2 bg-accent transition-transform duration-300 ${brand === b ? "scale-100" : "scale-0"}`} />
                      </span>
                      {b}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="mt-4 grid gap-x-8 sm:grid-cols-2">
                <Field name="name" label="Имя" autoComplete="name" />
                <Field name="phone" label="Телефон" type="tel" required autoComplete="tel" />
              </div>
              <Field name="model" label="Модель — например, Galaxy S24 или iPhone 15" />
              <Field name="issue" label="Что случилось с устройством" textarea />

              {fetcher.data?.error && <p className="mt-4 text-[14px] text-red-600">{fetcher.data.error}</p>}

              <div className="mt-auto pt-10">
                <button type="submit" disabled={sending} className="btn btn-ink w-full disabled:opacity-60">
                  <span>{sending ? "Отправляем…" : "Отправить заявку"}</span>
                  <Arrow className="btn-arrow size-5" />
                </button>
                <p className="mt-4 text-[12px] leading-relaxed text-ink-3">
                  Нажимая кнопку, вы соглашаетесь на обработку контактных данных для обратной связи.
                </p>
              </div>
            </fetcher.Form>
          ) : (
            <div className="is-in flex h-full min-h-[420px] flex-col justify-between animate-[fadeUp_.8s_var(--ease-out-expo)_both]">
              <svg viewBox="0 0 48 48" className="draw size-14 text-accent" aria-hidden>
                <path d="M8 25l11 11L40 13" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
              <div>
                <h3 className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold tracking-tight">Заявка принята.</h3>
                <p className="mt-3 text-[16px] text-ink-2">Инженер перезвонит в рабочее время.</p>
              </div>
              <button type="button" onClick={() => setSent(false)} className="group w-fit text-[14px] font-medium">
                <span className="u-link pb-0.5">Отправить ещё одну</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
