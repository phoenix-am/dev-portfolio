import React from "react";
import { motion } from "framer-motion";

const BlogSkeleton = ({ index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="w-full h-full"
    >
      <div className="bg-[#161b22] p-4 rounded-2xl h-full flex flex-col border border-white/5 animate-pulse shadow-lg">
        {/* IMAGE PLACEHOLDER */}
        <div className="relative w-full h-[200px] bg-white/5 rounded-xl overflow-hidden mb-5">
           {/* CATEGORY BADGE SKELETON */}
           <div className="absolute top-3 left-3 w-16 h-5 bg-white/10 rounded-full" />
           
           {/* SHIMMER EFFECT FOR IMAGE */}
           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
        </div>

        {/* CONTENT SKELETON */}
        <div className="flex-grow space-y-4">
          {/* TITLE BARS */}
          <div className="space-y-2">
             <div className="h-6 w-full bg-white/10 rounded-md" />
             <div className="h-6 w-3/4 bg-white/10 rounded-md" />
          </div>

          {/* EXCERPT BARS */}
          <div className="space-y-2">
             <div className="h-3 w-full bg-white/5 rounded-md" />
             <div className="h-3 w-full bg-white/5 rounded-md" />
             <div className="h-3 w-2/3 bg-white/5 rounded-md" />
          </div>
        </div>

        {/* FOOTER SKELETON */}
        <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-4">
          <div className="flex items-center gap-2">
             <div className="w-6 h-6 rounded-full bg-white/10" />
             <div className="w-20 h-3 bg-white/5 rounded-md" />
          </div>
          <div className="w-16 h-3 bg-white/5 rounded-md" />
        </div>
      </div>
    </motion.div>
  );
};

export default BlogSkeleton;
