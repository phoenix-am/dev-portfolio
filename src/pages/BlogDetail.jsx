import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogService, commentService } from "../utils/api";
import { authorName, blogDate, categoryName, readingTime } from "../utils/blog";
import { useGoToSection } from "../utils/useGoToSection";
import BlogCard from "../components/BlogCard";
import Icon from "../components/Icon";

const EMPTY_COMMENT = { name: "", email: "", content: "" };

const ArticleSkeleton = () => (
  <div className="min-h-screen pt-16" aria-busy="true">
    <p role="status" className="sr-only">Loading article</p>
    <div aria-hidden="true" className="skeleton bg-surface-section">
      <div className="wrap pt-20 pb-16 space-y-4">
        <div className="skeleton-bone rounded h-10 lg:h-14 w-full max-w-4xl" />
        <div className="skeleton-bone rounded h-10 lg:h-14 w-4/5 max-w-3xl" />
        <div className="skeleton-bone rounded h-4 w-64" />
      </div>
    </div>
    <div aria-hidden="true" className="skeleton wrap pt-16">
      <div className="max-w-[680px] mx-auto space-y-4">
        {["w-full", "w-11/12", "w-full", "w-3/5", "w-full", "w-4/5"].map((width, i) => (
          <div key={i} className={`skeleton-bone rounded h-5 ${width}`} />
        ))}
      </div>
    </div>
  </div>
);

