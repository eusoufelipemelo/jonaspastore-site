"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import type { NavLink } from "@/site.config";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./icons";

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Navegação principal. `header` recebe os controles (links + botões) e devolve o <header>;
 * o menu do celular é renderizado como irmão dele, fora do bloco com backdrop-filter.
 */
export function SiteNav({
  links,
  whatsappHref,
  ctaLabel,
  header,
}: {
  links: NavLink[];
  whatsappHref: string | null;
  ctaLabel: string;
  header: (menu: ReactNode) => ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // fecha o menu ao trocar de página
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [open]);

  const controls = (
    <div className="flex items-center gap-6">
      <nav aria-label="Principal" className="hidden lg:block">
        <ul className="flex items-center gap-1">
          {links.map((l) => {
            const active = isActive(pathname, l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-3 py-2 text-[0.95rem] font-medium transition-colors ${active ? "text-brand" : "text-ink/75 hover:text-ink"}`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        {whatsappHref ? (
          <a href={whatsappHref} target="_blank" rel="noopener" className="btn btn-primary hidden min-h-10 px-4 text-[0.9rem] sm:inline-flex">
            <WhatsAppIcon />
            {ctaLabel}
          </a>
        ) : null}
        <button
          type="button"
          className="inline-grid size-11 place-items-center rounded-md text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon width={24} height={24} /> : <MenuIcon width={24} height={24} />}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {header(controls)}
      <div id="menu-mobile" hidden={!open} className="fixed inset-x-0 bottom-0 top-16 z-30 overflow-y-auto bg-black sm:top-[4.5rem] lg:hidden" data-lenis-prevent>
        <nav aria-label="Principal (celular)" className="mx-auto max-w-6xl px-4 pb-8 pt-4 sm:px-6">
          <ul className="divide-y divide-white/10">
            {links.map((l, i) => (
              <li key={l.href} className="rise-in" style={{ "--d": `${i * 60}ms` } as CSSProperties}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(pathname, l.href) ? "page" : undefined}
                  className="flex min-h-16 items-center font-display text-2xl font-semibold text-ink aria-[current=page]:text-brand"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          {whatsappHref ? (
            <a href={whatsappHref} target="_blank" rel="noopener" className="btn btn-primary mt-6 w-full">
              <WhatsAppIcon />
              {ctaLabel}
            </a>
          ) : null}
        </nav>
      </div>
    </>
  );
}
