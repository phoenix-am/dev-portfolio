import { API_URL } from "./_blog.js";
import { SITE_URL } from "../src/utils/site.js";

const PAGES = ["/", "/blogs", "/contact", "/privacy", "/terms"];
const PER_PAGE = 20;

const getAll = async (api, path, key, signal) => {
  const items = [];
  for (let page = 1; ; page++) {
    const res = await fetch(`${api}/${path}/all?limit=${PER_PAGE}&page=${page}`, { signal });
    if (!res.ok) throw new Error(`${path}: ${res.status}`);
    const { data } = await res.json();
    items.push(...data[key]);
    if (!data[key].length || items.length >= data.total) return items;
  }
};

const entry = (path, changed) => {
  const date = changed && new Date(changed);
  const lastmod = date && !isNaN(date) ? `<lastmod>${date.toISOString()}</lastmod>` : "";
  return `  <url><loc>${SITE_URL}${path}</loc>${lastmod}</url>`;
};

export const onRequestGet = async ({ env }) => {
  const api = API_URL(env);
  // The API can take most of a minute to wake up
  const signal = AbortSignal.timeout(55000);
  try {
    const [blogs, projects] = await Promise.all([
      getAll(api, "blogs", "blogs", signal),
      getAll(api, "projects", "projects", signal),
    ]);
    const urls = [
      ...PAGES.map((path) => entry(path)),
      ...blogs.map((b) => entry(`/blogs/${encodeURIComponent(b.slug)}`, b.updated_at)),
      ...projects.map((p) => entry(`/projects/${encodeURIComponent(p.id)}`, p.updated_at)),
    ];
    return new Response(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
      { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" } }
    );
  } catch {
    // Search engines keep the last sitemap and try again, instead of dropping the articles
    return new Response("Try again soon", { status: 503, headers: { "retry-after": "120" } });
  }
};
