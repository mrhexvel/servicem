import type { Route } from "./+types/home";
import { Header } from "~/components/Header";
import { Hero } from "~/components/Hero";
import { Brands, Marquee } from "~/components/Brands";
import { Services } from "~/components/Services";
import { Compare, Process } from "~/components/Process";
import { Guides } from "~/components/ui";
import { Request } from "~/components/Request";
import { Contacts, Faq, Footer } from "~/components/Contacts";
import { handleLead } from "~/lib/lead.server";
import { businessLd, faqLd, pageMeta } from "~/lib/seo";
import { FAQ, SITE } from "~/lib/site";

export function meta({}: Route.MetaArgs) {
  return [
    ...pageMeta({
      title: `Ремонт Samsung, iPhone и Xiaomi в Бишкеке — авторизованный сервисный центр | ${SITE.name}`,
      description:
        "Авторизованный сервисный центр Samsung и Apple в Бишкеке. Ремонт телефонов Samsung, iPhone, iPad, Xiaomi: замена экрана и аккумулятора, ремонт после воды, гарантийный ремонт. Ул. Ибраимова 108б, +996 227 100 100.",
      path: "/",
    }),
    businessLd(),
    faqLd(FAQ),
  ];
}

export async function action({ request }: Route.ActionArgs) {
  return handleLead(request);
}

export default function Home() {
  return (
    <>
      <Guides />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Brands />
        <Services />
        <Compare />
        <Process />
        <Request />
        <Faq />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}
