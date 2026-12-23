import PropTypes from "prop-types";

// Placeholders shaped like FeaturedBlogCard and BlogCard, so the page doesn't jump when articles load.
// Colours come from the theme (see "Loading skeletons" in index.css).
const Bone = ({ className }) => <div className={`skeleton-bone rounded-sm ${className}`} />;

Bone.propTypes = { className: PropTypes.string.isRequired };

export const FeaturedBlogSkeleton = () => (
  <div
    aria-hidden="true"
    className="skeleton bg-surface-card rounded-sm flex flex-col lg:flex-row min-h-[480px]"
  >
    <div className="lg:w-3/5 aspect-video lg:aspect-auto skeleton-bone" />

    <div className="lg:w-2/5 p-6 sm:p-10 flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <Bone className="h-3 w-32" />
        <Bone className="h-3 w-20" />
      </div>

      <div className="space-y-3 mb-6">
        <Bone className="h-8 xl:h-10 w-full" />
        <Bone className="h-8 xl:h-10 w-11/12" />
        <Bone className="h-8 xl:h-10 w-full" />
        <Bone className="h-8 xl:h-10 w-4/5" />
        <Bone className="h-8 xl:h-10 w-3/5" />
      </div>

      <div className="space-y-2.5 mb-8">
        <Bone className="h-4 w-full" />
        <Bone className="h-4 w-full" />
        <Bone className="h-4 w-2/3" />
      </div>

      <div className="flex items-center justify-between mt-auto pt-6 border-t border-primary/5">
        <div className="flex items-center gap-3">
          <Bone className="w-10 h-10" />
          <div className="space-y-2">
            <Bone className="h-3 w-20 sm:w-24" />
            <Bone className="h-3 w-16" />
          </div>
        </div>
        <Bone className="h-3 w-10 sm:w-20" />
      </div>
    </div>
  </div>
);

const BlogSkeleton = () => (
  <div aria-hidden="true" className="skeleton bg-surface-card rounded-sm h-full flex flex-col">
    <div className="h-56 sm:h-64 skeleton-bone" />

    <div className="flex flex-col flex-1 p-6">
      <div className="flex items-center gap-3 mb-3">
        <Bone className="h-3 w-24" />
        <Bone className="h-3 w-12" />
      </div>

      <div className="space-y-2 mb-4">
        <Bone className="h-5 w-full" />
        <Bone className="h-5 w-3/4" />
      </div>

      <div className="space-y-2 mb-5">
        <Bone className="h-3.5 w-full" />
        <Bone className="h-3.5 w-5/6" />
      </div>

      <div className="mt-auto pt-4 border-t border-primary/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bone className="w-8 h-8" />
          <div className="space-y-1.5">
            <Bone className="h-3 w-20" />
            <Bone className="h-3 w-14" />
          </div>
        </div>
        <Bone className="h-3 w-14" />
      </div>
    </div>
  </div>
);

export default BlogSkeleton;
