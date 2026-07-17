"use client";

import Image from "next/image";
import { Bookmark } from "lucide-react";

export default function PopularArticleSection({ title = "Most Read", posts = [] }) {
  const dummyPosts = [
    {
      id: 1,
      image: "/images/news1.webp",
      avatar: "/images/author.webp",
      title: "White House Reminds Lawmakers not to Travel to Afghanistan",
      author: "Ryan Sillers",
      date: "Aug 28, 21",
    },
    {
      id: 2,
      image: "/images/news2.webp",
      avatar: "/images/author.webp",
      title: "What You Need to Know about Covid Delta Variant",
      author: "Ryan Sillers",
      date: "Aug 1, 21",
    },
    {
      id: 3,
      image: "/images/news1.webp",
      avatar: "/images/author.webp",
      title: "What Are Some Ways to Prevent the Spread of COVID-19?",
      author: "Ryan Sillers",
      date: "Aug 11, 21",
    },
    {
      id: 4,
      image: "/images/news2.webp",
      avatar: "/images/author.webp",
      title: "These are The Countries Where Crypto is Restricted or Illegal",
      author: "Ryan Sillers",
      date: "Aug 28, 21",
    },
  ];

  const renderPosts = posts.length > 0 ? posts : dummyPosts;

  return (
    <section className="w-full bg-gray-950 px-5 lg:px-12 py-12 text-white">
      {/* Header */}
      <div className="relative text-center mb-8">
        <span className="block text-[48px] sm:text-[64px] font-extrabold text-white/10 leading-none select-none pointer-events-none">
          POPULAR
        </span>
        <h2 className="absolute inset-0 flex items-center justify-center text-[24px] font-bold">
          {title}
        </h2>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {renderPosts.map((post) => (
          <div
            key={post.id}
            className="relative h-[380px] rounded overflow-hidden group"
          >
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/45" />

            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <h3 className="text-white text-[20px] font-bold leading-7 mb-5">
                {post.title}
              </h3>

              <div className="flex items-center gap-2 text-[13px] text-gray-200">
                <Image
                  src={post.avatar}
                  alt={post.author}
                  width={28}
                  height={28}
                  className="rounded-full object-cover"
                />
                <span className="font-bold text-white">{post.author}</span>
                <span className="text-gray-400">|</span>
                <span>{post.date}</span>
                <Bookmark size={14} className="ml-2 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}