import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { blogDate, categoryName, readingTime } from "../utils/blog";
import Cover from "./Cover";
import Icon from "./Icon";

const FeaturedBlogCard = ({ blog }) => (
  <Link to={`/blogs/${blog.slug}`} className="group grid lg:grid-cols-12 gap-x-12 gap-y-6 items-center">
    <Cover src={blog.cover_image} label={categoryName(blog)} className="lg:col-span-6 aspect-video" />
    <span className="lg:col-span-6 block">
      <span className="block text-sm text-text-secondary">
        {blogDate(blog)}, {readingTime(blog)}
      </span>
      <span className="mt-3 block font-heading font-bold text-3xl lg:text-4xl leading-[1.12] tracking-[-0.03em]">
        {blog.title}
      </span>
      {blog.excerpt && (
        <span className="mt-4 text-lg leading-relaxed text-text-secondary line-clamp-3">{blog.excerpt}</span>
      )}
      <span className="mt-5 inline-flex items-center gap-2 font-medium text-primary group-hover:underline underline-offset-4">
        Read article <Icon name="arrow" className="w-4 h-4" />
      </span>
    </span>
  </Link>
);

FeaturedBlogCard.propTypes = { blog: PropTypes.object.isRequired };

export default FeaturedBlogCard;
