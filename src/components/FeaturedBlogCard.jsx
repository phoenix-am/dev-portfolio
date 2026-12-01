import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const getAuthorName = (author) =>
  [author?.first_name, author?.last_name].filter(Boolean).join(" ") || author?.name || "Anmol";

const FeaturedBlogCard = ({ blog, readingTime = 5 }) => {
  const authorName = getAuthorName(blog.author);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="group"
    >
      <Link to={`/blogs/${blog.slug}`} className="block">
        <div className="bg-surface-card rounded-sm overflow-hidden transition-all duration-300 hover:bg-surface-floating flex flex-col lg:flex-row min-h-[480px]">
          {/* Image Container */}
          <div className="lg:w-3/5 relative overflow-hidden bg-surface-base">
            <motion.img
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.8 }}
              src={blog.cover_image || `https://picsum.photos/seed/${blog.slug}/1600/900`}
              alt={blog.title}
              className="w-full h-full object-cover transition-opacity duration-700 opacity-0"
              onLoad={(e) => e.currentTarget.style.opacity = '1'}
            />
            <div className="absolute top-3 left-3">
              <span className="bg-primary text-white text-[9px] uppercase font-mono font-bold px-3 py-1 rounded-full shadow-2xl tracking-widest">
                FEATURED ARCHIVE
              </span>
            </div>
          </div>

          {/* Content Container */}
          <div className="lg:w-2/5 p-6 sm:p-10 flex flex-col">
            <div className="flex flex-col h-full justify-center">
                <div className="flex items-center gap-3 mb-2">
                    <span className="text-primary font-mono text-[10px] uppercase tracking-[0.2em] font-bold">
                        {new Date(blog.published_at || blog.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-primary/20" />
                    <span className="text-text-secondary font-mono text-[10px] uppercase tracking-[0.2em]">
                        {readingTime} min read
                    </span>
                </div>
                
                <h2 className="text-display-lg sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.05] mb-4 text-text-primary group-hover:text-primary transition-colors tracking-tighter">
                    {blog.title}
                </h2>
                
                <p className="text-text-secondary text-lg font-body leading-tight mb-8 line-clamp-3 opacity-80">
                    {blog.excerpt || "Dive deep into our latest featured exploration of technology, architecture, and innovative design systems..."}
                </p>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-primary/5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-sm bg-primary flex items-center justify-center text-white text-base font-heading font-black">
                            {authorName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p className="text-text-primary font-heading font-bold text-xs leading-none mb-1">{authorName}</p>
                            <p className="text-primary font-mono text-[9px] uppercase tracking-widest font-bold opacity-60">Architect</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-primary font-heading font-bold uppercase tracking-[0.3em] group/btn">
                        <span className="text-[10px]">ACCESS</span>
                        <span className="text-xl group-hover:translate-x-3 transition-transform duration-300 transform-gpu">→</span>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default FeaturedBlogCard;
