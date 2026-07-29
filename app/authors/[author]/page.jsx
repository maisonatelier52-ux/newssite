"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, ChevronRight, Megaphone, BadgeCheck } from "lucide-react";
import {
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
  FaPinterestP,
  FaVk,
  FaTelegram,
  FaYoutube,
} from "react-icons/fa6";

// ⚠️ Adjust these paths to match where this page.jsx actually lives relative to /public/data and /utils
import articleData from "../../../public/data/article.json";
import authorData from "../../../public/data/author.json";

// Dates in articles.json are stored as "DD/MM/YYYY"
const parseDate = (dateStr) => {
  const [day, month, year] = dateStr.split("/");
  return new Date(year, month - 1, day);
};

const formatDate = (dateStr) => {
  const d = parseDate(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "2-digit" });
};

// Maps the "type" string stored in authors.json to a real icon component
const socialIconMap = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  pinterest: FaPinterestP,
  vk: FaVk,
  telegram: FaTelegram,
};

const categoryColors = {
  technology: "bg-green-600",
  "the-escapist": "bg-purple-600",
  insider: "bg-teal-600",
  health: "bg-green-600",
};

function RatingBar({ score, label }) {
  return (
    <div className="flex items-center gap-2 mt-2">
      <div className="flex h-[6px] w-[90px] rounded overflow-hidden">
        <span className="w-1/3 bg-red-500" />
        <span className="w-1/3 bg-yellow-400" />
        <span className="w-1/3 bg-green-500" />
      </div>
      <span className="text-[13px] font-bold text-gray-900">
        {score} <span className="font-normal text-gray-500">out of 10</span>
      </span>
      <span className="text-[13px] text-gray-500">· {label}</span>
    </div>
  );
}

const POSTS_PER_PAGE = 8;

