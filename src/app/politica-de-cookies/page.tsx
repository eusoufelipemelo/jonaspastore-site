import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

const title = "Política de Cookies";
const description = "Quais cookies e armazenamentos o site do Jônas Pastore usa, para quê, e como mudar sua escolha.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/politica-de-cookies" });

export default function CookiesPage() {
  return (
    <LegalPage title={title} intro="O que fica guardado no seu navegador e como mudar sua escolha." path="/politica-de-cookies">
      <h2>Necessários</h2>
      <p>
        O site guarda no seu navegador (armazenamento local) a sua escolha sobre cookies, para não perguntar de novo a
        cada página. Isso não identifica você.
      </p>
      <p>
        Para a contagem agregada de visitas e contatos, o navegador também guarda, só enquanto a aba estiver aberta, de onde você
        chegou ao site (<code>obx_placar</code>). Some quando você fecha a aba e não identifica você.
      </p>

      <h2>Medição (só com o seu aceite)</h2>
      <p>
        Na página do Doutor das Vendas usamos o Pixel do Meta para medir os resultados dos anúncios. Ele só é carregado se você
        clicar em &quot;Aceitar todos&quot; no aviso de cookies. Com &quot;Só os necessários&quot;, o Pixel não é carregado.
      </p>

      <h2>Serviços de terceiros</h2>
      <p>
        O formulário de inscrição do Doutor das Vendas é fornecido pelo LeadConnector e pode usar cookies próprios para funcionar.
        Os sites externos que você abrir pelos links (YouTube, TikTok, WhatsApp, Google Forms, Greenn) seguem as políticas deles.
      </p>

      <h2>Como mudar sua escolha</h2>
      <p>
        Apague os dados deste site nas configurações do seu navegador: o aviso aparece de novo e você escolhe outra vez. Você
        também pode bloquear cookies de terceiros no navegador.
      </p>
    </LegalPage>
  );
}
