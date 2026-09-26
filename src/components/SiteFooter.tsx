import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/site.config";
import { BackToTop } from "./BackToTop";

export const legalLinks = [
  { label: "Política de Privacidade", href: "/politica-de-privacidade" },
  { label: "Política de Cookies", href: "/politica-de-cookies" },
  { label: "LGPD: seus direitos", href: "/lgpd" },
  { label: "Termos de Uso", href: "/termos-de-uso" },
];

/** Rodapé: navegação, redes, documentos legais e as linhas de copyright do site original. */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-auto border-t border-[#1a1a2e] bg-black">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-10 pt-14 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label={`${siteConfig.name}, página inicial`} className="inline-block rounded-md">
            <Image src={siteConfig.logo.src} alt="" width={siteConfig.logo.width} height={siteConfig.logo.height} className="h-12 w-auto" />
          </Link>
          <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-muted">{siteConfig.tagline}</p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="font-display text-sm font-semibold text-ink">Navegação</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {[{ label: "Início", href: "/" }, ...siteConfig.nav].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted underline-offset-4 hover:text-ink hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
            {siteConfig.social.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener me" className="text-muted underline-offset-4 hover:text-ink hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Documentos legais">
          <h2 className="font-display text-sm font-semibold text-ink">Privacidade</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted underline-offset-4 hover:text-ink hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/[0.07]">
        <div className="mx-auto max-w-6xl px-4 py-7 text-center text-[0.85rem] leading-relaxed text-muted sm:px-6">
          <p>Copyright © {year} - Escola de Planejados - Todos os direitos reservados.</p>
          <p>CNPJ: {siteConfig.cnpj}</p>
          <p className="mt-2">
            <strong className="font-bold">Desenvolvido por:</strong>{" "}
            <a href="https://www.outboxgroup.com.br/" target="_blank" rel="noopener" className="hover:text-ink hover:underline">
              OutBox Soluções Digitais
            </a>
          </p>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
