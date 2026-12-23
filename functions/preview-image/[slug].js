import { getBlog } from "../_blog.js";

// Covers are stored inside the article as data URLs, but link previews need a normal image address
export const onRequestGet = async ({ env, params }) => {
  const blog = await getBlog(env, params.slug, 20000);
  const cover = blog?.cover_image || "";

  const match = /^data:(image\/(?:png|jpeg|webp|gif));base64,/.exec(cover);
  if (!match) {
    return /^https:\/\//.test(cover)
      ? Response.redirect(cover, 302)
      : new Response("Not found", { status: 404 });
  }

  const bytes = Uint8Array.from(atob(cover.slice(match[0].length)), (c) => c.charCodeAt(0));
  return new Response(bytes, {
    headers: {
      "content-type": match[1],
      "cache-control": "public, max-age=86400",
      "x-content-type-options": "nosniff",
    },
  });
};
