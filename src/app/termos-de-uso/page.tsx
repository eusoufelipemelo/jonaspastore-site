import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/site.config";

const title = "Termos de Uso";
const description = "Condições de uso do site do Jônas Pastore: conteúdo, links externos, marcas, imagens e foro.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/termos-de-uso" });

export default function TermosPage() {
  return (
    <LegalPage title={title} intro="As regras para usar este site." path="/termos-de-uso">
      <h2>Sobre o site</h2>
      <p>
        Este site apresenta Jônas Pastore, seus treinamentos, mentorias, palestras e canais, e é mantido por {siteConfig.legalName},
        CNPJ {siteConfig.cnpj}. Ao usá-lo, você concorda com estes termos.
      </p>

      <h2>Conteúdo informativo</h2>
      <p>
        Os textos e artigos têm caráter informativo e não substituem uma consultoria para o seu caso. Resultados citados são do
        próprio Jônas Pastore e não são garantia de resultado para outras empresas.
      </p>

      <h2>Compras e inscrições</h2>
      <p>
        A compra de ingressos é feita na plataforma de pagamento indicada no botão, com as condições apresentadas por ela no
        momento da compra.
      </p>

      <h2>Marcas e imagens</h2>
      <p>
        O nome, a imagem de Jônas Pastore, as marcas Doutor das Vendas, Escola de Planejados e Casa 46, as fotos e as artes do site
        pertencem aos seus titulares. Não é permitido copiá-los ou usá-los sem autorização.
      </p>

      <h2>Links externos</h2>
      <p>Os links para outros sites são oferecidos por conveniência. Não respondemos pelo conteúdo e pelas políticas desses sites.</p>

      <h2>Disponibilidade</h2>
      <p>Trabalhamos para manter o site no ar, mas ele pode ficar indisponível para manutenção ou por falhas fora do nosso controle.</p>

      <h2>Foro</h2>
      <p>Fica eleito o foro da comarca de São Paulo/SP para resolver qualquer questão relacionada a estes termos.</p>
    </LegalPage>
  );
}
