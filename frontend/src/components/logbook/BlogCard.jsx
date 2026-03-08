import React from "react";
import { PlusIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDateAndTime, getPreviewText } from "@/lib/blog";

const BlogCard = ({ blog, onOpen }) => {
  const previewText = getPreviewText(blog.content);
  const formattedDate = formatDateAndTime(blog);

  return (
    <div
      className={cn(
        "relative mx-auto flex w-full max-w-3xl flex-col justify-between gap-y-4 border border-neutral-800 bg-black/40 backdrop-blur-sm px-6 py-6 cursor-pointer transition-all duration-300 hover:bg-black/60 hover:border-neutral-700 hover:shadow-lg hover:shadow-neutral-900/50 rounded-xl overflow-hidden"
      )}
      onClick={() => onOpen(blog)}
    >
      {/* Decorative corner elements */}
      <PlusIcon
        className="absolute top-[-8px] left-[-8px] z-1 size-5 text-neutral-700"
        strokeWidth={1.5}
      />
      <PlusIcon
        className="absolute top-[-8px] right-[-8px] z-1 size-5 text-neutral-700"
        strokeWidth={1.5}
      />
      <PlusIcon
        className="absolute bottom-[-8px] left-[-8px] z-1 size-5 text-neutral-700"
        strokeWidth={1.5}
      />
      <PlusIcon
        className="absolute right-[-8px] bottom-[-8px] z-1 size-5 text-neutral-700"
        strokeWidth={1.5}
      />

      {/* Side borders */}
      <div className="-inset-y-4 pointer-events-none absolute left-0 w-px border-l border-neutral-800" />
      <div className="-inset-y-4 pointer-events-none absolute right-0 w-px border-r border-neutral-800" />

      {/* Content */}
      <div className="space-y-3 relative z-10">
        <div className="flex flex-col gap-2">
          <h2 className="font-bold text-xl sm:text-2xl bg-gradient-to-b from-neutral-200 to-neutral-400 bg-clip-text text-transparent">
            {blog.title}
          </h2>
          {formattedDate && (
            <div className="text-xs sm:text-sm text-neutral-500 font-medium tracking-wide flex items-center gap-1.5">
              <span className="text-neutral-600">•</span>
              <span>{formattedDate}</span>
            </div>
          )}
        </div>
        <div className="relative">
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
            {previewText}
          </p>
          {previewText !== blog.content && (
            <div className="mt-3 text-xs text-neutral-500 italic">
              Click to read more...
            </div>
          )}
        </div>
      </div>

      {/* Hover effect gradient */}
      <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-neutral-900/20 via-transparent to-transparent pointer-events-none rounded-xl" />
    </div>
  );
};

export default BlogCard;
