import React, { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { styles } from "../styles";
import { blogService, commentService } from "../utils/api";
import BlogCard from "../components/BlogCard";

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // UI state
  const [scrollProgress, setScrollProgress] = useState(0);
  const [readingTime, setReadingTime] = useState(0);
  const [likesCount, setLikesCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentForm, setCommentForm] = useState({ name: '', email: '', content: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submissionFeedback, setSubmissionFeedback] = useState({ show: false, message: '', isLive: false });
  const hasViewed = useRef(false);

  // Scroll Progress Tracker
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${(totalScroll / windowHeight) * 100}%`;
      setScrollProgress(scroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const fetchComments = async (blogId) => {
      try {
        const res = await commentService.getByBlog(blogId);
        if (res.data?.status === 200) {
          setComments(res.data.data);
        }
      } catch (e) {
        console.error("Comments fetch error", e);
      }
    };

    const fetchData = async () => {
      try {
        const shouldIncrement = !hasViewed.current;
        const [blogRes, allRes] = await Promise.all([
          blogService.getBySlug(slug, { increment: shouldIncrement }),
          blogService.getAll({ status: 'published', limit: 4 })
        ]);

        if (shouldIncrement) {
          hasViewed.current = true;
        }

        if (blogRes.data.status === 200) {
          const blogData = blogRes.data.data.blog;
          const serverIsLiked = blogRes.data.data.isLiked;
          
          setBlog(blogData);
          setLikesCount(blogData.likes || 0);
          setIsLiked(!!serverIsLiked);

          const words = blogData.content.replace(/<[^>]*>/g, '').split(/\s+/).length;
          setReadingTime(Math.ceil(words / 200));

          fetchComments(blogData._id);
        }

        const filteredRelated = (allRes.data?.data?.blogs || allRes.data?.blogs || [])
          .filter(b => b.slug !== slug)
          .slice(0, 3);
        setRelatedBlogs(filteredRelated);

      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    window.scrollTo(0, 0);
  }, [slug]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!blog || !commentForm.content.trim()) return;

    setSubmitting(true);
    try {
      const res = await commentService.add({
        blog_id: blog._id,
        ...commentForm
      });

      if (res.status === 201) {
        const { data, message } = res.data;
        setCommentForm({ name: '', email: '', content: '' });
        setSubmissionFeedback({ show: true, message, isLive: !!data?.is_approved });
        
        if (data?.is_approved) {
          setComments(prev => [data, ...prev]);
        }
        
        setTimeout(() => setSubmissionFeedback({ show: false, message: '', isLive: false }), 6000);
      }
    } catch (e) {
      console.error("Comment submit error", e);
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async () => {
    if (!blog) return;
    
    const newLiked = !isLiked;
    setIsLiked(newLiked);
    setLikesCount(prev => newLiked ? prev + 1 : Math.max(0, prev - 1));
    
    try {
      const res = await blogService.like(blog._id);
      if (res.data?.data?.likes !== undefined) {
          setLikesCount(res.data.data.likes);
          setIsLiked(!!res.data.isLiked);
      }
    } catch (e) { 
      console.error("Like API error", e);
      setIsLiked(!newLiked);
      setLikesCount(prev => !newLiked ? prev + 1 : Math.max(0, prev - 1));
    }
  };

  const { processedContent, headings } = React.useMemo(() => {
    if (!blog?.content) return { processedContent: "", headings: [] };
    
    const extractionArr = [];
    const processed = blog.content.replace(/<(h[23])>(.*?)<\/\1>/g, (match, tag, text) => {
      const cleanText = text.replace(/<[^>]*>/g, "");
      const id = cleanText.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-');
      
      extractionArr.push({
        id,
        text: cleanText,
        level: tag === "h2" ? 0 : 1
      });
      
      return `<${tag} id="${id}">${text}</${tag}>`;
    });
    
    return { processedContent: processed, headings: extractionArr };
  }, [blog?.content]);

  const scrollToHeading = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: "smooth"
      });
    }
  };

  const handleShare = async () => {
    if (!blog) return;
    
    const shareData = {
      title: blog.title,
      text: blog.excerpt,
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      }
      await blogService.share(blog._id);
    } catch (e) {
      console.error("Share error", e);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-surface-base">
        <div className="w-12 h-12 rounded-full border-2 border-primary/10 border-t-primary animate-spin" />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="flex justify-center items-center h-screen bg-surface-base px-6">
        <div className="text-center">
          <h2 className="text-4xl font-heading font-bold text-text-primary mb-6">Article not found.</h2>
          <Link to="/blogs" className="text-primary font-mono font-bold uppercase tracking-widest hover:underline">Return to Archive</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-base relative overflow-x-hidden pt-24">
      {/* Scroll Progress */}
      <div className="fixed top-0 left-0 h-1 bg-primary z-[100] transition-all duration-100" style={{ width: scrollProgress }} />
      
      <Helmet>
        <title>{blog.meta_title || blog.title} | Technical Archive</title>
        <meta name="description" content={blog.meta_description || blog.excerpt} />
      </Helmet>

      {/* TOAST NOTIFICATION */}
      {showToast && (
        <motion.div 
          initial={{ opacity: 0, y: 50, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          className="fixed bottom-10 left-1/2 z-[200] bg-primary text-white px-8 py-3.5 rounded-full shadow-modal font-heading font-bold"
        >
          ✓ Link Copied
        </motion.div>
      )}

      {/* ARTICLE HEADER */}
      <header className="max-w-7xl mx-auto px-6 sm:px-16 pt-10 sm:pt-14 mb-14">
        <div className="asymmetric-grid">
            <div className="col-span-12 lg:col-span-10">
                <Link to="/blogs" className="text-primary font-mono text-xs uppercase font-bold tracking-[0.2em] mb-8 block hover:opacity-70 transition-opacity">
                    ← VOLUME 01 // ARCHIVE
                </Link>
                
                <div className="flex flex-wrap items-center gap-x-4 gap-y-3 mb-6">
                    <span className="bg-primary text-white text-xs uppercase font-mono font-bold px-4 py-1.5 rounded-full tracking-widest shadow-xl">
                        {(typeof blog.category === 'object' ? blog.category?.name : blog.category) || 'Technical'}
                    </span>
                    <span className="text-text-secondary font-mono text-xs uppercase tracking-widest">
                        {new Date(blog.published_at || blog.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="hidden sm:block w-1 h-1 rounded-full bg-primary/20" />
                    <span className="text-text-secondary font-mono text-xs uppercase tracking-widest">{readingTime} min read</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-text-primary leading-[1.1] tracking-tight mb-10">
                    {blog.title}
                </h1>

                <div className="flex flex-wrap items-center gap-8 pt-8 border-t border-primary/5">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white text-lg font-heading font-black">
                             {blog.author?.name?.charAt(0) || 'A'}
                        </div>
                        <div>
                            <p className="text-text-primary font-heading font-bold text-base leading-none mb-1">{blog.author?.name || 'Anmol'}</p>
                            <p className="text-primary font-mono text-xs uppercase tracking-widest font-bold">Architect</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 ml-auto">
                        <button 
                            onClick={handleLike}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-full border transition-all duration-300 font-bold text-xs uppercase tracking-widest ${isLiked ? 'bg-primary text-white border-primary' : 'bg-transparent border-primary/10 text-primary hover:bg-primary/5'}`}
                        >
                            <span className="text-sm">{isLiked ? '✓' : 'Like'}</span>
                            <span>{likesCount}</span>
                        </button>
                        <button 
                            onClick={handleShare}
                            className="p-3 rounded-full border border-primary/10 text-primary hover:bg-primary/5 transition-all outline-none"
                            aria-label="Share"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/></svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </header>

      {/* FEATURE IMAGE */}
      <section className="max-w-7xl mx-auto px-0 sm:px-16 mb-24 lg:mb-32">
        <div className="w-full aspect-[21/9] overflow-hidden bg-surface-card sm:rounded-sm">
            <img 
                src={blog.cover_image || `https://picsum.photos/seed/${blog.slug}/1600/900`}
                alt={blog.title}
                className="w-full h-full object-cover"
            />
        </div>
      </section>

      {/* CONTENT AREA */}
      <div className="max-w-7xl mx-auto px-6 sm:px-16 pb-32">
        <div className="grid grid-cols-12 gap-x-4 gap-y-12 lg:gap-x-8">
          {/* Main Content Area */}
          <div className="col-span-12 lg:col-span-8">
            <motion.article 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="prose prose-xl prose-slate max-w-none 
                prose-headings:text-text-primary prose-headings:font-heading prose-headings:font-bold prose-headings:tracking-tighter
                prose-p:text-text-secondary prose-p:font-body prose-p:leading-relaxed prose-p:mb-10
                prose-li:text-text-secondary prose-li:font-body prose-code:text-text-primary
                prose-strong:text-text-primary prose-strong:font-bold
                prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-surface-section prose-blockquote:py-6 prose-blockquote:px-6 sm:prose-blockquote:py-8 sm:prose-blockquote:px-12 prose-blockquote:italic prose-blockquote:text-text-primary
                prose-img:rounded-sm prose-img:shadow-modal
                prose-pre:bg-surface-section prose-pre:text-primary"
            >
              <div dangerouslySetInnerHTML={{ __html: processedContent }} />
            </motion.article>

            {/* AUTHOR BOX */}
            <div className="mt-32 pt-20 border-t border-primary/5 flex flex-col sm:flex-row items-start gap-10">
                <div className="w-20 h-20 rounded-sm bg-primary flex items-center justify-center text-white text-3xl font-heading font-black">
                     {blog.author?.name?.charAt(0) || 'A'}
                </div>
                <div className="flex-1">
                    <p className="text-primary font-mono text-xs uppercase tracking-[0.2em] mb-4 font-bold">The Architect</p>
                    <h4 className="text-text-primary text-3xl font-heading font-bold mb-6 italic tracking-tight">
                        {blog.author?.name || 'Anmol'}
                    </h4>
                    <p className="text-text-secondary text-lg leading-relaxed font-body">
                        Focused on building high-performance web architectures and exploring the latest frontiers in UI design. 
                        Sharing insights on technology, design systems, and digital craftsmanship.
                    </p>
                </div>
            </div>

            {/* DISCUSSION SECTION */}
            <section className="mt-40">
                <div className="flex items-center justify-between mb-16 border-b border-primary/10 pb-8">
                    <h3 className="text-text-primary text-4xl font-heading font-bold tracking-tight">Discussion.</h3>
                    <span className="text-primary font-mono text-xs uppercase tracking-widest font-black">
                        {comments.length} Shared Insights
                    </span>
                </div>

                {/* Comment Form */}
                <form onSubmit={handleCommentSubmit} className="mb-32 space-y-12 bg-surface-section p-6 sm:p-12 rounded-sm">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <label className="flex flex-col gap-4">
                            <span className="text-primary font-mono text-xs uppercase tracking-widest font-bold">Identity</span>
                            <input
                                type="text"
                                required
                                placeholder="Name"
                                value={commentForm.name}
                                onChange={(e) => setCommentForm({ ...commentForm, name: e.target.value })}
                                className="bg-transparent border-b border-primary/20 py-4 text-text-primary focus:border-primary outline-none transition-all font-body text-xl placeholder:text-text-secondary"
                            />
                        </label>
                        <label className="flex flex-col gap-4">
                            <span className="text-primary font-mono text-xs uppercase tracking-widest font-bold">Reach</span>
                            <input
                                type="email"
                                required
                                placeholder="Email"
                                value={commentForm.email}
                                onChange={(e) => setCommentForm({ ...commentForm, email: e.target.value })}
                                className="bg-transparent border-b border-primary/20 py-4 text-text-primary focus:border-primary outline-none transition-all font-body text-xl placeholder:text-text-secondary"
                            />
                        </label>
                    </div>
                    <label className="flex flex-col gap-4">
                        <span className="text-primary font-mono text-xs uppercase tracking-widest font-bold">Contribution</span>
                        <textarea
                            required
                            rows="1"
                            placeholder="Share an insight..."
                            value={commentForm.content}
                            onChange={(e) => setCommentForm({ ...commentForm, content: e.target.value })}
                            className="bg-transparent border-b border-primary/20 py-4 text-text-primary focus:border-primary outline-none transition-all font-body text-xl resize-none placeholder:text-text-secondary"
                        />
                    </label>
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="bg-primary text-white font-heading font-bold py-5 px-8 sm:px-16 rounded-sm transition-all hover:bg-primary/90 disabled:opacity-30 uppercase tracking-widest text-xs"
                        >
                            {submitting ? 'Sending...' : 'Publish Insight'}
                        </button>
                    </div>
                    {submissionFeedback.show && (
                        <p className={`text-center font-mono text-xs uppercase tracking-widest font-bold mt-8 ${submissionFeedback.isLive ? 'text-primary' : 'text-amber-600'}`}>
                            {submissionFeedback.message}
                        </p>
                    )}
                </form>

                <div className="space-y-16">
                    {comments.map((comment) => (
                        <div key={comment._id} className="group">
                            <div className="flex items-center gap-6 mb-6">
                                <div className="w-10 h-10 rounded-sm bg-primary/5 flex items-center justify-center text-primary font-heading font-black border border-primary/10">
                                    {comment.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h4 className="text-text-primary font-heading font-bold text-lg">{comment.name}</h4>
                                    <p className="text-primary font-mono text-xs uppercase tracking-widest mt-0.5">
                                        {new Date(comment.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                            <p className="text-text-secondary text-lg leading-relaxed font-body pl-16">
                                {comment.content}
                            </p>
                        </div>
                    ))}
                    {comments.length === 0 && (
                        <div className="text-center py-20 border border-dashed border-primary/10">
                            <p className="text-primary font-mono text-xs uppercase tracking-widest font-bold">Architecture discussion is currently silent.</p>
                        </div>
                    )}
                </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="col-span-12 lg:col-span-4 lg:pl-12">
            <div className="sticky top-40 space-y-16">
                <div>
                    <h4 className="text-primary font-mono text-xs uppercase tracking-[0.2em] mb-10 font-black">The Structure</h4>
                    <nav className="space-y-6">
                        {headings.map((heading, i) => (
                            <button
                                key={i}
                                onClick={() => scrollToHeading(heading.id)}
                                className={`block text-left text-sm font-heading font-bold transition-all hover:text-primary leading-tight ${heading.level === 1 ? 'ml-6 text-text-secondary' : 'text-text-primary'}`}
                            >
                                {heading.text}
                            </button>
                        ))}
                    </nav>
                </div>

                {relatedBlogs.length > 0 && (
                    <div>
                        <h4 className="text-primary font-mono text-xs uppercase tracking-[0.2em] mb-10 font-black">Related Archives</h4>
                        <div className="space-y-12">
                            {relatedBlogs.map((b) => (
                                <Link key={b._id} to={`/blogs/${b.slug}`} className="group block">
                                    <div className="aspect-[16/9] mb-4 overflow-hidden rounded-sm bg-surface-card">
                                        <img src={b.cover_image} alt={b.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                                    </div>
                                    <h5 className="text-text-primary font-heading font-bold text-lg group-hover:text-primary transition-colors leading-tight">
                                        {b.title}
                                    </h5>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
          </aside>
        </div>
      </div>

      <footer className="py-20 border-t border-primary/5 text-center">
            <Link to="/blogs" className="text-primary font-mono text-xs font-bold uppercase tracking-[0.4em] hover:underline">
                Return to Archive
            </Link>
      </footer>
    </div>
  );
};

export default BlogDetail;
