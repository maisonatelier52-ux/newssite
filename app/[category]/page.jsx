"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark } from "lucide-react";

export default function CategoryPage({ params }) {
  const { category } = params;

  // ---------- Dummy data (replace with real fetch using `category`) ----------
  const categoryInfo = {
    title: "U.K News",
    description:
      "Politics is the art of looking for trouble, finding it everywhere, diagnosing it incorrectly and applying the wrong remedies.",
    promoImage: "/images/news2.webp",
  };

  const heroPost = {
    image: "/images/news1.webp",
    category: "U.K NEWS",
    title: "White House Reminds Lawmakers not to Travel to Afghanistan",
    description:
      "Politics is the art of looking for trouble, finding it everywhere, diagnosing it incorrectly and applying the wrong remedies",
    author: "Ryan Sillers",
    avatar: "/images/author.webp",
    date: "Aug 28, 21",
  };

  const sidePosts = [
    {
      id: 1,
      image: "/images/news2.webp",
      badge: "MEMBER ONLY",
      title: "The States Braces for Protests Over New COVID Rules",
      author: "Ryan Sillers",
      avatar: "/images/author.webp",
      date: "Aug 29, 21",
    },
    {
      id: 2,
      image: "/images/news1.webp",
      title: "The Census is About to Set Our Politics on Fire",
      author: "Ryan Sillers",
      avatar: "/images/author.webp",
      date: "Aug 27, 21",
    },
  ];

  const latestPosts = [
    {
      id: 1,
      image: "/images/news2.webp",
      category: "ENGINEERING",
      title: "Key Trends Developing in Global Equity Markets",
      description: "Good web design has visual weight, is optimized for various devices, and...",
      author: "Ryan Sillers",
      avatar: "/images/author.webp",
      date: "Aug 29, 21",
    },
    {
      id: 2,
      image: "/images/news1.webp",
      category: "BIOLOGY",
      title: "Global Warming Is Changing How Hurricanes Work",
      description: "Good web design has visual weight, is optimized for various devices, and...",
      author: "Ryan Sillers",
      avatar: "/images/author.webp",
      date: "Aug 28, 21",
    },
    {
      id: 3,
      image: "/images/news2.webp",
      category: "CONGRESS",
      title: "One Day Noticed, Politicians Wary Resignation Timetable",
      description: "Good web design has visual weight, is optimized for various devices, and...",
      author: "Ryan Sillers",
      avatar: "/images/author.webp",
      date: "Aug 28, 21",
    },
    {
      id: 4,
      image: "/images/news1.webp",
      category: "DEMOCRAT",
      title: "Coronavirus Resurgence Could Cause Major Problems for Soldiers Spring",
      description: "Good web design has visual weight, is optimized for various devices, and...",
      author: "Ryan Sillers",
      avatar: "/images/author.webp",
      date: "Aug 28, 21",
    },
    {
      id: 5,
      image: "/images/news2.webp",
      category: "CONSERVATIVE",
      title: "National Day Rally Sacrifice, Effort Needed to Preserve Harmony",
      description: "Good web design has visual weight, is optimized for various devices, and...",
      author: "Ryan Sillers",
      avatar: "/images/author.webp",
      date: "Aug 28, 21",
    },
    {
      id: 6,
      image: "/images/news1.webp",
      category: "CONGRESS",
      title: "Municipal Politicians to Debate Introduction of Vaccination Passport",
      description: "Good web design has visual weight, is optimized for various devices, and...",
      author: "Ryan Sillers",
      avatar: "/images/author.webp",
      date: "Aug 27, 21",
    },
  ];

  return (
    <main className="w-full bg-white">
      {/* HEADER: breadcrumb + title + promo image */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 pt-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-[600px]">
            <nav className="text-[13px] font-semibold text-gray-500 mb-3">
              <Link href="/" className="hover:text-pink-600 transition-colors">
                Standard News
              </Link>
              <span className="mx-2">&gt;</span>
              <Link href="/blog" className="hover:text-pink-600 transition-colors">
                Blog
              </Link>
              <span className="mx-2">&gt;</span>
              <span className="text-gray-800 capitalize">{categoryInfo.title}</span>
            </nav>

            <h1 className="text-[32px] sm:text-[38px] font-bold text-gray-900 mb-4 capitalize">
              {categoryInfo.title}
            </h1>

            <p className="text-[15px] text-gray-600 leading-7">
              {categoryInfo.description}
            </p>
          </div>

          <div className="relative w-full lg:w-[380px] h-[200px] flex-shrink-0 rounded overflow-hidden">
            <Image
              src={categoryInfo.promoImage}
              alt={categoryInfo.title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* FEATURED GRID */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* HERO POST */}
          <div className="lg:col-span-2 relative h-[350px] sm:h-[480px] rounded overflow-hidden group">
            <Image
              src={heroPost.image}
              alt={heroPost.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            <div className="absolute bottom-0 left-0 p-6 text-white w-full">
              <span className="inline-block bg-pink-600 text-white text-[11px] font-bold px-3 py-1 uppercase mb-3">
                {heroPost.category}
              </span>
              <h2 className="text-[24px] sm:text-[30px] font-bold leading-tight mb-3">
                {heroPost.title}
              </h2>
              <p className="text-[13px] text-gray-300 leading-6 mb-4 max-w-[550px] hidden sm:block">
                {heroPost.description}
              </p>
              <div className="flex items-center gap-2 text-[13px]">
                <Image
                  src={heroPost.avatar}
                  alt={heroPost.author}
                  width={26}
                  height={26}
                  className="rounded-full object-cover"
                />
                <span className="font-bold">{heroPost.author}</span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-300">{heroPost.date}</span>
              </div>
            </div>
          </div>

          {/* SIDE POSTS */}
          <div className="flex flex-col gap-5">
            {sidePosts.map((post) => (
              <div
                key={post.id}
                className="relative flex-1 min-h-[165px] sm:min-h-[230px] rounded overflow-hidden group"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                <div className="absolute bottom-0 left-0 p-4 text-white w-full">
                  {post.badge && (
                    <span className="inline-block bg-pink-600 text-white text-[10px] font-bold px-2 py-1 uppercase mb-2">
                      {post.badge}
                    </span>
                  )}
                  <h3 className="text-[15px] font-bold leading-5 mb-3">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-2 text-[12px]">
                    <Image
                      src={post.avatar}
                      alt={post.author}
                      width={22}
                      height={22}
                      className="rounded-full object-cover"
                    />
                    <span className="font-bold">{post.author}</span>
                    <span className="text-gray-400">|</span>
                    <span className="text-gray-300">{post.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ADVERTISEMENT */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 mt-10">
        <p className="text-center text-[12px] text-gray-400 mb-3">
          - Advertisement -
        </p>
        <div className="relative w-full h-[110px] rounded overflow-hidden">
          <Image
            src="/images/ad.webp"
            alt="Advertisement"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* LATEST POSTS */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 py-12">
        <h2 className="flex items-center gap-2 text-[20px] font-bold text-gray-900 pb-3 border-b-2 border-gray-900 mb-8">
          <span className="w-3 h-3 bg-pink-600 inline-block" />
          Latest {categoryInfo.title} News
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {latestPosts.map((post) => (
            <Link key={post.id} href="#" className="group">
              <div className="relative w-full h-[200px] mb-4">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover rounded"
                />
                <span className="absolute bottom-2 left-2 bg-pink-600 text-white text-[10px] font-bold px-2 py-1 uppercase">
                  {post.category}
                </span>
              </div>

              <h3 className="text-[17px] font-bold leading-6 text-gray-900 group-hover:text-pink-600 transition-colors mb-2">
                {post.title}
              </h3>

              <p className="text-[13px] text-gray-500 leading-6 mb-3">
                {post.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[12px] font-semibold text-gray-800">
                  <Image
                    src={post.avatar}
                    alt={post.author}
                    width={22}
                    height={22}
                    className="rounded-full object-cover"
                  />
                  {post.author}
                  <span className="text-gray-400 font-normal">|</span>
                  <span className="text-gray-500 font-normal">{post.date}</span>
                </div>
                <Bookmark size={14} className="text-gray-500" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}