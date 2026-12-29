// Shared by the link preview functions (Cloudflare Pages)
const DEFAULT_API = "https://anmol-portfolio-api-20eh.onrender.com/api/v1";

export const API_URL = (env) => (env.VITE_API_BASE_URL || DEFAULT_API).replace(/\/$/, "");

/** A published article, or null. Doesn't count as a view. */
export const getBlog = async (env, slug, timeoutMs) => {
  try {
    const res = await fetch(`${API_URL(env)}/blogs/${encodeURIComponent(slug)}?increment=false`, {
      signal: AbortSignal.timeout(timeoutMs),
    });
    return res.ok ? (await res.json())?.data?.blog || null : null;
  } catch {
    return null;
  }
};
