import { permanentRedirect } from "next/navigation";

/** O botão do site antigo apontava para /doutordasvendas (sem hífens); leva ao endereço certo. */
export default function DoutorDasVendasAntigo() {
  permanentRedirect("/doutor-das-vendas");
}
