import type { Metadata } from "next";
import { AboutStrip } from "@/components/AboutStrip";
import { JsonLd } from "@/components/JsonLd";
import { LatestPosts } from "@/components/LatestPosts";
import { LinkCards } from "@/components/LinkCards";
import { LinkHero } from "@/components/LinkHero";
import { homeCards } from "@/content/links";
import { getPosts } from "@/lib/outbox";
import { linksItemListLd, profilePageLd } from "@/lib/person";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/site.config";

// Regera a página a cada 5 min (os últimos artigos também são atualizados pelo webhook).
export const revalidate = 300;

const title = "Jônas Pastore: mentoria, vendas e gestão para empresários";

export const metadata: Metadata = {
  ...pageMetadata({ title, description: siteConfig.description, path: "/" }),
  title: { absolute: title },
};

export default async function HomePage() {
  const { posts } = await getPosts({ page: 1, perPage: 3 });
  return (
    <>
      <LinkHero />
      <LinkCards cards={homeCards} headingId="links-titulo" />
      <AboutStrip />
      <LatestPosts posts={posts} />
      <JsonLd data={profilePageLd("/", title)} />
      <JsonLd data={linksItemListLd(homeCards)} />
    </>
  );
}
