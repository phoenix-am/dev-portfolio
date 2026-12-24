import PropTypes from "prop-types";
import { authorName, blogDate, categoryName, readingTime } from "../utils/blog";
import Icon from "./Icon";

const DETAILS = {
  author: { icon: "person", text: (blog) => authorName(blog.author) },
  date: { icon: "calendar", text: blogDate },
  time: { icon: "clock", text: readingTime },
  category: { icon: "tag", text: categoryName },
};

/** An article's details, each with its own icon. */
const BlogMeta = ({ blog, show, className = "" }) => (
  <span className={`flex flex-wrap gap-x-5 gap-y-2 ${className}`}>
    {show.map((key) => {
      const { icon, text } = DETAILS[key];
      const value = text(blog);
      return (
        value && (
          <span key={key} className="inline-flex items-center gap-1.5">
            <Icon name={icon} className="w-[1.15em] h-[1.15em]" />
            {value}
          </span>
        )
      );
    })}
  </span>
);

BlogMeta.propTypes = {
  blog: PropTypes.object.isRequired,
  show: PropTypes.arrayOf(PropTypes.oneOf(Object.keys(DETAILS))).isRequired,
  className: PropTypes.string,
};

export default BlogMeta;
