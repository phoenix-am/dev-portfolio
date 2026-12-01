import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const getAuthorName = (author) =>
  [author?.first_name, author?.last_name].filter(Boolean).join(" ") || author?.name || "Anmol";

const BlogCard = ({ index, blog, readingTime = 5, featured = false }) => {
  const authorName = getAuthorName(blog.author);
  return (
    <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className={`group relative h-full`}
    >
        <Link to={`/blogs/${blog.slug}`} className="block h-full cursor-pointer">
            <div className={`bg-surface-card rounded-sm overflow-hidden transition-all duration-300 hover:bg-surface-floating h-full flex flex-col ${featured ? 'lg:flex-row' : ''}`}>
                {/* Image Section */}
                <div className={`relative overflow-hidden bg-surface-base ${featured ? 'lg:w-[45%] h-64 lg:h-auto' : 'h-56 sm:h-64'}`}>
                    <img 
                      src={blog.cover_image || `https://picsum.photos/seed/${blog.slug}/800/450`}
                      alt={blog.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-2 left-2">
                        <span className="bg-primary text-white text-[9px] uppercase font-mono font-bold px-3 py-1 rounded-full tracking-widest shadow-2xl">
                           {(typeof blog.category === 'object' ? blog.category?.name : blog.category) || 'Technical'}
                        </span>
                    </div>
                </div>

                {/* Content Section */}
                <div className={`flex flex-col flex-1 p-6 ${featured ? 'lg:justify-center lg:p-8' : ''}`}>
                    <div className="flex flex-col h-full">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="text-primary font-mono text-[10px] uppercase tracking-[0.2em] font-bold">
                                {new Date(blog.published_at || blog.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-primary/20" />
                            <span className="text-text-secondary font-mono text-[10px] uppercase tracking-[0.2em]">
                                {readingTime} min
                            </span>
                        </div>
                        
                        <h3 className={`text-text-primary font-heading font-bold leading-none mb-2 group-hover:text-primary transition-colors tracking-tighter ${featured ? 'text-3xl sm:text-4xl lg:text-5xl' : 'text-xl sm:text-2xl'}`}>
                            {blog.title}
                        </h3>
                        
                        <p className={`text-text-secondary font-body leading-tight mb-4 line-clamp-2 opacity-80 ${featured ? 'text-lg' : 'text-base'}`}>
                            {blog.excerpt || "Analyzing system architectures and editorial design systems for high-performance applications."}
                        </p>
                        
                        <div className="mt-auto pt-4 border-t border-primary/5 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center text-white text-xs font-heading font-black">
                                    {authorName.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <p className="text-text-primary text-[10px] font-bold font-heading leading-tight">{authorName}</p>
                                    <p className="text-primary/60 font-mono text-[8px] uppercase tracking-widest font-bold">Architect</p>
                                </div>
                            </div>
                            <span className="text-primary text-[9px] font-bold font-heading uppercase tracking-[0.2em] flex items-center gap-2 group-hover:gap-4 transition-all">
                                READ <span>→</span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    </motion.div>
  );
};

export default BlogCard;
