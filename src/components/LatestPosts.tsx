import Link from "next/link";
import type { PostSummary } from "@/lib/outbox";
import { PostCard } from "./PostCard";
import { SplitTitle } from "./SplitTitle";

/** Últimos artigos do blog (OutBox CMS). Sem artigos publicados, a seção não aparece. */
export function LatestPosts({ posts }: { posts: PostSummary[] }) {
  if (!posts.length) return null;
  return (
    <section aria-labelledby="do-blog" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SplitTitle id="do-blog" text="Do blog" className="text-silver font-display text-[2rem] font-bold leading-tight sm:text-[2.6rem]" />
          <Link href="/blog" className="link text-[0.975rem] font-medium text-brand">
            Todos os artigos
          </Link>
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <div key={p.slug} data-reveal="fade">
              <PostCard post={p} headingLevel="h3" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
