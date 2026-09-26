import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/site.config";

const title = "LGPD: seus direitos";
const description = "Os direitos que a Lei Geral de Proteção de Dados garante sobre os seus dados e como exercê-los no site do Jônas Pastore.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/lgpd" });

export default function LgpdPage() {
  return (
    <LegalPage title={title} intro="O que a Lei Geral de Proteção de Dados garante a você e como pedir." path="/lgpd">
      <h2>O que você pode pedir (art. 18)</h2>
      <ul>
        <li>Confirmação de que tratamos dados seus e acesso a eles;</li>
        <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
        <li>Anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos;</li>
        <li>Portabilidade dos dados a outro fornecedor;</li>
        <li>Eliminação dos dados tratados com o seu consentimento;</li>
        <li>Informação sobre com quem compartilhamos seus dados;</li>
        <li>Revogação do consentimento.</li>
      </ul>

      <h2>Como pedir</h2>
      <p>
        Envie o pedido pelo WhatsApp {siteConfig.contact.phone}, dizendo seu nome e o que deseja. Podemos pedir uma confirmação
        de identidade antes de atender, para proteger você.
      </p>

      <h2>Prazo de resposta</h2>
      <p>
        Respondemos à confirmação de existência ou ao acesso aos dados em até 15 dias, como prevê o art. 19 da LGPD. Os demais
        pedidos são atendidos no menor prazo possível.
      </p>

      <h2>Se não ficar satisfeito</h2>
      <p>
        Você pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD) pelo site{" "}
        <a href="https://www.gov.br/anpd" target="_blank" rel="noopener">
          gov.br/anpd
        </a>
        .
      </p>
    </LegalPage>
  );
}
