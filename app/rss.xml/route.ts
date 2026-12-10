import {
  absoluteImageUrl,
  escapeXml,
  feedDescription,
  feedTitle,
  formatRssDate,
  getFeedPosts,
  imageMimeType,
  siteUrl,
} from "@/lib/feed";

export const dynamic = "force-static";

export async function GET() {
  const posts = await getFeedPosts();
  const lastBuildDate = posts[0]?.date
    ? formatRssDate(posts[0].date)
    : new Date().toUTCString();

  const items = posts
    .map((post) => {
      const postUrl = `${siteUrl}/blog/${post.slug}`;
      const cover = absoluteImageUrl(post.cover);
      const media = cover
        ? `
      <media:content url="${escapeXml(cover)}" medium="image" type="${imageMimeType(cover)}" />
      <media:thumbnail url="${escapeXml(cover)}" />
      <enclosure url="${escapeXml(cover)}" type="${imageMimeType(cover)}" length="0" />`
        : "";
      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${formatRssDate(post.date)}</pubDate>${media}
    </item>`;
    })
    .join("");

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${escapeXml(feedTitle)}</title>
    <link>${siteUrl}</link>
    <description>${escapeXml(feedDescription)}</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>`;

  return new Response(feed, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
