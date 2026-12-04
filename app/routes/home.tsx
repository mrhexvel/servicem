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

export function meta({}: Route.MetaArgs) {
  const title = "Service M — авторизованный сервисный центр Samsung и Apple в Бишкеке";
  const description =
    "Официальный ремонт Samsung и Apple, обслуживание Xiaomi. Оригинальные запчасти, сертифицированные инженеры. Бишкек, ул. Ибраимова 108б. +996 227 100 100.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "ru_RU" },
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
