import type { ComponentType } from "react";

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  /** Optional cover image, e.g. "/images/blog/my-post.jpg". */
  cover?: string;
  /** Optional alt text for the cover; falls back to the title. */
  coverAlt?: string;
}

export interface Post extends PostMeta {
  Content: ComponentType;
}

interface MdxPostModule {
  default: ComponentType;
  frontmatter?: Record<string, unknown>;
}

const postModules = import.meta.glob<MdxPostModule>("../app/blog/posts/*.mdx", {
  eager: true,
});

function toMeta(filename: string, data: Record<string, unknown>): PostMeta {
  const cover = (data.cover as string) || (data.image as string) || undefined;
  return {
    slug: filename.replace(/\.mdx?$/, ""),
    title: (data.title as string) || "Untitled",
    description: (data.description as string) || "",
    date: (data.date as string) || "",
    tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
    cover: cover ? cover.trim() : undefined,
    coverAlt: (data.coverAlt as string) || undefined,
  };
}

const allPosts: Post[] = Object.entries(postModules)
  .map(([filePath, mod]) => {
    const filename = filePath.split("/").pop() ?? filePath;
    return {
      ...toMeta(filename, mod.frontmatter ?? {}),
      Content: mod.default,
    };
  })
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

const postsBySlug = new Map(allPosts.map((post) => [post.slug, post]));

export async function getAllPosts(): Promise<PostMeta[]> {
  return allPosts.map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    tags: post.tags,
    cover: post.cover,
    coverAlt: post.coverAlt,
  }));
}

export async function getPost(slug: string): Promise<Post | null> {
  return postsBySlug.get(slug) ?? null;
}

export function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
