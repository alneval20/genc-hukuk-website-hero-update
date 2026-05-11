import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { blogPosts } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: "Blog"
    };
  }

  return {
    title: post.title,
    description: post.description
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="bg-ink pb-20 pt-36 md:pt-44">
      <div className="container-premium max-w-4xl">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-champagne">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Bloga dön
        </Link>
        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.3em] text-champagne">{post.category}</p>
        <h1 className="mt-5 font-serif-display text-5xl font-semibold tracking-normal text-white text-balance md:text-7xl">
          {post.title}
        </h1>
        <p className="mt-6 text-lg leading-8 text-white/68">{post.description}</p>
        <div className="mt-7 flex items-center gap-2 border-y border-champagne/18 py-4 text-sm text-white/56">
          <Clock className="h-4 w-4 text-champagne" aria-hidden="true" />
          {post.readTime} okuma süresi
        </div>
        <div className="prose prose-lg mt-10 max-w-none prose-p:leading-9 prose-p:text-ink/70 prose-headings:font-serif-display prose-headings:text-ink">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2>Hukuki değerlendirme neden önemlidir?</h2>
          <p>
            Süreçlerde süreler, belge niteliği, başvuru yolu ve talep kalemleri dosyadan dosyaya farklılık
            gösterebilir. Bu nedenle genel bilgilendirme yerine somut dosya içeriği üzerinden değerlendirme
            yapılması gerekir.
          </p>
        </div>
      </div>
    </article>
  );
}
