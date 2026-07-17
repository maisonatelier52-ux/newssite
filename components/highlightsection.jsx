"use client";

import Image from "next/image";
import { Bookmark } from "lucide-react";
import {
  FaFacebookF,
  FaXTwitter,
  FaPinterestP,
  FaInstagram,
} from "react-icons/fa6";

export default function HighlightedSection({ title = "Insider" }) {
  // Dummy data
  const mainPost = {
    image: "/images/news1.webp",
    category: "Insider",
    title: "Citizen Watches Review: Is Citizen a Good Watch Brand?",
    description:
      "Disclosure: This is a sponsored post containing affiliate links. We received compensation and courtesy product from Citizen in exchange for...",
  };

  const smallPosts = [
    { id: 1, image: "/images/news1.webp", title: "How Jennifer Aniston 'Struggles With Depression' Inspired New Album", date: "Sep 1, 21" },
    { id: 2, image: "/images/news2.webp", title: "10+ Pics That Prove Jennifer Is a Timeless Beauty", date: "Aug 29, 21" },
    { id: 3, image: "/images/news1.webp", title: "How To Wear Brown In 15 Easy And Stylish Ways", date: "Aug 29, 21" },
    { id: 4, image: "/images/news2.webp", title: "16 Top of Our Favorite Outdoor Clothing Brands", date: "Aug 29, 21" },
    { id: 5, image: "/images/news1.webp", title: "Hidden Ways To Save Money That You Might Be Missing", date: "Aug 28, 21" },
    { id: 6, image: "/images/news2.webp", title: "12 Summer Outfit Formulas for Lazy Girls Everywhere", date: "Aug 28, 21" },
  ];

  const socialStats = [
    { icon: <FaFacebookF />, label: "Like", count: "248.1K", bg: "bg-blue-50", color: "text-blue-600" },
    { icon: <FaXTwitter />, label: "Follow", count: "69.1K", bg: "bg-gray-100", color: "text-black" },
    { icon: <FaPinterestP />, label: "Pin", count: "134K", bg: "bg-red-50", color: "text-red-600" },
    { icon: <FaInstagram />, label: "Follow", count: "54.3K", bg: "bg-purple-50", color: "text-purple-600" },
  ];

  return (
    <section className="w-full bg-white px-5 lg:px-12 py-8">
      <div className="max-w-[1400px] mx-auto">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[20px] font-bold border-l-4 border-teal-600 pl-3">
            {title}
          </h2>
          <a
            href="#"
            className="text-[13px] font-bold uppercase tracking-wide hover:text-teal-600 transition-colors"
          >
            View All
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* MAIN POST */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-12 gap-6">
            {/* IMAGE */}
            <div className="sm:col-span-5 relative">
              <Image
                src={mainPost.image}
                alt={mainPost.title}
                width={500}
                height={340}
                className="w-full h-[300px] object-cover rounded"
              />
              <span className="absolute bottom-3 left-3 bg-teal-600 text-white text-[11px] font-bold px-3 py-1 uppercase">
                {mainPost.category}
              </span>
            </div>

            {/* CONTENT */}
            <div className="sm:col-span-7 flex flex-col justify-center">
              <h3 className="text-[26px] font-bold leading-snug mb-3 text-gray-900">
                {mainPost.title}
              </h3>
              <p className="text-[15px] text-gray-500 leading-7 mb-5">
                {mainPost.description}
              </p>

              <div className="flex items-center justify-end">
                <Bookmark size={18} className="text-gray-700" />
              </div>
            </div>
          </div>

          {/* SOCIAL PANEL */}
          <div className="lg:col-span-3 relative">
            <span className="absolute -top-3 right-0 text-[40px] font-extrabold text-gray-100 select-none pointer-events-none">
              SOCIALS
            </span>

            <h3 className="relative z-10 text-[20px] font-bold mb-6">
              Follow Us
            </h3>

            <div className="relative z-10 grid grid-cols-4 gap-4">
              {socialStats.map((social, idx) => (
                <div key={idx} className="flex flex-col items-center text-center">
                  <div
                    className={`w-14 h-14 flex items-center justify-center rounded-full text-[18px] mb-2 ${social.bg} ${social.color}`}
                  >
                    {social.icon}
                  </div>
                  <p className="text-[15px] font-bold text-gray-900">
                    {social.count}
                  </p>
                  <p className="text-[12px] text-gray-500">{social.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SMALL POSTS GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 mt-10">
          {smallPosts.map((post) => (
            <div key={post.id} className="flex flex-col gap-2">
              <Image
                src={post.image}
                alt={post.title}
                width={280}
                height={200}
                className="w-full h-[160px] object-cover rounded"
              />
              <h3 className="text-[14px] font-bold leading-5 text-gray-900">
                {post.title}
              </h3>
              <div className="flex items-center justify-between mt-1">
                <p className="text-[12px] text-gray-500">{post.date}</p>
                <Bookmark size={14} className="text-gray-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}