import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/site.config";

const title = "Política de Privacidade";
const description = "Como o site do Jônas Pastore trata dados pessoais: o que é coletado, para quê, com quem é compartilhado e como exercer seus direitos pela LGPD.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/politica-de-privacidade" });

export default function PrivacidadePage() {
  return (
    <LegalPage title={title} intro="O que acontece com os seus dados quando você usa este site." path="/politica-de-privacidade">
      <h2>Quem é o controlador</h2>
      <p>
        Este site é mantido por {siteConfig.legalName}, CNPJ {siteConfig.cnpj}, com sede em São Paulo/SP, responsável pelos
        conteúdos de Jônas Pastore, da Escola de Planejados e do treinamento Doutor das Vendas. Para qualquer assunto sobre
        dados pessoais, fale pelo WhatsApp {siteConfig.contact.phone}.
      </p>

      <h2>Que dados coletamos</h2>
      <ul>
        <li>
          <strong>Formulário do Doutor das Vendas:</strong> nome, WhatsApp e e-mail que você preenche para garantir sua vaga.
        </li>
        <li>
          <strong>Conversas pelo WhatsApp:</strong> o que você decidir enviar ao clicar nos botões de contato.
        </li>
        <li>
          <strong>Medição de campanhas:</strong> na página do Doutor das Vendas, e só se você aceitar, o Pixel do Meta registra
          a visita para medir anúncios.
        </li>
        <li>
          <strong>Placar de visitas e contatos:</strong> o sistema de conteúdo da OutBox conta, de forma agregada, de onde as
          visitas chegam (por exemplo, uma busca no Google) e os cliques nos botões de contato, sem cookie, sem guardar o seu IP e
          sem identificar você.
        </li>
        <li>
          <strong>Registros técnicos:</strong> endereço IP, navegador e páginas acessadas, guardados pelo servidor de hospedagem
          por segurança.
        </li>
      </ul>
      <p>Os links para sites externos (Escola de Planejados, Casa 46, YouTube, TikTok, Google Forms e pagamento) levam a serviços com políticas próprias.</p>

      <h2>Para que usamos</h2>
      <ul>
        <li>Responder ao seu contato e enviar as informações do treinamento que você pediu (execução de contrato e procedimentos preliminares, art. 7º, V, da LGPD);</li>
        <li>Medir o resultado das campanhas, com o seu consentimento (art. 7º, I);</li>
        <li>Manter o site seguro e funcionando e saber, em números agregados, de onde vêm as visitas e os contatos (legítimo interesse, art. 7º, IX).</li>
      </ul>

      <h2>Com quem compartilhamos</h2>
      <ul>
        <li>LeadConnector (plataforma de CRM), que recebe os dados do formulário;</li>
        <li>WhatsApp (Meta), quando você inicia uma conversa, e o Pixel do Meta, se você aceitar;</li>
        <li>Greenn, a plataforma de pagamento do ingresso, quando você compra;</li>
        <li>O provedor de hospedagem do site e a OutBox Soluções Digitais, que desenvolve e mantém o site.</li>
      </ul>
      <p>Não vendemos dados pessoais.</p>

      <h2>Por quanto tempo guardamos</h2>
      <p>
        Os dados de contato ficam guardados enquanto houver relacionamento com você ou pelo prazo exigido por lei. Os registros
        técnicos do servidor são mantidos por até 6 meses (Marco Civil da Internet, art. 15).
      </p>

      <h2>Seus direitos</h2>
      <p>
        Você pode pedir acesso, correção, exclusão ou portabilidade dos seus dados e revogar o consentimento a qualquer momento.
        Veja como em <Link href="/lgpd">LGPD: seus direitos</Link>.
      </p>
    </LegalPage>
  );
}
