import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/site.config";

/** Logo do cliente (site.config.ts > logo) ou, sem arquivo, o nome como logotipo. */
export function Logo({ inverse = false }: { inverse?: boolean }) {
  const { logo, name } = siteConfig;
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 rounded-md" aria-label={`${name}, página inicial`}>
      {logo.src ? (
        <Image src={logo.src} alt="" width={logo.width} height={logo.height} priority className="h-9 w-auto" />
      ) : (
        <>
          <span
            aria-hidden
            className={`grid size-9 place-items-center rounded-[calc(var(--radius)*0.8)] font-display text-lg font-bold ${
              inverse ? "bg-brand-contrast text-brand" : "bg-brand text-brand-contrast"
            }`}
          >
            {name.trim().charAt(0).toUpperCase()}
          </span>
          <span className={`font-display text-lg font-bold tracking-tight ${inverse ? "text-surface" : "text-ink"}`}>{name}</span>
        </>
      )}
    </Link>
  );
}