const BlogDetail = () => {
  const { slug } = useParams();
  const goToSection = useGoToSection();
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [activeHeading, setActiveHeading] = useState("");
  const [likesCount, setLikesCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentForm, setCommentForm] = useState(EMPTY_COMMENT);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");
  const viewedSlug = useRef(null);

  const { content, headings } = useMemo(() => {
    const found = [];
    const html = (blog?.content || "").replace(/<(h[23])>(.*?)<\/\1>/g, (match, tag, inner) => {
      const text = new DOMParser().parseFromString(inner, "text/html").body.textContent;
      const id = text.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-");
      found.push({ id, text, nested: tag === "h3" });
      return `<${tag} id="${id}">${inner}</${tag}>`;
    });
    return { content: html, headings: found };
  }, [blog?.content]);

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      setProgress(scrollHeight > clientHeight ? (scrollTop / (scrollHeight - clientHeight)) * 100 : 0);
      const passed = headings.filter(({ id }) => document.getElementById(id)?.getBoundingClientRect().top < 140);
      setActiveHeading(passed.at(-1)?.id || "");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headings]);

  useEffect(() => {
    let active = true;
    // Count one view per article, even when React runs this effect twice
    const increment = viewedSlug.current !== slug;
    viewedSlug.current = slug;
    window.scrollTo(0, 0);
    setLoading(true);
    setBlog(null);
    setComments([]);

    blogService
      .getBySlug(slug, { increment })
      .then((res) => {
        if (!active || res.data.status !== 200) return;
        const article = res.data.data.blog;
        setBlog(article);
        setLikesCount(article.likes || 0);
        setIsLiked(!!res.data.data.isLiked);
        commentService
          .getByBlog(article._id)
          .then((r) => active && r.data?.status === 200 && setComments(r.data.data))
          .catch((e) => console.error("Comments fetch error", e));
      })
      .catch((e) => console.error("Error fetching article:", e))
      .finally(() => active && setLoading(false));

    blogService
      .getAll({ status: "published", limit: 4 })
      .then((res) => active && setRelatedBlogs((res.data?.data?.blogs || []).filter((b) => b.slug !== slug).slice(0, 3)))
      .catch((e) => console.error("Error fetching related articles:", e));

    return () => {
      active = false;
    };
  }, [slug]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentForm.content.trim()) return;
    setSubmitting(true);
    setFeedback("");
    try {
      const res = await commentService.add({ blog_id: blog._id, ...commentForm });
      setCommentForm(EMPTY_COMMENT);
      setFeedback(res.data.message);
      if (res.data.data?.is_approved) setComments((prev) => [res.data.data, ...prev]);
    } catch (err) {
      console.error("Comment submit error", err);
      setFeedback("Your comment didn't post. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async () => {
    const before = { liked: isLiked, count: likesCount };
    setIsLiked(!isLiked);
    setLikesCount(Math.max(0, likesCount + (isLiked ? -1 : 1)));
    try {
      const res = await blogService.like(blog._id);
      if (res.data?.data?.likes !== undefined) {
        setLikesCount(res.data.data.likes);
        setIsLiked(!!res.data.isLiked);
      }
    } catch (e) {
      console.error("Like API error", e);
      setIsLiked(before.liked);
      setLikesCount(before.count);
    }
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleShare = async (share) => {
    try {
      await share();
      await blogService.share(blog._id);
    } catch (e) {
      // Closing the device's share sheet also lands here
      if (e.name !== "AbortError") console.error("Share error", e);
    }
  };

  const openShareSheet = () =>
    navigator.share
      ? navigator.share({ title: blog.title, text: blog.excerpt, url: window.location.href })
      : copyLink();

  if (loading) return <ArticleSkeleton />;

  if (!blog) {
    return (
      <div className="wrap min-h-[70vh] pt-36">
        <h1 className="text-5xl leading-tight">This article isn&apos;t here.</h1>
        <p className="mt-4 text-lg text-text-secondary">It may have moved or been unpublished.</p>
        <Link to="/blogs" className="link mt-4"><Icon name="back" className="w-4 h-4" /> Back to all writing</Link>
      </div>
    );
  }

  const actionClass = "inline-flex items-center gap-3 min-h-[44px] text-[15px] text-text-secondary hover:text-primary transition-colors";

  return (
    <div className="pt-16">
      <div className="fixed top-0 left-0 h-1 bg-primary z-[60]" style={{ width: `${progress}%` }} />

      <Helmet>
        <title>{`${blog.meta_title || blog.title} | Anmol Mehta`}</title>
        <meta name="description" content={blog.meta_description || blog.excerpt} />
      </Helmet>

      <header className={`bg-accent text-accent-on ${blog.cover_image ? "pb-28 sm:pb-44 lg:pb-56" : "pb-14 lg:pb-20"}`}>
        <div className="wrap pt-10 lg:pt-14">
          <Link to="/blogs" className="inline-flex items-center gap-3 min-h-[44px] text-[15px] hover:underline underline-offset-4">
            <Icon name="back" className="w-4 h-4" /> Back to all writing
          </Link>
          <h1 className="mt-4 max-w-[17em] text-[40px] sm:text-5xl lg:text-[60px] leading-[1.02] tracking-[-0.035em]">
            {blog.title}
          </h1>
          <p className="mt-6 opacity-80">
            {[authorName(blog.author), blogDate(blog), readingTime(blog), categoryName(blog)].filter(Boolean).join(", ")}
          </p>
        </div>
      </header>

      {blog.cover_image && (
        <div className="wrap -mt-20 sm:-mt-36 lg:-mt-44">
          <img
            src={blog.cover_image}
            alt=""
            className="w-full aspect-[16/10] sm:aspect-[21/9] object-cover rounded-lg border border-line bg-surface-card"
          />
        </div>
      )}

      <div className="wrap pt-12 lg:pt-20 pb-16 grid lg:grid-cols-[200px_minmax(0,680px)_120px] justify-between gap-x-10 gap-y-10">
        <aside className="min-w-0">
          {headings.length > 0 && (
            <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
              <p className="text-sm font-medium mb-3">On this page</p>
              <ul className="border-l border-line">
                {headings.map(({ id, text, nested }, i) => {
                  const active = activeHeading === id;
                  return (
                    <li key={i}>
                      <a
                        href={`#${id}`}
                        aria-current={active ? "location" : undefined}
                        className={`block -ml-px border-l-2 py-2 lg:py-1.5 text-sm leading-snug hover:text-primary ${nested ? "pl-7" : "pl-4"} ${
                          active ? "border-primary text-primary font-medium" : "border-transparent text-text-secondary"
                        }`}
                      >
                        {text}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </aside>

        <article className="prose article max-w-none min-w-0" dangerouslySetInnerHTML={{ __html: content }} />

        <aside>
          <div className="lg:sticky lg:top-24 flex flex-wrap lg:flex-col gap-x-6">
            <button type="button" onClick={handleLike} aria-pressed={isLiked} className={`${actionClass} ${isLiked ? "text-primary" : ""}`}>
              <Icon name="heart" filled={isLiked} />
              {isLiked ? "Liked" : "Like"}{likesCount > 0 && ` (${likesCount})`}
            </button>
            <button type="button" onClick={() => handleShare(openShareSheet)} className={actionClass}>
              <Icon name="share" /> Share
            </button>
            <button type="button" onClick={() => handleShare(copyLink)} className={actionClass}>
              <Icon name="link" /> <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
            </button>
          </div>
        </aside>
      </div>

      <div className="wrap pb-20">
        <section aria-labelledby="comments-title" className="border-t border-line pt-14 grid lg:grid-cols-[200px_minmax(0,680px)_120px] justify-between gap-x-10">
          <div className="lg:col-start-2 min-w-0">
            <h2 id="comments-title" className="text-3xl">Comments</h2>
            {comments.length === 0 ? (
              <p className="mt-2 text-text-secondary">No comments yet. Start the discussion.</p>
            ) : (
              <ul className="mt-6 border-t border-line">
                {comments.map((comment) => (
                  <li key={comment._id} className="border-b border-line py-6">
                    <p><span className="font-medium">{comment.name}</span>{" "}
                      <span className="text-sm text-text-secondary">{blogDate(comment)}</span>
                    </p>
                    <p className="mt-2 leading-relaxed text-text-secondary whitespace-pre-line break-words">{comment.content}</p>
                  </li>
                ))}
              </ul>
            )}

            <form onSubmit={handleCommentSubmit} className="mt-8 grid sm:grid-cols-2 gap-5">
              <label className="block text-sm font-medium">
                Your name
                <input type="text" required autoComplete="name" value={commentForm.name} onChange={(e) => setCommentForm({ ...commentForm, name: e.target.value })} className="field mt-2 text-base font-normal" />
              </label>
              <label className="block text-sm font-medium">
                Your email
                <input type="email" required autoComplete="email" value={commentForm.email} onChange={(e) => setCommentForm({ ...commentForm, email: e.target.value })} className="field mt-2 text-base font-normal" />
              </label>
              <label className="block text-sm font-medium sm:col-span-2">
                Your comment
                <textarea required rows="4" value={commentForm.content} onChange={(e) => setCommentForm({ ...commentForm, content: e.target.value })} className="field mt-2 text-base font-normal resize-y" />
              </label>
              <div className="sm:col-span-2">
                <button type="submit" disabled={submitting} className="btn w-full sm:w-auto">
                  {submitting ? "Posting" : "Post comment"}
                </button>
                <p role="status" className="mt-3 text-text-secondary">{feedback}</p>
              </div>
            </form>
          </div>
        </section>

        {relatedBlogs.length > 0 && (
          <section className="mt-16 border-t border-line pt-14">
            <h2 className="text-3xl mb-6">Keep reading</h2>
            <ul className="border-t border-line">
              {relatedBlogs.map((b) => (
                <li key={b._id || b.id} className="border-b border-line"><BlogCard blog={b} /></li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <section className="bg-band text-band-text">
        <div className="wrap py-14 lg:py-20 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <h2 className="text-3xl lg:text-4xl">Working on something similar?</h2>
          <button type="button" className="btn-lilac" onClick={() => goToSection("contact")}>Get in touch</button>
        </div>
      </section>
    </div>
  );
};

export default BlogDetail;
