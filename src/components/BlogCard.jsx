import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { blogDate, categoryName, readingTime } from "../utils/blog";
import Cover from "./Cover";

const BlogCard = ({ blog }) => (
  <Link
    to={`/blogs/${blog.slug}`}
    className="group grid sm:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr] gap-x-8 gap-y-4 py-7"
  >
    <Cover src={blog.cover_image} label={categoryName(blog)} className="aspect-[16/10]" />
    <span className="block">
      <span className="block text-sm text-text-secondary">
        {[blogDate(blog), readingTime(blog), categoryName(blog)].filter(Boolean).join(", ")}
      </span>
      <span className="mt-2 block font-heading font-bold text-2xl leading-snug tracking-tight transition-colors group-hover:text-primary">
        {blog.title}
      </span>
      {blog.excerpt && (
        <span className="mt-2 max-w-2xl leading-relaxed text-text-secondary line-clamp-2">{blog.excerpt}</span>
      )}
    </span>
  </Link>
);

BlogCard.propTypes = { blog: PropTypes.object.isRequired };

export default BlogCard;
