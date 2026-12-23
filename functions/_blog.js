// Shared by the link preview functions (Cloudflare Pages)
const DEFAULT_API = "https://anmol-portfolio-api-20eh.onrender.com/api/v1";

/** A published article, or null. Doesn't count as a view. */
export const getBlog = async (env, slug, timeoutMs) => {
  const api = (env.VITE_API_BASE_URL || DEFAULT_API).replace(/\/$/, "");
  try {
    const res = await fetch(`${api}/blogs/${encodeURIComponent(slug)}?increment=false`, {
      signal: AbortSignal.timeout(timeoutMs),
    });
    return res.ok ? (await res.json())?.data?.blog || null : null;
  } catch {
    return null;
  }
};
