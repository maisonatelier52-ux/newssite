import Link from "next/link";
import Image from "next/image";
import { Bookmark } from "lucide-react";

// ⚠️ Adjust these paths to match where LatestNews.jsx actually lives relative to /public/data
import articleData from "../public/data/article.json";
import authorData from "../public/data/author.json";

const DEFAULT_AVATAR = "/images/author.webp";

// Dates in articles.json are stored as "DD/MM/YYYY"
const parseDate = (dateStr) => {
  const [day, month, year] = dateStr.split("/");
  return new Date(year, month - 1, day);
};

const formatDate = (dateStr) => {
  const d = parseDate(dateStr);
  const day = String(d.getDate()).padStart(2, "0");
  const month = d.toLocaleString("en-US", { month: "short" });
  const year = d.getFullYear();
  return `${day} ${month}, ${year}`;
};

// Flatten every category's posts into one list, tagging each with its category key
const allPosts = Object.entries(articleData).flatMap(([category, posts]) =>
  posts.map((post) => ({ ...post, category }))
);

// Sort newest → oldest, take the top 4 for the homepage
const latestPosts = [...allPosts]
  .sort((a, b) => parseDate(b.date) - parseDate(a.date))
  .slice(0, 4);

export default function LatestNews() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-5 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {latestPosts.map((post) => {
          // post.author is usually just a name string ("Ryan Sillers"),
          // so look up their real profile in authors.json for the avatar.
          const authorName =
            typeof post.author === "string"
              ? post.author
              : post.author?.name || "Unknown";

          const authorProfile = authorData[authorName];

          const authorAvatar =
            authorProfile?.avatar ||
            (typeof post.author === "object" && post.author?.avatar) ||
            DEFAULT_AVATAR;

          return (
            <Link
              key={post.slug}
              href={`/${post.category}/${post.slug}`}
              className="group overflow-hidden bg-white"
            >
              {/* IMAGE */}
              <Image
                src={post.image}
                alt={post.title}
                width={700}
                height={400}
                className="w-full h-[185px] object-cover"
              />

              {/* TITLE */}
              <h3 className="mt-3 px-1 text-[18px] leading-[1.3] font-bold text-black group-hover:text-pink-600 transition">
                {post.title.length > 55
                  ? post.title.slice(0, 55) + "..."
                  : post.title}
              </h3>

              {/* AUTHOR AREA */}
              <div className="mt-4 px-1 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Image
                    src={authorAvatar}
                    alt={authorName}
                    width={30}
                    height={30}
                    className="w-[30px] h-[30px] rounded-full object-cover"
                  />

                  <div>
                    <p className="text-[13px] font-semibold text-black">
                      {authorName}
                    </p>
                    <p className="text-[12px] text-gray-500">
                      {formatDate(post.date)}
                    </p>
                  </div>
                </div>

                <Bookmark size={18} strokeWidth={2} className="text-black" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}