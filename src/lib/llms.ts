import "server-only";
import { absoluteUrl } from "@/lib/env";
import type { PostSummary } from "@/lib/outbox";
import { siteConfig } from "@/site.config";

/** llms.txt de reserva (quando o CMS não responde), montado com o site.config.ts. */
export function fallbackLlms(posts: PostSummary[], full: boolean): string {
  const c = siteConfig.contact;
  const a = c.address;
  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    siteConfig.tagline,
    "",
    "## Contato",
    "",
    c.phone ? `- Telefone: ${c.phone}` : "",
    c.whatsapp ? `- WhatsApp: https://wa.me/${c.whatsapp.replace(/\D/g, "")}` : "",
    c.email ? `- E-mail: ${c.email}` : "",
    a.street ? `- Endereço: ${a.street}, ${a.neighborhood ? `${a.neighborhood}, ` : ""}${a.city}/${a.state}` : "",
    c.hours ? `- Horário: ${c.hours}` : "",
    c.areaServed ? `- Região atendida: ${c.areaServed}` : "",
    "",
    "## Páginas",
    "",
    `- [Início](${absoluteUrl("/")}): ${siteConfig.tagline}`,
    `- [Sobre](${absoluteUrl("/sobre")}): ${siteConfig.about.headline}`,
    `- [Doutor das Vendas](${absoluteUrl("/doutor-das-vendas")}): treinamento on-line de vendas de 3 horas com Jônas Pastore`,
    `- [Links](${absoluteUrl("/links")}): Comunidade Escola de Planejados, Imersão A Revolução, mentoria, treinamentos e canais`,
    `- [Blog](${absoluteUrl("/blog")}): ${siteConfig.blog.description}`,
  ];
  if (full) {
    lines.push("", "## O que o Jônas Pastore oferece", "");
    for (const s of siteConfig.services) lines.push(`### ${s.title}`, "", s.description, "");
    lines.push("## Sobre", "", ...siteConfig.about.paragraphs.flatMap((p) => [p, ""]));
  }
  if (posts.length) {
    lines.push("", "## Artigos", "");
    for (const p of posts) {
      const summary = (full ? (p.answerSummary ?? p.excerpt) : p.excerpt).replace(/\s+/g, " ").trim();
      lines.push(`- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)})${summary ? `: ${summary}` : ""}`);
    }
  }
  return `${lines.filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n").trim()}\n`;
}
