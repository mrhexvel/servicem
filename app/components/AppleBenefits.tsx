import { BrandMark, Reveal } from "./ui";

export function AppleBenefits() {
  return (
    <section className="relative bg-white px-5 py-16 text-center text-black lg:py-24">
      <Reveal>
        <h2 className="mx-auto max-w-[1100px] text-[clamp(1.625rem,5vw,4rem)] font-semibold leading-[1.1] tracking-[-0.045em] text-balance">
          Почему стоит выбрать<br /> авторизованный сервис&nbsp;Apple?
        </h2>
        <img
          src="/brands/apple-devices.jpg"
          alt=""
          width={2160}
          height={742}
          loading="lazy"
          className="mx-auto mt-10 w-full max-w-[1080px] lg:mt-20"
        />
      </Reveal>
      <Reveal className="mt-7 lg:mt-12">
        <ul className="list-inside list-disc space-y-2 text-[clamp(1rem,2.3vw,1.875rem)] leading-snug tracking-tight text-balance">
          <li>Сертифицированные специалисты Apple</li>
          <li>Оригинальные запчасти Apple</li>
          <li>Ремонт по стандартам Apple</li>
        </ul>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6 lg:mt-16">
          <BrandMark />
          <p className="text-base font-medium leading-tight sm:border-l sm:pl-6 sm:text-left sm:text-lg">
            Авторизованный<br /> сервисный центр Apple
          </p>
        </div>
      </Reveal>
    </section>
  );
}
