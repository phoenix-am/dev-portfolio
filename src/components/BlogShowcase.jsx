import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SectionWrapper } from "../hoc";
import { blogService } from "../utils/api";
import BlogCard from "./BlogCard";
import { FeaturedBlogSkeleton } from "./BlogSkeleton";
import FeaturedBlogCard from "./FeaturedBlogCard";
import Icon from "./Icon";

const BlogShowcase = () => {
  const [featured, setFeatured] = useState(null);
  const [more, setMore] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    blogService
      .getFeatured()
      .then((res) => {
        if (res.data?.status === 200) {
          const { primary, secondary } = res.data.data;
          setFeatured(primary);
          setMore((secondary || []).slice(0, 3));
        }
      })
      .catch((err) => console.error("Error fetching featured articles:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div aria-busy={loading}>
      <h2 className="text-4xl leading-tight mb-8">Writing</h2>
      {loading && <FeaturedBlogSkeleton />}
      {featured && <FeaturedBlogCard blog={featured} />}
      {!loading && !featured && (
        <p className="border-t border-line pt-6 text-lg text-text-secondary">The first article is on its way.</p>
      )}
      {more.length > 0 && (
        <>
          <ul className="mt-12 border-t border-line">
            {more.map((blog) => (
              <li key={blog._id || blog.id} className="border-b border-line"><BlogCard blog={blog} /></li>
            ))}
          </ul>
          <Link to="/blogs" className="link mt-6">
            All writing <Icon name="arrow" className="w-4 h-4" />
          </Link>
        </>
      )}
    </div>
  );
};

export default SectionWrapper(BlogShowcase, "blog-showcase");
