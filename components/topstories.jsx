"use client";

import Image from "next/image";
import { Bookmark } from "lucide-react";

export default function TopStories({ title = "Latest News", posts = [] }) {
  const dummyPosts = [
    {
      id: 1,
      image: "/images/news1.webp",
      category: "INSIDER",
      title: "David is Tommy Wiseau in the First Teaser for The Amazon Warrior",
      description: "Music expresses feeling and thought, without language. It was below and before...",
      author: "Ryan Sillers",
      date: "Aug 28, 21",
    },
    {
      id: 2,
      image: "/images/news2.webp",
      category: "INSIDER",
      badge: "MEMBER ONLY",
      title: "The Best Street Style From Paris Fashion Week Spring",
      description: "Paris Fashion Week's combined digital and physical season kicked off with IRL...",
      author: "Ryan Sillers",
      date: "Aug 27, 21",
    },
    {
      id: 3,
      image: "/images/news1.webp",
      category: "INSIDER",
      title: "Fashionable Summer Accessories to Dress Up Your Travel Look",
      description: "The summer is a fun and energetic time of year, and a...",
      author: "Ryan Sillers",
      date: "Aug 27, 21",
    },
    {
      id: 4,
      image: "/images/news2.webp",
      category: "INSIDER",
      title: "8 Reasons Your Best Friend Makes The Best Shopping Partner",
      description: "You may have seen or come across boys who have female best...",
      author: "Ryan Sillers",
      date: "Aug 26, 21",
    },
    {
      id: 5,
      image: "/images/news1.webp",
      category: "INSIDER",
      title: "21 The Most Stylish Wedding Guest Dresses For Spring",
      description: "If you are a guest on a spring wedding it's the perfect...",
      author: "Ryan Sillers",
      date: "Aug 19, 21",
    },
    {
      id: 6,
      image: "/images/news2.webp",
      category: "INSIDER",
      title: "Jennifer Shows You How to Wear a T-shirt as a Hipster",
      description: "Celebrities Wearing Balmain: From Kim Kardashian And Kendall Jenner, To Sophia Loren...",
      author: "Ryan Sillers",
      date: "Aug 19, 21",
    },
  ];

  const renderPosts = posts.length > 0 ? posts : dummyPosts;

  // group posts into rows of 2 so we can add a dotted divider between rows
  const rows = [];
  for (let i = 0; i < renderPosts.length; i += 2) {
    rows.push(renderPosts.slice(i, i + 2));
  }

  return (
    <section className="w-full bg-white px-5 lg:px-12 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-[20px] font-bold text-gray-900">{title}</h2>
        <span className="text-[13px] font-bold uppercase tracking-wide cursor-pointer hover:text-purple-600 transition-colors">
          View The Blog
        </span>
      </div>

      {/* Rows of posts */}
      <div>
        {rows.map((row, rowIdx) => (
          <div
            key={rowIdx}
            className={`grid grid-cols-1 sm:grid-cols-2 sm:divide-x sm:divide-gray-500 gap-6 sm:gap-0 ${
              rowIdx !== rows.length - 1
                ? "border-b border-dotted border-gray-500 pb-6 mb-6"
                : ""
            }`}
          >
            {row.map((post) => (
              <div
                key={post.id}
                className="flex flex-row gap-4 sm:px-6 first:sm:pl-0 last:sm:pr-0"
              >
                {/* IMAGE */}
                <div className="relative flex-shrink-0 w-[170px] h-[170px]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover rounded"
                  />
                  <span className="absolute bottom-2 left-2 bg-teal-600 text-white text-[10px] font-bold px-2 py-1 uppercase">
                    {post.category}
                  </span>
                </div>

                {/* CONTENT */}
                <div className="flex-1">
                  {post.badge && (
                    <span className="inline-block bg-pink-600 text-white text-[10px] font-bold px-2 py-1 uppercase mr-2 align-middle">
                      {post.badge}
                    </span>
                  )}
                  <h3 className="inline text-[16px] font-bold leading-6 text-gray-900">
                    {post.title}
                  </h3>
                  <p className="text-[13px] text-gray-500 mt-2 leading-6">
                    {post.description}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <p className="text-[12px] font-semibold text-gray-800">
                      {post.author} <span className="text-gray-400">|</span>{" "}
                      {post.date}
                    </p>
                    <Bookmark size={14} className="text-gray-700" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}