import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import type { CSSProperties, ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { MetaPixel } from "@/components/MetaPixel";
import { legalLinks } from "@/components/SiteFooter";
import { SplitTitle } from "@/components/SplitTitle";
import { breadcrumbLd } from "@/lib/jsonld";
import { absoluteUrl } from "@/lib/env";
import { personId, personLd } from "@/lib/person";
import { pageMetadata } from "@/lib/seo";

/*
 * Landing do Doutor das Vendas: textos, links, formulário (LeadConnector) e Pixel do Meta
 * da página original. Identidade própria: Inter, preto e azul #009DFF.
 */

const CHECKOUT = "https://payfast.greenn.com.br/140121";
const SUPORTE = "https://wa.link/17ony9";
const FORM_ID = "gQvAIpQzJFMObvIl7T6E";

const title = "Doutor das Vendas: treinamento de vendas on-line";
const description =
  "Aprenda a vender como um especialista e leve sua empresa para o próximo nível: treinamento on-line de 3 horas com Jônas Pastore, método aplicado por mais de mil alunos.";

export const metadata: Metadata = {
  ...pageMetadata({ title, description, path: "/doutor-das-vendas" }),
  title: { absolute: `${title} | Jônas Pastore` },
};

const aprendizados = [
  "Utilizar os gatilhos mentais para converter mais vendas",
  "Gerar valor antes de quebrar objeções",
  "Sair do oceano vermelho por briga de preço",
  "Técnicas para aumentar o seu ticket médio",
  "Ter lucros REAIS em suas vendas",
];

const cerebro = [
  { name: "Neocórtex", role: "Racional" },
  { name: "Cérebro límbico", role: "Emocional" },
  { name: "Cérebro reptiliano", role: "Instintivo" },
];

const faq = [
  { q: "Não recebi meus ingressos por e-mail, o que fazer?", a: "Entre em contato com nosso suporte pelo WhatsApp: (11) 9 6335-2754." },
  { q: "Quais as formas de pagamento?", a: "Você poderá pagar via Pix ou cartão de crédito parcelado em até 12x." },
];

function Ingresso({ className = "" }: { className?: string }) {
  return (
    <a
      href={CHECKOUT}
      target="_blank"
      rel="noopener"
      className={`inline-flex min-h-[3.25rem] w-full max-w-[300px] items-center justify-center rounded-[6px] bg-ddv px-6 text-[0.95rem] font-extrabold uppercase text-black transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#33b1ff] hover:shadow-[0_14px_34px_-12px_rgb(0_157_255/0.8)] ${className}`}
    >
      Ingresso on-line
    </a>
  );
}

function Azul({ children }: { children: ReactNode }) {
  return <span className="text-ddv">{children}</span>;
}

export default function DoutorDasVendasPage() {
  return (
    <div className="font-landing bg-black text-white [--ease:cubic-bezier(0.2,0.75,0.15,1)]">
      {/* Topo */}
      <section aria-labelledby="ddv-titulo" className="relative isolate overflow-hidden">
        <Image
          src="/ddv/hero.png"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="spotlight -z-10 object-cover object-[75%_center] opacity-60 lg:opacity-100"
          style={{ "--spot-x": "62%", "--spot-y": "30%" } as CSSProperties}
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#000_0%,rgb(0_0_0/0.8)_38%,rgb(0_0_0/0)_65%)] max-lg:bg-[linear-gradient(0deg,#000_12%,rgb(0_0_0/0.55)_100%)]" />
        <div className="mx-auto flex min-h-[min(88svh,760px)] max-w-6xl flex-col justify-center px-5 py-20 sm:px-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ddv/doutor-das-vendas-logo.svg" alt="Doutor das Vendas" width={208} height={65} className="logo-draw h-auto w-[170px] sm:w-[208px]" />
          <h1 id="ddv-titulo" data-reveal-skip className="mt-8 max-w-[15ch] text-[2.3rem] font-extrabold italic leading-[1.12] sm:text-[2.9rem]">
            <SplitTitle as="span" onLoad delay={300} text="O DOUTOR do seu NEGÓCIO, precisa ser VOCÊ!" className="[&_.split-word:nth-child(2)]:text-ddv [&_.split-word:nth-child(5)]:text-ddv [&_.split-word:nth-child(8)]:text-ddv" />
          </h1>
          <p className="rise-in mt-6 max-w-[38ch] text-[1.05rem] font-semibold leading-snug text-white/90" style={{ "--d": "1000ms" } as CSSProperties}>
            Método de vendas comprovado no Brasil, México e Estados Unidos por mais de mil alunos
          </p>
          <div className="rise-in mt-8" style={{ "--d": "1150ms" } as CSSProperties}>
            <Ingresso />
          </div>
        </div>
      </section>

      {/* Faixa azul */}
      <div className="overflow-hidden bg-[linear-gradient(90deg,#0068d1,#009dff_55%,#35b6ff)] py-3.5 text-black">
        <p className="sr-only">Treinamento de Vendas</p>
        <div aria-hidden className="ddv-marquee flex w-max gap-12 whitespace-nowrap text-[1.6rem] font-bold sm:text-[1.9rem]">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className="flex items-center gap-12">
              Treinamento de Vendas
              <span className="size-2 rounded-full bg-black/40" />
            </span>
          ))}
        </div>
      </div>

      {/* Princípio da compra */}
      <section aria-labelledby="ddv-compra" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
        <div data-reveal="card" className="relative">
          <Image src="/ddv/cerebro-recorte.jpg" alt="Ilustração de um cérebro formado por conexões de luz azul" width={880} height={740} sizes="(min-width: 1024px) 50vw, 100vw" className="card-art h-auto w-full" />
        </div>
        <div className="lg:pl-8">
          <SplitTitle id="ddv-compra" text="De onde parte o princípio da compra?" className="max-w-[16ch] text-[2rem] font-bold leading-tight sm:text-[2.4rem] lg:ml-auto lg:text-right" />
          <ul className="mt-10 space-y-8">
            {cerebro.map((c, i) => (
              <li key={c.name} data-reveal="fade" className="ddv-line flex items-center gap-5" style={{ "--d": `${200 + i * 160}ms` } as CSSProperties}>
                <span aria-hidden className="ddv-line-bar h-px flex-1 bg-gradient-to-r from-transparent to-ddv" />
                <span aria-hidden className="size-2 rounded-full bg-ddv shadow-[0_0_14px_2px_rgb(0_157_255/0.7)]" />
                <span className="min-w-[13ch] text-right">
                  <strong className="block text-[1.2rem] font-extrabold italic uppercase text-ddv">{c.name}</strong>
                  <span className="text-[0.95rem] italic text-white/80">{c.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Técnicas */}
      <section aria-labelledby="ddv-tecnicas" className="mx-auto max-w-3xl px-5 pb-16 text-center sm:px-8">
        <SplitTitle id="ddv-tecnicas" text="E se eu te falar que as TÉCNICAS de venda vão muito além disso?" className="mx-auto max-w-[24ch] text-[1.6rem] font-bold leading-snug sm:text-[1.9rem]" />
        <div data-reveal="fade" className="mx-auto mt-8 max-w-md border-y border-ddv/60 py-5">
          <p className="text-[1.35rem] font-bold leading-snug text-ddv">Reciprocidade, afeição, aprovação social entre muitos outros fatores…</p>
        </div>
        <p data-reveal="fade" className="mx-auto mt-8 max-w-[26ch] text-[1.35rem] font-bold leading-snug">
          Você saberia como aplicar cada um deles em uma negociação?
        </p>
      </section>

      {/* Faixa de fotos dos eventos, em movimento lento */}
      <div className="overflow-hidden" aria-label="Fotos de treinamentos e palestras do Jônas Pastore" role="img">
        <div aria-hidden className="ddv-strip flex w-max">
          {[0, 1].map((k) => (
            <Image key={k} src="/ddv/palestras.webp" alt="" width={1920} height={254} sizes="1920px" className="h-[180px] w-auto max-w-none sm:h-[254px]" />
          ))}
        </div>
      </div>

      {/* Mais um ou doutor */}
      <section aria-labelledby="ddv-doutor" className="relative isolate overflow-hidden">
        <Image src="/ddv/retrato.png" alt="Retrato de Jônas Pastore de perfil, em luz baixa" fill sizes="100vw" className="-z-10 object-cover object-[22%_center] opacity-50 lg:opacity-100" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(270deg,#000_0%,rgb(0_0_0/0.85)_42%,rgb(0_0_0/0)_70%)] max-lg:bg-black/60" />
        <div className="mx-auto grid min-h-[620px] max-w-6xl items-center px-5 py-20 sm:px-8 lg:grid-cols-2">
          <div className="lg:col-start-2">
            <SplitTitle id="ddv-doutor" text="Você pode ser só MAIS UM ou ser um DOUTOR." className="max-w-[18ch] text-[2rem] font-bold leading-tight sm:text-[2.3rem] [&_.split-word:last-child]:text-ddv" />
            <p data-reveal="fade" className="mt-6 max-w-[56ch] leading-relaxed text-white/85">
              O Doutor das Vendas é para você que sente que precisa atingir o próximo nível, mas tem visto o faturamento da sua empresa cair a cada mês por falta de vendas. Ele é para VOCÊ que tem estado no modo automático na hora de vender e não consegue quebrar as objeções dos seus clientes, e isso reflete na sua equipe, que tem ficado desmotivada a cada dia.
            </p>
            <div data-reveal="fade" className="mt-8">
              <Ingresso />
            </div>
          </div>
        </div>
      </section>

      {/* O que você aprende */}
      <section aria-labelledby="ddv-aprende" className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <h2 id="ddv-aprende" className="mx-auto max-w-[24ch] text-[1.8rem] font-bold leading-snug sm:text-[2.1rem]">
          Em <Azul>3 horas de conteúdo</Azul> você vai mudar o jogo da sua empresa, aprendendo a:
        </h2>
        <ul className="mx-auto mt-10 max-w-xl space-y-4 rounded-[18px] bg-[#111] px-7 py-8 text-left sm:px-10">
          {aprendizados.map((a, i) => (
            <li key={a} data-reveal="fade" className="flex items-start gap-4 text-[1.05rem]" style={{ "--d": `${i * 90}ms` } as CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/ddv/check.svg" alt="" width={22} height={22} className="mt-0.5 shrink-0" />
              {a}
            </li>
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <Ingresso />
        </div>
      </section>

      {/* Mentor */}
      <section aria-labelledby="ddv-mentor" className="relative isolate overflow-hidden">
        <Image src="/ddv/mentor.png" alt="Jônas Pastore com microfone de lapela, gesticulando durante um treinamento" fill sizes="100vw" className="-z-10 object-cover object-[80%_center] opacity-40 lg:opacity-100" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#000_0%,rgb(0_0_0/0.85)_40%,rgb(0_0_0/0)_68%)] max-lg:bg-black/55" />
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <div className="max-w-[440px]">
            <SplitTitle id="ddv-mentor" text="Seu futuro mentor" className="text-[2rem] font-bold text-ddv sm:text-[2.3rem]" />
            <div data-reveal="fade" className="mt-8 space-y-5 text-[0.98rem] leading-relaxed text-white/85 [&_strong]:font-bold [&_strong]:text-white">
              <p>
                De <strong>frentista de posto de combustível a fundador da Casa 46</strong>, marca de Móveis Personalizados que atingiu importantes resultados como 93% de índice de satisfação de clientes.
              </p>
              <p>
                <strong>Triplicou o ticket médio</strong> em 2 anos e se posicionou na vanguarda do setor na internet com o <strong>Método BVP</strong>.
              </p>
              <p>
                Em sua carreira de relevante ascensão, <strong>auxiliou centenas de empresários no Brasil todo</strong>, com treinamentos e gestão, impactando milhares de profissionais do segmento moveleiro.
              </p>
              <p>
                Participou do processo de <strong>IPO da Unicasa como Gerente Nacional</strong>.
              </p>
              <p>
                Conhece como poucos as dores do segmento, e sabe no detalhe <strong>o que NÃO fazer e o que precisa ser feito</strong> para prosperar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário */}
      <section aria-labelledby="ddv-form" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
        <div>
          <h2 id="ddv-form" className="max-w-[16ch] text-[2.1rem] font-bold leading-[1.12] sm:text-[2.5rem]">
            <Azul>Preencha</Azul> e dê o primeiro passo para ser um <Azul>Doutor das Vendas.</Azul>
          </h2>
          <p className="mt-4 text-[1.4rem] font-bold">Garanta já seu acesso:</p>
        </div>
        <div data-reveal="fade" className="rounded-[10px] bg-white p-2 shadow-[0_30px_70px_-30px_rgb(0_157_255/0.55)]">
          <iframe
            src={`https://api.leadconnectorhq.com/widget/form/${FORM_ID}`}
            style={{ width: "100%", height: 432, border: "none", borderRadius: 3 }}
            id={`inline-${FORM_ID}`}
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="LP Doutor das Vendas"
            data-height="432"
            data-layout-iframe-id={`inline-${FORM_ID}`}
            data-form-id={FORM_ID}
            title="Formulário de inscrição no Doutor das Vendas"
            loading="lazy"
          />
        </div>
        <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="lazyOnload" />
      </section>

      {/* Saiba mais */}
      <section aria-labelledby="ddv-saiba" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-2">
        <div data-reveal="card" className="mx-auto w-full max-w-[400px]">
          <Image src="/marca/jonas-camiseta.png" alt="Jônas Pastore sorrindo, de camiseta verde-escura, com a mão na cintura" width={889} height={1085} sizes="400px" className="card-art h-auto w-full drop-shadow-[0_30px_50px_rgb(0_157_255/0.25)]" />
        </div>
        <div>
          <h2 id="ddv-saiba" className="text-[2rem] font-bold leading-tight sm:text-[2.3rem]">
            Saiba mais sobre o <Azul>treinamento</Azul>
          </h2>
          <div data-reveal="fade" className="mt-6 max-w-[56ch] space-y-5 leading-relaxed text-white/85">
            <p>Muitos empresários lutam para fazer suas empresas crescerem, enfrentam objeções difíceis e trabalham sem uma estrutura de vendas que realmente funcione.</p>
            <p>Aqui, você aprenderá a contornar esses desafios com métodos focados em resultados reais.</p>
            <p>Essa é a oportunidade que a sua empresa precisa para subir de nível, e você, empresário, precisa para sair do comum e se tornar especialista e referência em sua área de atuação.</p>
          </div>
          <div className="mt-8">
            <Ingresso />
          </div>
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section aria-labelledby="ddv-faq" className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
        <div aria-hidden className="mx-auto mb-14 h-px max-w-md bg-gradient-to-r from-transparent via-ddv to-transparent" />
        <h2 id="ddv-faq" className="text-center text-[2rem] font-bold leading-tight sm:text-[2.3rem]">
          <Azul>Perguntas</Azul>
          <br />
          Frequentes
        </h2>
        <div className="mt-10 space-y-3">
          {faq.map((f, i) => (
            <details key={f.q} className="faq-item group rounded-[10px] bg-[#111] px-6" open={i === 0}>
              <summary className="flex min-h-16 items-center justify-between gap-4 py-4 font-semibold text-ddv">
                {f.q}
                <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="shrink-0 transition-transform duration-300 group-open:rotate-180">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <p className="pb-5 text-white/85">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Suporte */}
      <section aria-labelledby="ddv-duvida" className="px-5 pb-20 text-center sm:px-8">
        <h2 id="ddv-duvida" className="text-[2rem] font-bold leading-tight sm:text-[2.3rem]">
          Ficou com
          <br />
          alguma dúvida?
        </h2>
        <p className="mx-auto mt-8 max-w-[28ch] text-[1.3rem] font-bold leading-snug">Entre em contato com nosso time de suporte no botão abaixo.</p>
        <a
          href={SUPORTE}
          target="_blank"
          rel="noopener"
          className="mt-8 inline-flex min-h-14 items-center gap-3 rounded-full border-2 border-[#00C614] px-8 text-[0.95rem] uppercase text-white transition-colors hover:bg-[#00C614]/15"
        >
          <WhatsIcon />
          Fale com nosso suporte
        </a>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-[0.85rem] text-white/60">
        <p>© Copyright {new Date().getFullYear()} Doutor das Vendas | Todos os direitos reservados.</p>
        <ul className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1">
          <li>
            <Link href="/" className="hover:text-white hover:underline">
              Jônas Pastore
            </Link>
          </li>
          {legalLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-white hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3">
          Desenvolvido por:{" "}
          <a href="https://www.outboxgroup.com.br/" target="_blank" rel="noopener" className="font-bold hover:text-white">
            OutBox Soluções Digitais
          </a>
        </p>
      </footer>

      {/* WhatsApp flutuante do suporte */}
      <a
        href={SUPORTE}
        target="_blank"
        rel="noopener"
        aria-label="Falar com o suporte no WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#00C614] text-white shadow-[0_10px_28px_-8px_rgb(0_198_20/0.7)] transition-transform hover:scale-105"
      >
        <WhatsIcon size={28} />
      </a>

      <MetaPixel />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Course",
              "@id": `${absoluteUrl("/doutor-das-vendas")}#curso`,
              name: "Doutor das Vendas",
              description,
              url: absoluteUrl("/doutor-das-vendas"),
              inLanguage: "pt-BR",
              provider: { "@id": personId() },
              instructor: { "@id": personId() },
              teaches: aprendizados,
              hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: "PT3H", instructor: { "@id": personId() } },
              offers: { "@type": "Offer", url: CHECKOUT, category: "Ingresso on-line", availability: "https://schema.org/InStock" },
            },
            {
              "@type": "FAQPage",
              mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
            personLd(),
          ],
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Início", path: "/" },
          { name: "Doutor das Vendas", path: "/doutor-das-vendas" },
        ])}
      />
    </div>
  );
}

function WhatsIcon({ size = 22 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.23-9.43 9.44-9.43a9.37 9.37 0 0 1 6.67 2.77 9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43M20.08 3.9A11.3 11.3 0 0 0 12.05.58C5.8.58.7 5.66.7 11.92c0 2 .52 3.95 1.52 5.67L.6 23.42l5.96-1.56a11.3 11.3 0 0 0 5.48 1.4h.01c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}
