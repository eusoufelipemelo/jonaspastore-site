"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { whatsappUrl } from "@/lib/format";
import { siteConfig } from "@/site.config";
import { SiteNav } from "./SiteNav";

/** Páginas que abrem com o logo grande no topo: o logo do cabeçalho só aparece depois de rolar. */
const HERO_LOGO = ["/", "/links"];

/**
 * Cabeçalho fixo e transparente sobre o topo; ganha fundo preto translúcido ao rolar.
 * O menu do celular fica FORA deste <header> (ver SiteNav): o backdrop-filter criaria
 * um bloco de contenção para o menu em position: fixed.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const wa = whatsappUrl(siteConfig.contact.whatsapp, siteConfig.contact.whatsappMessage);
  const heroLogo = HERO_LOGO.includes(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showLogo = !heroLogo || scrolled;

  return (
    <SiteNav
      links={siteConfig.nav}
      whatsappHref={wa}
      ctaLabel="Fale comigo"
      header={(menu) => (
        <header
          className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-500 ${
            scrolled ? "border-b border-white/10 bg-black/75 backdrop-blur-md" : "border-b border-transparent bg-transparent"
          }`}
        >
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-6">
            <Link
              href="/"
              aria-label={`${siteConfig.name}, página inicial`}
              tabIndex={showLogo ? undefined : -1}
              className={`rounded-md transition-[opacity,transform] duration-500 ${showLogo ? "opacity-100" : "pointer-events-none -translate-y-1 opacity-0"}`}
            >
              <Image src={siteConfig.logo.src} alt="" width={siteConfig.logo.width} height={siteConfig.logo.height} className="h-9 w-auto" />
            </Link>
            {menu}
          </div>
        </header>
      )}
    />
  );
}
