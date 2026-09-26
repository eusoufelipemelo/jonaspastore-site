import { absoluteUrl, siteUrl } from "@/lib/env";
import { organizationId, websiteId } from "@/lib/jsonld";
import { siteConfig } from "@/site.config";

export const personId = () => `${siteUrl()}/#jonas-pastore`;

/**
 * Jônas Pastore como Person no schema.org (a entidade principal do site).
 * Só fatos publicados no site original: trajetória, empresas e perfis oficiais.
 */
export function personLd(): Record<string, unknown> {
  return {
    "@type": "Person",
    "@id": personId(),
    name: "Jônas Pastore",
    alternateName: "Jonas Pastore",
    url: absoluteUrl("/sobre"),
    image: absoluteUrl("/marca/hero-mobile.png"),
    description: siteConfig.about.expert.bio,
    jobTitle: "Mentor de empresários, palestrante e fundador da Casa 46",
    sameAs: siteConfig.social.map((s) => s.href),
    founder: [
      { "@type": "Organization", name: "Casa 46", url: "https://www.casa46.com.br" },
      { "@type": "EducationalOrganization", name: "Escola de Planejados", url: "https://www.escoladeplanejados.com.br" },
    ],
    knowsAbout: ["Vendas", "Gestão de empresas", "Móveis planejados", "Setor moveleiro", "Ticket médio", "Mentoria empresarial", "Método BVP"],
    worksFor: { "@id": organizationId() },
  };
}

/** Página de perfil (Home, /links e /sobre): WebPage/ProfilePage que aponta para a pessoa. */
export function profilePageLd(path: string, name: string, type: "ProfilePage" | "AboutPage" = "ProfilePage"): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${absoluteUrl(path)}#webpage`,
        url: absoluteUrl(path),
        name,
        inLanguage: siteConfig.language,
        isPartOf: { "@id": websiteId() },
        mainEntity: { "@id": personId() },
      },
      personLd(),
    ],
  };
}

/** Lista dos cards como ItemList (cada destino com nome e descrição). */
export function linksItemListLd(items: { title: string; alt: string; href: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Links do Jônas Pastore",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.title,
      description: c.alt,
      url: c.href.startsWith("/") ? absoluteUrl(c.href) : c.href,
    })),
  };
}
