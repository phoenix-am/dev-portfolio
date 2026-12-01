import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { SectionWrapper } from "../hoc";
import { blogService } from "../utils/api";
import FeaturedBlogCard from "../components/FeaturedBlogCard";
import BlogCard from "../components/BlogCard";
import BlogSkeleton from "../components/BlogSkeleton";
import Pagination from "../components/Pagination";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [featuredNode, setFeaturedNode] = useState({ primary: null, secondary: [] });
  const [loading, setLoading] = useState(true);
  const [pageLoading, setPageLoading] = useState(false);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const archiveRef = useRef(null);

  const fetchBlogs = async (page = 1) => {
    try {
      if (page === 1) setLoading(true);
      else setPageLoading(true);

      const [blogsRes, featuredRes] = await Promise.all([
        blogService.getAll({ status: 'published', limit: 9, page }),
        page === 1 ? blogService.getFeatured() : Promise.resolve(null)
      ]);
      
      const resData = blogsRes.data?.data;
      const blogArray = resData?.blogs || [];
      
      setBlogs(blogArray);
      setTotalPages(resData?.pages || 1);
      setCurrentPage(resData?.page || 1);

      if (featuredRes?.data?.status === 200) {
        setFeaturedNode(featuredRes.data.data);
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
      setPageLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs(1);
  }, []);

  const handlePageChange = (newPage) => {
    if (newPage === currentPage) return;
    fetchBlogs(newPage);
    
    // Scroll to archive section
    if (archiveRef.current) {
        archiveRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-40 bg-surface-base">
        <div className="max-w-[1400px] mx-auto px-8 sm:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 pb-20">
            {[...Array(6)].map((_, i) => (
              <BlogSkeleton key={i} index={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const mainFeatured = featuredNode.primary || blogs[0];
  const mainFeaturedId = mainFeatured?._id || mainFeatured?.id;
  
  // Only filter mainFeatured from Page 1 to ensure it's not hidden if it shifts to Page 2
  // However, per core principle, featured is constant at top. 
  // We filter it out of the grid if it's currently in the list to avoid duplicates.
  const filteredBlogs = blogs.filter(b => (b._id || b.id) !== mainFeaturedId);

  return (
    <div className="relative z-10 min-h-screen bg-surface-base pb-32 pt-40">
      <Helmet>
        <title>Technical Archive | Inside The Portfolio</title>
        <meta name="description" content="A curated archive of technical insights, architectural deep-dives, and engineering philosophy." />
      </Helmet>

      {/* EDITORIAL PAGE HEADER */}
      <header className="mb-28 px-8 sm:px-16 max-w-[1400px] mx-auto">
        <div className="asymmetric-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="col-span-12 lg:col-span-10"
          >
            <span className="text-primary font-mono text-xs uppercase tracking-[0.5em] mb-12 block font-black opacity-40">
              VOLUME 01 // SYSTEM ARCHITECTURE
            </span>
            <h1 className="text-display-lg sm:text-8xl lg:text-9xl font-heading font-bold text-text-primary leading-[1.0] mb-12 tracking-tighter">
              Engineering <br />
              <span className="text-primary">Journal.</span>
            </h1>
            <p className="text-text-secondary text-2xl max-w-3xl leading-relaxed font-body opacity-80">
              A premium technical publication focused on scalable architecture, 
              high-performance web standards, and the intersection of code and design. 
            </p>
          </motion.div>
        </div>
      </header>

      <div className="px-3 sm:px-3 mx-auto">
        {/* MAIN FEATURED COVER - Only on Page 1 */}
        <AnimatePresence mode="wait">
            {currentPage === 1 && mainFeatured && (
                <motion.section 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                >
                    <div className="flex items-center gap-12 mb-16 overflow-hidden">
                    <h2 className="text-primary font-mono text-[10px] uppercase tracking-[0.4em] font-black shrink-0">Cover Insight</h2>
                    <div className="h-[1px] w-full bg-primary/10" />
                    </div>

                    <div className="w-full">
                    <FeaturedBlogCard blog={mainFeatured} readingTime={5} />
                    </div>
                </motion.section>
            )}
        </AnimatePresence>

        {/* FULL CATALOG GRID */}
        <section ref={archiveRef} className="pb-32 scroll-mt-32">
          <div className="flex items-center gap-12 mb-20 overflow-hidden">
            <div>
              <span className="text-primary/40 font-mono text-[9px] uppercase tracking-[0.4em] font-bold block mb-2">ARCHIVE</span>
              <h2 className="text-text-primary font-heading font-bold text-4xl sm:text-5xl tracking-tight shrink-0 italic">
                Full Catalog.
              </h2>
            </div>
            <div className="h-[1px] w-full bg-primary/10 mt-6" />
          </div>
          
          <div className={`grid grid-cols-1 md:grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-12 lg:gap-16 transition-opacity duration-300 ${pageLoading ? 'opacity-40 pointer-events-none' : 'opacity-100'}`}>
            {filteredBlogs.map((blog, index) => {
              // Asymmetric Grid Logic - Featured card in catalog is only for the first item on Page 1
              const isFirstInCatalog = currentPage === 1 && index === 0;
              return (
                <div key={blog._id || blog.id} className={isFirstInCatalog ? "lg:col-span-2" : "col-span-1"}>
                  <BlogCard 
                    index={index + 1} 
                    blog={blog} 
                    featured={isFirstInCatalog} 
                  />
                </div>
              );
            })}
          </div>

          {/* EMPTY STATE */}
          {filteredBlogs.length === 0 && !pageLoading && (
            <div className="py-40 text-center">
                <p className="text-text-secondary font-mono text-sm uppercase tracking-widest">End of Archive.</p>
            </div>
          )}

          {/* PAGINATION */}
          <div className="mt-20">
            <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default SectionWrapper(BlogList, "blogs");
