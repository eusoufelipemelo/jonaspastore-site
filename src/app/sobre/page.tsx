import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { CtaBlock } from "@/components/CtaBlock";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SplitTitle } from "@/components/SplitTitle";
import { profilePageLd } from "@/lib/person";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/site.config";

const title = "Quem é Jônas Pastore";
const description =
  "De frentista a fundador da Casa 46: a trajetória de Jônas Pastore, que triplicou o ticket médio com o Método BVP e hoje mentora empresários do setor moveleiro.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/sobre" });

/** Trajetória (texto da seção "Seu futuro mentor" da landing original). */
const marcos = [
  {
    title: "De frentista a fundador da Casa 46",
    text: "Começou como frentista de posto de combustível e fundou a Casa 46, marca de móveis personalizados que atingiu 93% de índice de satisfação de clientes.",
  },
  {
    title: "Ticket médio triplicado com o Método BVP",
    text: "Triplicou o ticket médio em 2 anos e posicionou a marca na vanguarda do setor na internet com o Método BVP.",
  },
  {
    title: "Centenas de empresários no Brasil todo",
    text: "Em uma carreira de ascensão, auxiliou centenas de empresários com treinamentos e gestão, impactando milhares de profissionais do segmento moveleiro.",
  },
  {
    title: "IPO da Unicasa",
    text: "Participou do processo de IPO da Unicasa como Gerente Nacional.",
  },
];

export default function SobrePage() {
  return (
    <>
      <PageHeader
        title={title}
        intro="Conhece como poucos as dores do segmento de móveis planejados, e sabe no detalhe o que não fazer e o que precisa ser feito para prosperar."
        crumbs={[
          { name: "Início", path: "/" },
          { name: "Sobre", path: "/sobre" },
        ]}
      />

      <Container className="grid gap-14 py-20 sm:py-28 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div data-reveal="card" className="frame frame-on mx-auto max-w-[420px]">
              <div className="card-art overflow-hidden rounded-[14px]">
                <Image
                  src="/ddv/mentor.png"
                  alt="Jônas Pastore de perfil, com microfone, gesticulando durante uma palestra"
                  width={1920}
                  height={960}
                  sizes="(min-width: 1024px) 420px, 100vw"
                  className="aspect-[4/5] h-auto w-full object-cover object-[78%_50%]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <SplitTitle text="A trajetória" className="text-silver font-display text-3xl font-bold sm:text-4xl" />
          <ol className="mt-10 space-y-10 border-l border-line pl-7">
            {marcos.map((m, i) => (
              <li key={m.title} data-reveal="fade" className="relative" style={{ ["--d" as string]: `${i * 90}ms` }}>
                <span aria-hidden className="absolute -left-[33px] top-2 size-[11px] rounded-full border-2 border-brand bg-black" />
                <h3 className="font-display text-xl font-semibold text-ink">{m.title}</h3>
                <p className="mt-2 max-w-[60ch] text-ink/75">{m.text}</p>
              </li>
            ))}
          </ol>

          <SplitTitle text="Como trabalha hoje" className="text-silver mt-20 font-display text-3xl font-bold sm:text-4xl" />
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {siteConfig.services.map((s) => (
              <li key={s.title} data-reveal="fade" className="py-6">
                <h3 className="font-display text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-1.5 max-w-[60ch] text-ink/75">{s.description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-ink/75">
            Quer ver todos os caminhos?{" "}
            <Link href="/#links" className="link text-brand">
              Acesse os links
            </Link>{" "}
            ou conheça o{" "}
            <Link href="/doutor-das-vendas" className="link text-brand">
              Doutor das Vendas
            </Link>
            .
          </p>
        </div>
      </Container>

      <Container className="pb-24">
        <CtaBlock />
      </Container>
      <JsonLd data={profilePageLd("/sobre", title, "AboutPage")} />
    </>
  );
}
