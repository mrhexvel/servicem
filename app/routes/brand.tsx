import type { ReactNode } from "react";
import { data } from "react-router";
import type { Route } from "./+types/brand";
import { Header } from "~/components/Header";
import { AppleBenefits } from "~/components/AppleBenefits";
import { Process } from "~/components/Process";
import { Request } from "~/components/Request";
import { Contacts, Faq, Footer } from "~/components/Contacts";
import { AppleWordmark, Button, CropMarks, Guides, Lines, OpenNow, Reveal, SamsungLogo, SectionHead, XiaomiMark } from "~/components/ui";
import { handleLead } from "~/lib/lead.server";
import { useIntroReady } from "~/lib/hooks";
import { brandLd, businessLd, faqLd, pageMeta } from "~/lib/seo";
import { BRAND_PAGES, SERVICES, SITE, type BrandKey } from "~/lib/site";

/** Страница бренда находится по адресу запроса: /remont-samsung, /remont-iphone, /remont-xiaomi. */
export function loader({ request }: Route.LoaderArgs) {
  const path = new URL(request.url).pathname.replace(/\/+$/, "");
  const page = BRAND_PAGES.find((b) => b.path === path);
  if (!page) throw data(null, { status: 404 });
  return { key: page.key };
}

export async function action({ request }: Route.ActionArgs) {
  return handleLead(request);
}

export function meta({ loaderData }: Route.MetaArgs) {
  const page = BRAND_PAGES.find((b) => b.key === loaderData?.key);
  if (!page) return [{ title: `Страница не найдена — ${SITE.name}` }];
  return [
    ...pageMeta({ title: page.title, description: page.description, path: page.path }),
    businessLd(),
    ...brandLd(page, SERVICES[page.key]),
    faqLd(page.faq),
  ];
}

const LOGO: Record<BrandKey, ReactNode> = {
  samsung: <SamsungLogo className="text-accent" />,
  apple: <AppleWordmark />,
  xiaomi: <XiaomiMark />,
};

const COLOR: Record<BrandKey, string> = { samsung: "#1428A0", apple: "#0D0E12", xiaomi: "#FF6900" };

export default function BrandRoute({ loaderData }: Route.ComponentProps) {
  const page = BRAND_PAGES.find((b) => b.key === loaderData.key)!;
  const services = SERVICES[page.key];
  const others = BRAND_PAGES.filter((b) => b.key !== page.key);
  const ready = useIntroReady();

  return (
    <>
      <Guides />
      <Header />
      <main>
        {/* Первый экран */}
        <section id="top" className="relative px-5 pb-20 pt-[92px] lg:pb-28 lg:pt-[108px]">
          <div className="mx-auto max-w-[1320px]">
            <nav aria-label="Навигация" className="flex flex-wrap gap-x-2 border-t border-ink pt-3 text-[13px] text-ink-3">
              <a href="/" className="u-link pb-0.5 text-ink-2">
                {SITE.name}
              </a>
              <span>/</span>
              <span>{page.h1.join(" ")}</span>
            </nav>

            <div className="mt-10 grid gap-x-5 gap-y-12 lg:mt-14 lg:grid-cols-4">
              <div className="fit min-w-0 lg:col-span-3">
                <Lines
                  as="h1"
                  show={ready}
                  delay={80}
                  className="h-hero font-display font-semibold leading-[0.98] tracking-[-0.035em]"
                  lines={[page.h1[0], <span style={{ color: page.key === "apple" ? undefined : COLOR[page.key] }}>{page.h1[1]}</span>]}
                />
                <Reveal delay={250}>
                  <p className="mt-10 max-w-[44rem] text-[17px] leading-relaxed text-ink-2">{page.intro}</p>
                </Reveal>
                <Reveal delay={350} className="mt-10 flex flex-col gap-2 sm:flex-row">
                  <Button href="#request" variant="accent">
                    Оставить заявку
                  </Button>
                  <Button href={SITE.phoneHref} variant="line">
                    {SITE.phone}
                  </Button>
                </Reveal>
              </div>

              <Reveal delay={200} className="relative self-start border border-rule p-6">
                <CropMarks />
                <div className="text-[12px] text-ink-3">{page.official ? "Официальный статус" : "Ремонт и обслуживание"}</div>
                <div className="mt-5 text-[clamp(1.6rem,2.6vw,2.2rem)] leading-none">{LOGO[page.key]}</div>
                <ul className="mt-6 border-t border-rule pt-4 text-[14px] leading-7 text-ink-2">
                  {page.devices.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <OpenNow className="mt-6 text-[13px] text-ink-2" />
              </Reveal>
            </div>
          </div>
        </section>

        {page.key === "apple" && <AppleBenefits />}

        {/* Услуги — все открыты: полный текст виден людям и поисковикам */}
        <section id="services" className="px-5 py-24 lg:py-32">
          <div className="mx-auto max-w-[1320px]">
            <SectionHead index="01" label="Услуги" lines={[`Что ремонтируем`, <span className="text-ink-3">в {page.name === "Apple" ? "iPhone и iPad" : page.name}</span>]} />
            <ul className="mt-16 grid gap-x-5 border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <Reveal as="li" key={s.title} delay={(i % 3) * 80} className="border-b border-rule py-8 pr-6">
                  <div className="flex items-center justify-between gap-4 text-[12px] text-ink-3">
                    <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex items-center gap-2">
                      <span className="size-1.5" style={{ background: s.tag === "Официально" ? COLOR[page.key] : "var(--color-ink-3)" }} />
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[clamp(1.15rem,1.8vw,1.45rem)] font-medium tracking-tight">
                    {s.title} {page.key === "apple" ? "" : page.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{s.text}</p>
                </Reveal>
              ))}
            </ul>
            <p className="mt-8 text-[14px] text-ink-2">Стоимость и срок называем после диагностики — до начала работ.</p>
          </div>
        </section>

        <Process index="02" />
        <Request />
        <Faq items={page.faq} index="03" />
        <Contacts index="04" />

        {/* Перелинковка на соседние бренды */}
        <section className="px-5 pb-24">
          <div className="mx-auto grid max-w-[1320px] gap-x-5 border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
            <span className="pt-4 text-[13px] text-ink-3">Также ремонтируем</span>
            {others.map((b) => (
              <a key={b.path} href={b.path} className="group flex items-center justify-between gap-4 border-b border-rule py-5 lg:border-b-0">
                <span className="font-display text-[clamp(1.1rem,1.8vw,1.4rem)] font-medium tracking-tight transition-colors group-hover:text-accent">
                  {b.h1.join(" ")}
                </span>
                <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
