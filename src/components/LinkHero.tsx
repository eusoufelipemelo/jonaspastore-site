import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { siteConfig } from "@/site.config";
import { SplitTitle } from "./SplitTitle";

/**
 * Topo da página de links, com a mesma composição do site original:
 * logo, frase, "Descubra seus próximos passos." e o botão que desce até os cards.
 * No computador a foto ocupa a direita; no celular vem o retrato em pé entre a frase e o botão.
 * Movimento único da página: a luz acende no rosto (refletor) enquanto o título sobe.
 */
export function LinkHero({ headingId = "topo" }: { headingId?: string }) {
  const { home, logo } = siteConfig;
  const {
    props: { srcSet: desktopSet, ...desktop },
  } = getImageProps({
    src: "/marca/hero-desktop.png",
    alt: home.heroImageAlt,
    width: 1920,
    height: 860,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <section aria-labelledby={headingId} className="relative isolate overflow-hidden">
      {/* Computador: foto horizontal à direita, fundida ao preto */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden lg:block">
        <picture>
          <source media="(min-width: 1024px)" srcSet={desktopSet} />
          <img {...desktop} alt="" className="spotlight h-full w-full object-cover object-[72%_20%]" style={{ "--spot-x": "68%", "--spot-y": "30%" } as CSSProperties} />
        </picture>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#000_0%,rgb(0_0_0/0.85)_30%,rgb(0_0_0/0)_58%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="mx-auto grid max-w-6xl px-4 pb-14 pt-24 sm:px-6 lg:min-h-[min(92svh,860px)] lg:grid-cols-12 lg:items-center lg:pb-24 lg:pt-28">
        <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo.src} alt={siteConfig.name} width={logo.width} height={logo.height} className="logo-draw h-auto w-[150px] sm:w-[180px]" />

          <SplitTitle
            as="h1"
            id={headingId}
            text={home.heroTitle}
            delay={350}
            onLoad
            className="mt-9 max-w-[24ch] font-display text-[1.75rem] font-bold leading-[1.18] tracking-[0.01em] text-[#E5E5E5] sm:text-[2.4rem] lg:text-[2.65rem] xl:text-[3rem]"
          />

          {/* Celular: o retrato em pé, como no original */}
          <div className="relative -mx-4 mt-8 w-[calc(100%+2rem)] max-w-[420px] lg:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/marca/hero-mobile.png"
              alt={home.heroImageAlt}
              width={390}
              height={542}
              fetchPriority="high"
              className="spotlight h-auto w-full"
              style={{ "--spot-x": "52%", "--spot-y": "34%" } as CSSProperties}
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent" />
          </div>

          <p className="rise-in mt-2 font-sans text-[1.25rem] text-blue-text sm:text-[1.375rem] lg:mt-8" style={{ "--d": "1100ms" } as CSSProperties}>
            {home.heroText}
          </p>
          <a href="#links" className="btn btn-primary rise-in mt-7 min-h-[3.1rem] px-7 text-[1.05rem]" style={{ "--d": "1250ms" } as CSSProperties}>
            {home.primaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
