import React from "react";
import { X } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { formatDateAndTime } from "@/lib/blog";

const BlogModal = ({ blog, onClose }) => {
  if (!blog) return null;
  const formattedDate = formatDateAndTime(blog);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
        {/* Blurred backdrop sides */}
        <motion.div
          initial={{ backdropFilter: "blur(0px)" }}
          animate={{ backdropFilter: "blur(2px)" }}
          exit={{ backdropFilter: "blur(0px)" }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-black/60 cursor-pointer"
          onClick={onClose}
        />

        {/* Clickable side areas */}
        <div className="absolute inset-0 flex items-center justify-center py-8 pointer-events-none">
          <div className="flex-1 pointer-events-auto cursor-pointer" onClick={onClose} />
          <div className="w-full max-w-4xl relative flex flex-col pointer-events-auto" onClick={(e) => e.stopPropagation()}>
            {/* Blog content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ 
                type: "spring", 
                damping: 25, 
                stiffness: 300,
                duration: 0.4 
              }}
              className="relative bg-black/90 backdrop-blur-xl border border-neutral-800 rounded-2xl p-8 mx-4 h-[calc(100vh-4rem)] overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-700 scrollbar-track-transparent shadow-2xl shadow-black/50"
            >
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-neutral-800/50 hover:bg-neutral-700 transition-colors duration-200 z-10"
                aria-label="Close"
              >
                <X className="size-5 text-neutral-400" />
              </button>

              {/* Blog content */}
              <div className="space-y-6 pr-8">
                <div className="flex flex-col gap-3">
                  <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-b from-neutral-200 to-neutral-400 bg-clip-text text-transparent">
                    {blog.title}
                  </h1>
                  {formattedDate && (
                    <div className="text-sm text-neutral-500 font-medium tracking-wide flex items-center gap-2">
                      <span className="text-neutral-600">•</span>
                      <span>{formattedDate}</span>
                    </div>
                  )}
                </div>
                <div className="w-full h-px bg-gradient-to-r from-transparent via-neutral-700 to-transparent" />
                <div className="prose prose-invert max-w-none">
                  <p className="text-neutral-300 text-base sm:text-lg leading-relaxed whitespace-pre-wrap">
                    {blog.content}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="flex-1 pointer-events-auto cursor-pointer" onClick={onClose} />
        </div>
      </motion.div>
  );
};

export default BlogModal;
