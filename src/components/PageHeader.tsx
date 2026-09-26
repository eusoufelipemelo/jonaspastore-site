import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Container } from "./Container";
import { SplitTitle } from "./SplitTitle";

/**
 * Cabeçalho das páginas internas: trilha, h1 em prata (a cor do logo) e texto de apoio,
 * com um fio azul da marca no pé. Deixa espaço para o cabeçalho fixo.
 */
export function PageHeader({ title, intro, crumbs, children }: { title: string; intro?: string; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-[radial-gradient(120%_90%_at_85%_0%,rgb(57_135_197/0.16),transparent_60%)]">
      <Container className="pb-12 pt-28 sm:pb-16 sm:pt-36">
        <Breadcrumbs items={crumbs} />
        <SplitTitle as="h1" onLoad text={title} className="text-silver mt-6 max-w-3xl font-display text-[2.3rem] font-bold leading-[1.1] sm:text-5xl" />
        {intro ? (
          <p data-reveal="fade" className="mt-5 max-w-2xl text-lg leading-relaxed text-muted" style={{ ["--d" as string]: "300ms" }}>
            {intro}
          </p>
        ) : null}
        {children}
      </Container>
    </header>
  );
}
