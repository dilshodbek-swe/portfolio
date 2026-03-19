// Helpers for working with blog posts returned by the backend.

/** First `maxLines` non-empty lines of a post, joined into one string. */
export const getPreviewText = (content = "", maxLines = 2) => {
  const lines = String(content).split("\n").filter((line) => line.trim() !== "");
  return lines.slice(0, maxLines).join(" ");
};

/**
 * Timestamp (ms) used for sorting. The API returns `date` and `time` as
 * separate fields, so both are combined when `createdAt` is missing.
 */
export const getBlogTimestamp = (blog) => {
  const raw = blog.createdAt ?? blog.date;
  if (!raw) return 0;
  let iso = String(raw);
  if (!blog.createdAt && blog.time) {
    iso = `${iso.split("T")[0].split(" ")[0]}T${String(blog.time).trim()}`;
  }
  const t = new Date(iso).getTime();
  return Number.isNaN(t) ? 0 : t;
};

/** Human-readable date, e.g. "Mar 7, 2026 at 7:40 PM IST". Returns null if invalid. */
export const formatDateAndTime = (blog) => {
  const ensureUTC = (isoStr) => {
    if (typeof isoStr !== 'string') return isoStr;
if (/[zZ]|[+-]\d{2}:?\d{2}/.test(isoStr)) return isoStr;
    return isoStr + 'Z';
  };

  let date = null;

  if (blog.createdAt) {
    const val = typeof blog.createdAt === 'string' ? ensureUTC(blog.createdAt) : blog.createdAt;
    date = new Date(val);
  }
  else if (blog.date) {
    let dateStr = blog.date;

    if (blog.time) {
      let timeStr = String(blog.time).trim();

      if (dateStr.includes('T')) {
        dateStr = dateStr.split('T')[0];
      }
      if (dateStr.includes(' ')) {
        dateStr = dateStr.split(' ')[0];
      }

      timeStr = timeStr.split('+')[0].split('Z')[0].trim();

      const timeParts = timeStr.split(':');
      if (timeParts.length === 2) {
        timeStr = `${timeStr}:00`;
      } else if (timeParts.length === 1 && timeStr.length === 4) {
        timeStr = `${timeStr.slice(0, 2)}:${timeStr.slice(2)}:00`;
      }

      let iso = `${dateStr}T${timeStr}`;
      iso = ensureUTC(iso);
      date = new Date(iso);
    } else {
      dateStr = dateStr.includes('T') ? dateStr : `${dateStr}T00:00:00`;
      dateStr = ensureUTC(dateStr);
      date = new Date(dateStr);
    }
  } else {
    return null;
  }

  if (!date || isNaN(date.getTime())) {
    return null;
  }

  const zone = { timeZone: 'Asia/Kolkata' };
  try {
    const datePart = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', ...zone });
    const timePart = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true, ...zone });
    return `${datePart} at ${timePart} IST`;
  } catch (error) {
    console.error('Error formatting date:', error, blog);
    return null;
  }
};

/** Estimated reading time in minutes (≈200 words per minute, at least 1). */
export const getReadingTime = (content = "") => {
  const words = String(content).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};

/** Date part only, e.g. "Nov 21, 2025". */
export const formatDate = (blog) => formatDateAndTime(blog)?.split(" at ")[0] ?? null;
