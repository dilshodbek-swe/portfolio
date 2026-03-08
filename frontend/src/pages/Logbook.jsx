import React, { useEffect, useState } from "react";
import { Search, X, ChevronDown } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { getBlogTimestamp } from "@/lib/blog";
import { getBlogs } from "@/services/api";
import BlogCard from "@/components/logbook/BlogCard";
import BlogModal from "@/components/logbook/BlogModal";

const Logbook = () => {
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("new-old"); 
  const [selectedBlog, setSelectedBlog] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setBlogs(await getBlogs());
      } catch (err) {
        console.error("Error fetching blogs:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);


  useEffect(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = blogs.filter(
      (blog) =>
        !query ||
        String(blog.title ?? "").toLowerCase().includes(query) ||
        String(blog.content ?? "").toLowerCase().includes(query)
    );

    filtered.sort((a, b) =>
      sortOrder === "new-old"
        ? getBlogTimestamp(b) - getBlogTimestamp(a)
        : getBlogTimestamp(a) - getBlogTimestamp(b)
    );

    setFilteredBlogs(filtered);
  }, [blogs, searchQuery, sortOrder]);

  const openBlogModal = (blog) => setSelectedBlog(blog);
  const closeBlogModal = () => setSelectedBlog(null);

  // Lock page scroll while the modal is open, and always restore it
  // (including when navigating away with the modal still open).
  useEffect(() => {
    if (!selectedBlog) return;

    document.body.style.overflow = "hidden";
    const handleEscape = (e) => {
      if (e.key === "Escape") closeBlogModal();
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedBlog]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden py-8">
      <div
        className={cn(
          "absolute inset-0 z-0 pointer-events-none",
          "[background-size:20px_20px]",
          "[background-image:radial-gradient(#404040_1px,transparent_1px)]"
        )}
      />
      <div className="absolute inset-0 z-10 pointer-events-none bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search and Filter Bar */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
          {/* Search Bar */}
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400 size-4 group-focus-within:text-neutral-300 transition-colors duration-200" />
            <input
              type="text"
              placeholder="Search blogs by title or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-gradient-to-br from-black/60 to-black/40 backdrop-blur-md border border-neutral-800/80 rounded-xl text-white placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-600/50 focus:border-neutral-600 transition-all duration-300 hover:border-neutral-700 hover:bg-gradient-to-br hover:from-black/70 hover:to-black/50 shadow-lg shadow-black/20"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-500 hover:text-neutral-300 transition-colors"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {/* Sort Filter */}
          <div className="relative flex gap-2">
            <div className="relative group">
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="px-5 py-3 pr-10 bg-gradient-to-br from-black/60 to-black/40 backdrop-blur-md border border-neutral-800/80 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-neutral-600/50 focus:border-neutral-600 cursor-pointer transition-all duration-300 hover:border-neutral-700 hover:bg-gradient-to-br hover:from-black/70 hover:to-black/50 shadow-lg shadow-black/20 appearance-none"
              >
                <option value="new-old" className="bg-black text-white">
                  Most Recent
                </option>
                <option value="old-new" className="bg-black text-white">
                  Oldest First
                </option>
              </select>
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <ChevronDown className="size-4 text-neutral-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Blogs List */}
        <div className="space-y-4">
          {loading ? (
            <p className="text-center text-neutral-400 py-12">Loading blogs...</p>
          ) : filteredBlogs.length > 0 ? (
            filteredBlogs.map((blog, i) => (
              <BlogCard
                key={blog.id ?? blog._id ?? i}
                blog={blog}
                onOpen={openBlogModal}
              />
            ))
          ) : (
            <p className="text-center text-neutral-400 py-12">
              {error
                ? "Couldn't load blogs right now. Please try again in a minute."
                : searchQuery ? "No blogs found matching your search." : "No blogs yet."}
            </p>
          )}
        </div>
      </div>

      {/* Blog Modal */}
      <AnimatePresence>
        {selectedBlog && (
          <BlogModal blog={selectedBlog} onClose={closeBlogModal} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Logbook;
