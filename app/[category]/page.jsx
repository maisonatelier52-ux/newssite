import Image from "next/image";
import Link from "next/link";
import { Bookmark } from "lucide-react";

// ⚠️ Adjust these paths to match where this page.jsx actually lives relative to /public/data
import articleData from "../../public/data/article.json";
import authorData from "../../public/data/author.json";

const DEFAULT_AVATAR = "/images/author.webp";

// Dates in articles.json are stored as "DD/MM/YYYY"
const parseDate = (dateStr) => {
  const [day, month, year] = dateStr.split("/");
  return new Date(year, month - 1, day);
};

const formatDate = (dateStr) => {
  const d = parseDate(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "2-digit" });
};

// Turns "u-k-news" into "U K News" for display
const formatCategoryLabel = (key) =>
  key
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export default async function CategoryPage({ params }) {
  const { category } = await params;

  // Only articles that belong to this category, newest first
  const categoryPosts = (articleData[category] || [])
    .slice()
    .sort((a, b) => parseDate(b.date) - parseDate(a.date));

  const categoryInfo = {
    title: formatCategoryLabel(category),
    description:
      categoryPosts[0]?.excerpt ||
      "Browse the latest stories and updates from this category.",
    promoImage: categoryPosts[0]?.image || "/images/news2.webp",
  };

  return (
    <main className="w-full bg-white">
      {/* HEADER: breadcrumb + title + promo image */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 pt-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-[600px]">
            <nav className="text-[13px] font-semibold text-gray-500 mb-3">
              <Link href="/" className="hover:text-pink-600 transition-colors">Standard News</Link>
              <span className="mx-2">&gt;</span>
              <Link href="/blog" className="hover:text-pink-600 transition-colors">Blog</Link>
              <span className="mx-2">&gt;</span>
              <span className="text-gray-800">{categoryInfo.title}</span>
            </nav>

            <h1 className="text-[32px] sm:text-[38px] font-bold text-gray-900 mb-4">
              {categoryInfo.title}
            </h1>

            <p className="text-[15px] text-gray-600 leading-7">
              {categoryInfo.description}
            </p>
          </div>

          <div className="relative w-full lg:w-[380px] h-[200px] flex-shrink-0 rounded overflow-hidden">
            <Image src={categoryInfo.promoImage} alt={categoryInfo.title} fill className="object-cover" />
          </div>
        </div>
      </div>

      {/* LATEST POSTS */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 py-12">
        <h2 className="flex items-center gap-2 text-[20px] font-bold text-gray-900 pb-3 border-b-2 border-gray-900 mb-8">
          <span className="w-3 h-3 bg-pink-600 inline-block" />
          Latest {categoryInfo.title} News
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {categoryPosts.map((post) => {
            const authorName =
              typeof post.author === "string" ? post.author : post.author?.name || "Unknown";
            const authorAvatar = authorData[authorName]?.avatar || DEFAULT_AVATAR;

            return (
              <Link key={post.slug} href={`/${category}/${post.slug}`} className="group">
                <div className="relative w-full h-[200px] mb-4">
                  <Image src={post.image} alt={post.title} fill className="object-cover rounded" />
                  <span className="absolute bottom-2 left-2 bg-pink-600 text-white text-[10px] font-bold px-2 py-1 uppercase">
                    {categoryInfo.title}
                  </span>
                </div>

                <h3 className="text-[17px] font-bold leading-6 text-gray-900 group-hover:text-pink-600 transition-colors mb-2">
                  {post.title}
                </h3>

                <p className="text-[13px] text-gray-500 leading-6 mb-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-gray-800">
                    <Image src={authorAvatar} alt={authorName} width={22} height={22} className="rounded-full object-cover" />
                    {authorName}
                    <span className="text-gray-400 font-normal">|</span>
                    <span className="text-gray-500 font-normal">{formatDate(post.date)}</span>
                  </div>
                  <Bookmark size={14} className="text-gray-500" />
                </div>
              </Link>
            );
          })}
        </div>

        {categoryPosts.length === 0 && (
          <p className="text-[14px] text-gray-500">
            No articles found in the "{category}" category yet.
          </p>
        )}
      </div>
    </main>
  );
}