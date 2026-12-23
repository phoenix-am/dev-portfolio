import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant, fadeIn } from "../utils/motions";
import { blogService } from "../utils/api";

const MagazineCard = ({ blog, isFeatured = false }) => (
  <Link to={`/blogs/${blog.slug}`} className="group block">
    <div className={`flex ${isFeatured ? 'flex-col' : 'flex-row gap-6'} items-start`}>
      <div className={`${isFeatured ? 'w-full aspect-[21/9] mb-8' : 'w-32 h-32 sm:w-48 sm:h-48 flex-shrink-0'} overflow-hidden bg-surface-card rounded-sm`}>
        <img
          src={blog.cover_image || `https://picsum.photos/seed/${blog.slug}/800/450`}
          alt={blog.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-4 mb-3">
          <span className="text-primary font-mono text-xs uppercase tracking-widest font-bold">
            {new Date(blog.published_at || blog.createdAt).toLocaleDateString()}
          </span>
          <span className="w-1 h-1 rounded-full bg-primary/20" />
          <span className="text-text-secondary font-mono text-xs uppercase tracking-widest">
            {blog.category?.name || 'Technical'}
          </span>
        </div>
        <h3 className={`${isFeatured ? 'text-3xl sm:text-5xl mb-6' : 'text-xl sm:text-2xl mb-3'} font-heading font-bold text-text-primary group-hover:text-primary transition-colors leading-tight`}>
          {blog.title}
        </h3>
        <p className={`${isFeatured ? 'text-xl max-w-4xl' : 'text-base line-clamp-2'} text-text-secondary font-body leading-relaxed mb-6`}>
          {blog.excerpt || "Exploring new frontiers in tech and design architectures..."}
        </p>
        <span className="text-primary text-sm font-heading font-bold uppercase tracking-[0.1em] flex items-center gap-2 group/btn">
          Read Article <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
        </span>
      </div>
    </div>
  </Link>
);

const BlogShowcase = () => {
  const [featured, setFeatured] = useState(null);
  const [stack, setStack] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await blogService.getFeatured();
        if (res.data?.status === 200) {
          const { primary, secondary } = res.data.data;
          setFeatured(primary);
          setStack(secondary.slice(0, 3));
        }
      } catch (error) {
        console.error("Error fetching featured blogs for showcase:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  if (loading) {
    return (
      <div className="h-[400px] flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-primary/10 border-t-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="asymmetric-grid">
      <div className="col-span-12">
        <motion.div variants={textVariant()} className="mb-20">
          <p className={styles.sectionSubText}>Publication</p>
          <h2 className={styles.sectionHeadText}>Technical Insights.</h2>
        </motion.div>

        <div className="grid grid-cols-12 gap-x-4 gap-y-12 lg:gap-x-8 lg:gap-y-20">
          {/* Featured Article */}
          {featured && (
            <div className="col-span-12">
              <MagazineCard blog={featured} isFeatured={true} />
            </div>
          )}

          {/* Stacked Articles */}
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-12 lg:gap-16 mt-8 lg:mt-16">
            <p className="text-primary font-mono text-xs uppercase tracking-[0.3em] mb-4 block border-b border-primary/10 pb-4">
              Latest Entries
            </p>
            {stack.length > 0 ? (
              stack.map((blog, index) => (
                <MagazineCard key={blog._id || blog.id || index} blog={blog} />
              ))
            ) : !featured ? (
              <div className="p-10 bg-surface-card border border-primary/10 rounded-md">
                <h3 className="text-xl font-heading font-bold text-text-primary mb-2">
                  Editorial Archive Ready
                </h3>
                <p className="text-text-secondary">
                  Publish your first technical article from the Admin CMS to feature it here.
                </p>
              </div>
            ) : null}
          </div>

          {/* CTA / Archive Sidebar */}
          <div className="col-span-12 lg:col-span-4 flex flex-col justify-start lg:mt-32">
            <div className="glass p-10 rounded-sm">
                <h4 className="text-2xl font-heading font-bold text-text-primary mb-6">Archive Access</h4>
                <p className="text-text-secondary font-body mb-8 leading-relaxed">
                  Deep dives into software architecture, performance optimization, and the philosophy of high-end digital design.
                </p>
                <Link 
                  to="/blogs"
                  className="bg-primary text-white font-body font-bold py-4 px-10 inline-block hover:bg-primary/90 transition-colors w-full text-center"
                >
                  View Full Archive
                </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(BlogShowcase, "blog-showcase");
