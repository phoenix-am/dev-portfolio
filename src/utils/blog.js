export const authorName = (author) =>
  [author?.first_name, author?.last_name].filter(Boolean).join(" ") || author?.name || "Anmol Mehta";

export const categoryName = (blog) =>
  (typeof blog.category === "object" ? blog.category?.name : blog.category) || "";

export const blogDate = (blog) =>
  new Date(blog.published_at || blog.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const readingTime = (blog) => {
  const words = (blog.content || "").replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
};
