import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LinkCards } from "@/components/LinkCards";
import { LinkHero } from "@/components/LinkHero";
import { bioCards } from "@/content/links";
import { linksItemListLd, profilePageLd } from "@/lib/person";
import { pageMetadata } from "@/lib/seo";

const title = "Links";
const description = "Acesse os links do Jônas Pastore e descubra seus próximos passos: Comunidade Escola de Planejados, Imersão A Revolução, Doutor das Vendas, mentoria e canais.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/links" });

/** Página da bio (versão /links do site original). */
export default function LinksPage() {
  return (
    <>
      <LinkHero />
      <LinkCards cards={bioCards} headingId="links-titulo" />
      <JsonLd data={profilePageLd("/links", "Links do Jônas Pastore")} />
      <JsonLd data={linksItemListLd(bioCards)} />
    </>
  );
}
