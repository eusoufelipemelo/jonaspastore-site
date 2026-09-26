import Image from "next/image";
import type { CSSProperties } from "react";
import type { LinkCard } from "@/content/links";

/**
 * Cards de link do site original: a arte inteira é clicável e o botão amarelo "morde" a borda de
 * baixo. No computador viram duas colunas. Ao passar o mouse (ou focar com o teclado) a moldura
 * aberta do logo se desenha em volta da arte.
 */
export function LinkCards({ cards, headingId }: { cards: LinkCard[]; headingId: string }) {
  return (
    <section id="links" aria-labelledby={headingId} className="scroll-mt-20 pb-24 pt-6 sm:pb-32">
      <h2 id={headingId} className="sr-only">
        Links do Jônas Pastore
      </h2>
      <ul className="mx-auto grid max-w-[1140px] gap-x-14 gap-y-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-y-20">
        {cards.map((c, i) => {
          const external = /^https?:/.test(c.href);
          return (
            <li
              key={c.id}
              id={c.id}
              data-reveal="card"
              className="mx-auto w-full max-w-[520px] lg:[&:last-child:nth-child(odd)]:col-span-2"
              style={{ "--d": `${(i % 2) * 110}ms` } as CSSProperties}
            >
              <article className="group">
                <h3 className="sr-only">{c.title}</h3>
                <a
                  href={c.href}
                  {...(external ? { target: "_blank", rel: "noopener" } : {})}
                  className="block rounded-[14px] focus-visible:outline-offset-[14px]"
                >
                  <span className="frame block">
                  <span className="card-art relative block overflow-hidden rounded-[14px] bg-surface-alt shadow-[0_30px_60px_-30px_rgb(57_135_197/0.35)]">
                    <Image
                      src={c.image}
                      alt={c.alt}
                      width={670}
                      height={331}
                      sizes="(min-width: 1024px) 520px, (min-width: 560px) 520px, 100vw"
                      quality={75}
                      className="block h-auto w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.2,0.75,0.15,1)] group-hover:scale-[1.035]"
                    />
                  </span>
                  </span>
                  <span className="relative z-10 -mt-5 flex justify-center">
                    <span className="btn btn-primary min-h-11 min-w-[196px] px-6 text-[0.975rem] shadow-[0_10px_24px_-10px_rgb(0_0_0/0.9)] group-hover:-translate-y-0.5 group-hover:bg-[#ffc13c]">
                      {c.button}
                    </span>
                  </span>
                </a>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
