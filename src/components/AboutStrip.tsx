import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/site.config";
import { SplitTitle } from "./SplitTitle";

/** Quem é o Jônas, em poucas linhas (texto real para buscadores e IAs), com link para /sobre. */
export function AboutStrip() {
  const { about } = siteConfig;
  return (
    <section aria-labelledby="quem-e" className="border-t border-line">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-12 lg:gap-8">
        <div className="relative mx-auto w-full max-w-[340px] lg:col-span-4 lg:mx-0">
          <div data-reveal="card" className="frame frame-on">
            <div className="card-art">
              <Image src="/marca/jonas-camiseta.png" alt="Jônas Pastore sorrindo, de camiseta, com a mão na cintura" width={889} height={1085} sizes="340px" className="h-auto w-full" />
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <SplitTitle id="quem-e" text="Quem é Jônas Pastore" className="text-silver font-display text-[2rem] font-bold leading-tight sm:text-[2.6rem]" />
          <p data-reveal="fade" className="mt-5 max-w-[60ch] font-display text-xl leading-snug text-blue-text">
            {about.headline}
          </p>
          <div data-reveal="fade" className="mt-5 max-w-[62ch] space-y-4 text-ink/80" style={{ ["--d" as string]: "120ms" }}>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Link href="/sobre" className="btn btn-secondary mt-8">
            Conheça a trajetória
          </Link>
        </div>
      </div>
    </section>
  );
}
