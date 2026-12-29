import { getBlog } from "../_blog.js";
import { SITE_URL } from "../../src/utils/site.js";

// Apps that build link previews don't run JavaScript, so they get the article's details in the HTML.
// Everyone else gets the normal page straight away, without waiting for the API.
const PREVIEW_BOTS =
  /linkedinbot|whatsapp|facebookexternalhit|facebot|twitterbot|slackbot|telegrambot|discordbot|skypeuripreview|microsoftpreview|pinterest|redditbot|applebot|googlebot|bingbot/i;

const escapeHtml = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const buildTags = (blog, url) => {
  const title = escapeHtml(blog.meta_title || blog.title);
  const description = escapeHtml(blog.meta_description || blog.excerpt);
  const page = escapeHtml(`${SITE_URL}/blogs/${encodeURIComponent(blog.slug)}`);
  const tags = [
    `<title>${title}</title>`,
    `<meta data-rh="true" name="description" content="${description}" />`,
    `<link data-rh="true" rel="canonical" href="${page}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:site_name" content="Anmol Mehta" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${page}" />`,
  ];
  if (blog.published_at) {
    tags.push(`<meta property="article:published_time" content="${escapeHtml(blog.published_at)}" />`);
  }
  if (blog.cover_image) {
    // The version changes with every edit, so apps don't keep showing an old cover
    const version = Date.parse(blog.updatedAt || blog.updated_at) || 0;
    const image = escapeHtml(`${url.origin}/preview-image/${encodeURIComponent(blog.slug)}?v=${version}`);
    tags.push(
      `<meta property="og:image" content="${image}" />`,
      `<meta property="og:image:alt" content="${escapeHtml(blog.title)}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`
    );
  } else {
    tags.push(`<meta name="twitter:card" content="summary" />`);
  }
  return tags.join("\n    ");
};

export const onRequestGet = async ({ request, env, params, next }) => {
  const response = await next();
  if (!PREVIEW_BOTS.test(request.headers.get("user-agent") || "")) return response;
  if (!(response.headers.get("content-type") || "").includes("text/html")) return response;

  const blog = await getBlog(env, params.slug, 20000);
  if (!blog) return response;

  const html = (await response.text())
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta[^>]+(?:name="description"|property="og:)[^>]*>/gi, "")
    .replace("</head>", () => `    ${buildTags(blog, new URL(request.url))}\n  </head>`);

  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("etag");
  headers.set("cache-control", "no-store");
  return new Response(html, { status: response.status, headers });
};
