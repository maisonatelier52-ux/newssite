import Image from "next/image";
import Link from "next/link";
import { Bookmark } from "lucide-react";

// ⚠️ Adjust this path to match where Technology.jsx actually lives relative to /public/data
import articleData from "../public/data/article.json";

// Dates in articles.json are stored as "DD/MM/YYYY"
const parseDate = (dateStr) => {
  const [day, month, year] = dateStr.split("/");
  return new Date(year, month - 1, day);
};

const formatDate = (dateStr) => {
  const d = parseDate(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "2-digit" });
};

export default function Technology({
  title = "Technology",
  category = "technology",
  adImage = "/images/ad.webp",
}) {
  // Only articles from this category, newest first, capped at 6
  const posts = (articleData[category] || [])
    .slice()
    .sort((a, b) => parseDate(b.date) - parseDate(a.date))
    .slice(0, 6);

  return (
    <section className="w-full bg-white px-5 lg:px-16 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-[17px] font-bold border-l-4 border-purple-600 pl-2">{title}</h2>
        <Link
          href={`/${category}`}
          className="text-sm font-semibold cursor-pointer hover:text-purple-600 transition-colors"
        >
          View All
        </Link>
      </div>

      {/* Horizontal Row of up to 6 Items */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {posts.map((post) => (
          <Link key={post.slug} href={`/${category}/${post.slug}`} className="flex flex-col group">
            <Image
              src={post.image}
              alt={post.title}
              width={160}
              height={120}
              className="w-full h-[120px] sm:h-[130px] lg:h-[140px] object-cover rounded"
            />
            <h3 className="text-[12px] font-bold mt-1 leading-5 group-hover:text-purple-600 transition-colors">
              {post.title}
            </h3>
            <p className="text-[10px] text-gray-500 mt-1">{formatDate(post.date)}</p>
            <Bookmark size={14} className="mt-1 text-gray-600" />
          </Link>
        ))}

        {posts.length === 0 && (
          <p className="col-span-full text-sm text-gray-500">
            No articles found in the "{category}" category yet.
          </p>
        )}
      </div>

      {/* Advertisement Banner - Smaller Width */}
      <div className="mt-6 w-full flex justify-center">
        <div className="w-full sm:w-[600px] lg:w-[700px]">
          <Image
            src={adImage}
            alt="Advertisement"
            width={700}
            height={150}
            className="w-full h-[150px] sm:h-[180px] lg:h-[100px] object-cover rounded"
          />
        </div>
      </div>
    </section>
  );
}