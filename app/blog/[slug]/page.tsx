import type { Metadata } from "next";
import { readdir } from "fs/promises";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPost, formatDate } from "@/lib/posts";
import { Icon } from "@/components/icons";

interface BlogPostProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const dir = path.join(process.cwd(), "app/blog/posts");
    const filenames = await readdir(dir);
    return filenames
      .filter((name) => name.endsWith(".mdx"))
      .map((filename) => ({ slug: filename.replace(".mdx", "") }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };

  // Use the post's cover for social/RSS previews when it has one. When it
  // doesn't, clear images so nothing (like the site-wide hero portrait) is
  // inherited and shown as a fake cover.
  const images = post.cover
    ? [{ url: post.cover, alt: post.coverAlt || post.title }]
    : [];

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      images,
    },
    twitter: {
      card: post.cover ? "summary_large_image" : "summary",
      title: post.title,
      description: post.description,
      images,
    },
  };
}

export default async function BlogPost({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-10">
      <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-sm text-[var(--ink-faint)] transition-colors hover:text-[var(--ink)]"
          >
            <Icon.arrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Back to blog
          </Link>

          <dl className="mt-8 space-y-6 border-t border-[var(--line)] pt-6">
            <div>
              <dt className="mb-1.5 text-sm text-[var(--ink-faint)]">Published</dt>
              <dd className="text-sm text-[var(--ink)]">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </dd>
            </div>
            {post.tags.length > 0 && (
              <div>
                <dt className="mb-1.5 text-sm text-[var(--ink-faint)]">Tags</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--line)] px-2 py-0.5 text-xs text-[var(--ink-faint)]"
                    >
                      {tag}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </aside>

        <article className="min-w-0">
          <header className="mb-10">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              {post.title}
            </h1>
            {post.description && (
              <p className="mt-4 max-w-2xl text-lg text-[var(--ink-dim)]">
                {post.description}
              </p>
            )}
          </header>

          {post.cover ? (
            <figure className="mb-10">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--line)]">
                <Image
                  src={post.cover}
                  alt={post.coverAlt || post.title}
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-cover"
                />
              </div>
            </figure>
          ) : (
            <hr className="mb-10 border-[var(--line)]" />
          )}

          <div className="prose max-w-[72ch]">
            <MDXRemote source={post.content} />
          </div>

          <hr className="my-12 border-[var(--line)]" />

          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-sm text-[var(--ink-faint)] transition-colors hover:text-[var(--ink)]"
          >
            <Icon.arrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            All posts
          </Link>
        </article>
      </div>
    </div>
  );
}