export default function AuthorPage({ params }) {
  const { author: authorSlug } = use(params);

  const [activePage, setActivePage] = useState(1);
  const [email, setEmail] = useState("");

  // Find the author whose slug field matches the URL param
  const authorName = Object.keys(authorData).find(
    (name) => authorData[name].slug === authorSlug
  );
  const author = authorName ? authorData[authorName] : null;

  // Flatten every category's posts, tagging each with its category key
  const allPosts = Object.entries(articleData).flatMap(([category, posts]) =>
    posts.map((post) => ({ ...post, category }))
  );

  // Only this author's posts, newest first
  const authorPosts = author
    ? allPosts
        .filter((post) => {
          const postAuthorName =
            typeof post.author === "string" ? post.author : post.author?.name;
          return postAuthorName === authorName;
        })
        .sort((a, b) => parseDate(b.date) - parseDate(a.date))
    : [];

  const totalPages = Math.max(1, Math.ceil(authorPosts.length / POSTS_PER_PAGE));
  const paginatedPosts = authorPosts.slice(
    (activePage - 1) * POSTS_PER_PAGE,
    activePage * POSTS_PER_PAGE
  );

  // Latest posts from other authors, for the sidebar "Popular News" block
  const otherPosts = allPosts
    .filter((post) => {
      const postAuthorName =
        typeof post.author === "string" ? post.author : post.author?.name;
      return postAuthorName !== authorName;
    })
    .sort((a, b) => parseDate(b.date) - parseDate(a.date));

  const popularMain = otherPosts[0] || null;
  const popularList = otherPosts.slice(1, 5);

  const followUs = [
    { icon: <FaFacebookF />, label: "Facebook", sub: "Like", bg: "bg-blue-600" },
    { icon: <FaXTwitter />, label: "X", sub: "Follow", bg: "bg-black" },
    { icon: <FaYoutube />, label: "Youtube", sub: "Subscribe", bg: "bg-red-600" },
    { icon: <FaTelegram />, label: "Telegram", sub: "Follow", bg: "bg-sky-500" },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribed:", email);
    setEmail("");
  };

  if (!author) {
    return (
      <main className="w-full bg-white">
        <div className="max-w-[1300px] mx-auto px-5 lg:px-8 py-20 text-center">
          <h1 className="text-[24px] font-bold text-gray-900 mb-2">
            Author Not Found
          </h1>
          <p className="text-[14px] text-gray-500">
            No author matches "{authorSlug}". Check that this name exists in
            authors.json.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full bg-white">
      {/* BREADCRUMB */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 pt-8">
        <nav className="text-[13px] font-semibold text-gray-500 mb-6">
          <Link href="/" className="hover:text-pink-600 transition-colors">Standard News</Link>
          <span className="mx-2">&gt;</span>
          <span className="text-gray-800">Articles by: {authorName}</span>
        </nav>

        {/* AUTHOR HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-dotted border-gray-300">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            <Image src={author.avatar} alt={authorName} width={90} height={90} className="rounded-full object-cover flex-shrink-0"/>
            <div>
              <h1 className="flex items-center justify-center sm:justify-start gap-2 text-[26px] font-bold text-gray-900 underline decoration-pink-600 decoration-dotted underline-offset-8">
                {authorName}
                <BadgeCheck size={20} className="text-green-500 fill-green-500 text-white"/>
              </h1>
              <p className="text-[14px] text-gray-600 leading-6 mt-3 max-w-[650px]">
                {author.bio}
              </p>
              <div className="flex items-center justify-center sm:justify-start flex-wrap gap-3 mt-3 text-[13px]">
                <span className="font-semibold text-gray-800">{author.role}</span>
                <span className="text-gray-400">/</span>
                <span className="text-gray-500">Follow:</span>
                <div className="flex items-center gap-3">
                  {author.socials?.map((s, idx) => {
                    const Icon = socialIconMap[s.type];
                    if (!Icon) return null;
                    return (
                      <a key={idx} href={s.href} className="text-gray-700 hover:text-pink-600 transition-colors">
                        <Icon />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="text-center flex-shrink-0">
            <p className="text-[32px] font-bold text-gray-900 leading-none">
              {authorPosts.length}
            </p>
            <p className="text-[13px] text-gray-500">Articles</p>
          </div>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* POSTS GRID */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
              {paginatedPosts.map((post) => (
                <div key={post.slug}>
                  <div className="relative w-full h-[180px] mb-4">
                    <Image src={post.image} alt={post.title} fill className="object-cover rounded"/>
                    <span
                      className={`absolute bottom-2 left-2 text-white text-[10px] font-bold px-2 py-1 uppercase ${
                        categoryColors[post.category] || "bg-gray-600"
                      }`}
                    >
                      {post.category.replace(/-/g, " ")}
                    </span>
                  </div>

                  <h3 className="text-[16px] font-bold leading-6 text-gray-900 hover:text-pink-600 transition-colors mb-1">
                    <Link href={`/${post.category}/${post.slug}`}>{post.title}</Link>
                  </h3>

                  {post.rating && (
                    <RatingBar score={post.rating.score} label={post.rating.label} />
                  )}

                  <p className="text-[13px] text-gray-500 leading-6 mt-2 mb-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    {post.sponsored ? (
                      <span className="flex items-center gap-1 text-[12px] font-semibold text-pink-600">
                        <Megaphone size={13} />
                        Sponsored by
                      </span>
                    ) : (
                      <div className="flex items-center gap-2 text-[12px] font-semibold text-gray-800">
                        <Image src={author.avatar} alt={authorName} width={22} height={22} className="rounded-full object-cover"/>
                        {authorName}
                        <span className="text-gray-400 font-normal">|</span>
                        <span className="text-gray-500 font-normal">{formatDate(post.date)}</span>
                      </div>
                    )}
                    <Bookmark size={14} className="text-gray-500" />
                  </div>
                </div>
              ))}
            </div>

            {authorPosts.length === 0 && (
              <p className="text-[14px] text-gray-500 mt-10">
                No published articles found for this author yet.
              </p>
            )}

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="flex items-center gap-2 mt-14">
                {[...Array(totalPages)].map((_, i) => {
                  const num = i + 1;
                  return (
                    <button
                      key={num}
                      onClick={() => setActivePage(num)}
                      className={`w-9 h-9 text-[13px] font-bold rounded ${
                        activePage === num
                          ? "bg-pink-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
                <button
                  onClick={() => setActivePage((p) => Math.min(totalPages, p + 1))}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>

          {/* SIDEBAR */}
          <div className="lg:col-span-4 space-y-8">
            {/* FOLLOW US */}
            <div className="text-center">
              <h3 className="text-[20px] font-bold text-gray-900">Follow US</h3>
              <p className="text-[13px] text-gray-500 mb-5">Find US on Social Medias</p>
              <div className="grid grid-cols-4 gap-3">
                {followUs.map((social) => (
                  <div key={social.label} className="flex flex-col items-center">
                    <div className={`w-12 h-12 flex items-center justify-center rounded-full text-white text-[16px] mb-2 ${social.bg}`}>
                      {social.icon}
                    </div>
                    <p className="text-[12px] font-bold text-gray-900">{social.label}</p>
                    <p className="text-[11px] text-gray-500">{social.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* NEWSLETTER */}
            <div className="border border-gray-200 rounded p-6 text-center">
              <p className="text-pink-600 text-[24px] font-extrabold mb-3">FOXIZ</p>
              <h3 className="text-[18px] font-bold text-gray-900 mb-2">Weekly Newsletter</h3>
              <p className="text-[13px] text-gray-500 mb-5">Subscribe to our newsletter to get our newest articles instantly!</p>
              <form onSubmit={handleSubscribe} className="space-y-3">
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="w-full h-[46px] bg-gray-100 px-4 text-sm outline-none"/>
                <button type="submit" className="w-full bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold py-3 transition-colors">
                  Sign Up Now
                </button>
              </form>
              <label className="flex items-start gap-2 mt-4 text-[12px] text-gray-600 text-left">
                <input type="checkbox" className="mt-1" />I have read and agree to the terms &amp; conditions
              </label>
            </div>

            {/* POPULAR NEWS */}
            {popularMain && (
              <div>
                <h3 className="text-[18px] font-bold text-gray-900 mb-4">Popular News</h3>

                <Link href={`/${popularMain.category}/${popularMain.slug}`} className="block group mb-4">
                  <div className="relative w-full h-[180px] mb-3">
                    <Image src={popularMain.image} alt={popularMain.title} fill className="object-cover rounded"/>
                    <span className="absolute bottom-2 left-2 bg-green-600 text-white text-[10px] font-bold px-2 py-1 uppercase">
                      {popularMain.category.replace(/-/g, " ")}
                    </span>
                  </div>
                  <h4 className="text-[15px] font-bold text-gray-900 group-hover:text-pink-600 transition-colors mb-2">
                    {popularMain.title}
                  </h4>
                  <p className="text-[12px] text-gray-500">
                    {typeof popularMain.author === "string" ? popularMain.author : popularMain.author?.name} · {formatDate(popularMain.date)}
                  </p>
                </Link>

                <ul className="space-y-3 border-t border-gray-200 pt-4">
                  {popularList.map((item) => (
                    <li key={item.slug} className="flex items-start gap-2">
                      <span className="text-pink-600 font-bold mt-[2px]">+</span>
                      <Link href={`/${item.category}/${item.slug}`} className="text-[13px] font-bold text-gray-900 hover:text-pink-600 transition-colors leading-5">
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* ADVERTISEMENT */}
            <div>
              <p className="text-center text-[12px] text-gray-400 mb-3">- Advertisement -</p>
              <div className="relative w-full h-[220px] rounded overflow-hidden">
                <Image src="/images/ad.webp" alt="Advertisement" fill className="object-cover"/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}