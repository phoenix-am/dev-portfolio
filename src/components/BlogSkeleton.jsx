import PropTypes from "prop-types";

// Placeholders shaped like FeaturedBlogCard and BlogCard, so the page doesn't jump when articles load.
// Colours come from the theme (see "Loading skeletons" in index.css).
const Bone = ({ className }) => <div className={`skeleton-bone rounded ${className}`} />;

Bone.propTypes = { className: PropTypes.string.isRequired };

export const FeaturedBlogSkeleton = () => (
  <div aria-hidden="true" className="skeleton grid lg:grid-cols-12 gap-x-12 gap-y-6 items-center">
    <div className="lg:col-span-6 aspect-video skeleton-bone rounded-lg" />
    <div className="lg:col-span-6">
      <Bone className="h-4 w-44" />
      <div className="mt-5 space-y-3">
        <Bone className="h-7 lg:h-8 w-full" />
        <Bone className="h-7 lg:h-8 w-11/12" />
        <Bone className="h-7 lg:h-8 w-3/5" />
      </div>
      <div className="mt-6 space-y-3">
        <Bone className="h-4 w-full" />
        <Bone className="h-4 w-full" />
        <Bone className="h-4 w-2/3" />
      </div>
      <Bone className="mt-7 h-4 w-28" />
    </div>
  </div>
);

const BlogSkeleton = () => (
  <div
    aria-hidden="true"
    className="skeleton grid sm:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr] gap-x-8 gap-y-4 py-7"
  >
    <div className="aspect-[16/10] skeleton-bone rounded-lg" />
    <div>
      <Bone className="h-4 w-56" />
      <Bone className="mt-4 h-6 w-4/5" />
      <Bone className="mt-5 h-4 w-full max-w-2xl" />
      <Bone className="mt-3 h-4 w-3/5 max-w-md" />
    </div>
  </div>
);

export default BlogSkeleton;
