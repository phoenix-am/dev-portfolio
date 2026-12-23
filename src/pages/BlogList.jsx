import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { blogService } from "../utils/api";
import FeaturedBlogCard from "../components/FeaturedBlogCard";
import BlogCard from "../components/BlogCard";
import BlogSkeleton, { FeaturedBlogSkeleton } from "../components/BlogSkeleton";
import Pagination from "../components/Pagination";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pageLoading, setPageLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const listRef = useRef(null);

  const fetchBlogs = async (page = 1) => {
    setFailed(false);
    if (page > 1 || blogs.length > 0) setPageLoading(true);
    try {
      const [blogsRes, featuredRes] = await Promise.all([
        blogService.getAll({ status: "published", limit: 9, page }),
        page === 1 ? blogService.getFeatured() : null,
      ]);
      const data = blogsRes.data?.data;
      setBlogs(data?.blogs || []);
      setTotalPages(data?.pages || 1);
      setCurrentPage(data?.page || 1);
      if (featuredRes?.data?.status === 200) setFeatured(featuredRes.data.data.primary);
    } catch (error) {
      console.error("Error fetching blogs:", error);
      setFailed(true);
    } finally {
      setLoading(false);
      setPageLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchBlogs(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePageChange = (page) => {
    if (page === currentPage) return;
    fetchBlogs(page);
    listRef.current?.scrollIntoView();
  };

  const mainFeatured = featured || blogs[0];
  // The featured article sits above the list, so leave it out below
  const others = blogs.filter((b) => (b._id || b.id) !== (mainFeatured?._id || mainFeatured?.id));

  return (
    <div className="wrap min-h-screen pt-28 pb-20 lg:pt-36 lg:pb-28" aria-busy={loading}>
      <Helmet>
        <title>Writing | Anmol Mehta</title>
        <meta name="description" content="Articles by Anmol Mehta on software architecture, trade-offs and system design." />
      </Helmet>
      <p role="status" className="sr-only">{loading ? "Loading articles" : ""}</p>

      <header className="mb-12 lg:mb-16">
        <h1 className="text-5xl lg:text-[80px] leading-none tracking-[-0.04em]">Writing</h1>
        <p className="mt-5 max-w-xl text-lg lg:text-xl leading-relaxed text-text-secondary">
          Notes on architecture, trade-offs and the decisions behind working software.
        </p>
      </header>

      {loading && <FeaturedBlogSkeleton />}
      {!loading && currentPage === 1 && mainFeatured && <FeaturedBlogCard blog={mainFeatured} />}

      <section ref={listRef} className="mt-14 lg:mt-20 scroll-mt-24">
        {(loading || others.length > 0) && (
          <>
            <h2 className="text-3xl mb-6">More articles</h2>
            <ul className={`border-t border-line transition-opacity ${pageLoading ? "opacity-40 pointer-events-none" : ""}`}>
              {loading
                ? [...Array(3)].map((_, i) => <li key={i} className="border-b border-line"><BlogSkeleton /></li>)
                : others.map((blog) => (
                  <li key={blog._id || blog.id} className="border-b border-line"><BlogCard blog={blog} /></li>
                ))}
            </ul>
          </>
        )}

        {failed && (
          <div role="alert" className="border-t border-line pt-6">
            <p className="text-lg text-text-secondary">The articles didn&apos;t load.</p>
            <button type="button" className="link" onClick={() => fetchBlogs(currentPage)}>Try again</button>
          </div>
        )}
        {!loading && !failed && !mainFeatured && (
          <p className="border-t border-line pt-6 text-lg text-text-secondary">The first article is on its way.</p>
        )}

        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
      </section>
    </div>
  );
};

export default BlogList;
