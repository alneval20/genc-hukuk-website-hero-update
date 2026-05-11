import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Sigorta hukuku, icra hukuku, tazminat ve araç değer kaybı süreçlerine ilişkin genel bilgilendirme yazıları."
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Hukuki süreçlere ilişkin genel bilgilendirmeler"
        description="Bu içerikler hukuki danışmanlık niteliği taşımaz; somut dosya değerlendirmesi için avukatla birebir görüşme yapılmalıdır."
      />
      <section className="bg-ink py-20">
        <div className="container-premium grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="premium-card group flex min-h-[285px] flex-col p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne">{post.category}</p>
              <h2 className="mt-5 font-serif-display text-3xl font-semibold leading-tight text-white">
                {post.title}
              </h2>
              <p className="mt-4 flex-1 text-sm leading-7 text-white/62">{post.description}</p>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/8 pt-5">
                <span className="flex items-center gap-2 text-xs text-white/52">
                  <Clock className="h-4 w-4 text-champagne" aria-hidden="true" />
                  {post.readTime} okuma
                </span>
                <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-champagne">
                  Oku
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
