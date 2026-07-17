"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, ChevronRight, Megaphone, BadgeCheck } from "lucide-react";
import { FaFacebookF, FaXTwitter, FaInstagram, FaPinterestP, FaVk, FaTelegram, FaYoutube, } from "react-icons/fa6";

export default function AuthorPage({ params }) {
  const { author } = params;

  const [activePage, setActivePage] = useState(1);

  // ---------- Dummy data (replace with real fetch using `author`) ----------
  const authorInfo = {
    name: "Ryan Sillers",
    role: "Senior Editor",
    avatar: "/images/author.webp",
    bio: "A senior editor for The Mars that left the company to join the team of Foxiz as a news editor and content creator. An artist by nature who enjoys video games, guitars, action figures, cooking, painting, drawing and good music.",
    articleCount: 77,
    socials: [
      { icon: <FaFacebookF />, href: "#" },
      { icon: <FaInstagram />, href: "#" },
      { icon: <FaPinterestP />, href: "#" },
      { icon: <FaVk />, href: "#" },
      { icon: <FaTelegram />, href: "#" },
    ],
  };

  const categoryColors = {
    TECHNOLOGY: "bg-green-600",
    "THE ESCAPIST": "bg-purple-600",
    INSIDER: "bg-teal-600",
    HEALTH: "bg-green-600",
  };

  const posts = [
    {
      id: 1,
      image: "/images/news1.webp",
      category: "TECHNOLOGY",
      title: "How to Take the Perfect Instagram Selfie: Dos & Don'ts",
      description:
        "Good web design has visual weight, is optimized for various devices, and...",
      date: "Oct 1, 21",
    },
    {
      id: 2,
      image: "/images/news2.webp",
      category: "THE ESCAPIST",
      title: "The Best Islands for Beaches, From Aruba to the Baltics",
      description:
        "Good web design has visual weight, is optimized for various devices, and...",
      date: "Sep 18, 21",
      rating: { score: "9.6", label: "Good Place" },
    },
    {
      id: 3,
      image: "/images/news1.webp",
      category: "THE ESCAPIST",
      title: "9 Awesome Destinations for Solo Female Travelers",
      description:
        "Good web design has visual weight, is optimized for various devices, and...",
      date: "Sep 18, 21",
    },
    {
      id: 4,
      image: "/images/news2.webp",
      category: "INSIDER",
      title: "How Fashion Insiders Are Dressing for New York Fashion Week",
      description:
        "Good web design has visual weight, is optimized for various devices, and...",
      date: "Sep 9, 21",
    },
    {
      id: 5,
      image: "/images/news1.webp",
      category: "INSIDER",
      title: "18 Top Fall Fashion Trends from New York Fashion",
      description:
        "Good web design has visual weight, is optimized for various devices, and...",
      date: "Sep 9, 21",
    },
    {
      id: 6,
      image: "/images/news2.webp",
      category: "TECHNOLOGY",
      title: "Apple iMac M1 Review: the All-In-One for Almost Everyone",
      description:
        "Good web design has visual weight, is optimized for various devices, and...",
      date: "Sep 9, 21",
      rating: { score: "9.4", label: "Good Choose" },
    },
    {
      id: 7,
      image: "/images/news1.webp",
      category: "TECHNOLOGY",
      title: "Google's Self-Designed Tensor Chips will Power Its Next",
      description:
        "Good web design has visual weight, is optimized for various devices, and...",
      date: "Sep 8, 21",
    },
    {
      id: 8,
      image: "/images/news2.webp",
      category: "TECHNOLOGY",
      title: "Sony WF-10XM4: Headphones Are Our Absolute Favorite",
      description:
        "Good web design has visual weight, is optimized for various devices, and...",
      date: "",
      sponsored: true,
    },
  ];

  const followUs = [
    {
      icon: <FaFacebookF />,
      label: "Facebook",
      sub: "Like",
      bg: "bg-blue-600",
    },
    { icon: <FaXTwitter />, label: "X", sub: "Follow", bg: "bg-black" },
    {
      icon: <FaYoutube />,
      label: "Youtube",
      sub: "Subscribe",
      bg: "bg-red-600",
    },
    {
      icon: <FaTelegram />,
      label: "Telegram",
      sub: "Follow",
      bg: "bg-sky-500",
    },
  ];

  const popularMain = {
    image: "/images/news1.webp",
    category: "TECHNOLOGY",
    title: "Here Are the 4 Cheapest Electric Vehicles You Can Buy",
    author: "Ryan Sillers",
    date: "Aug 31, 21",
  };

  const popularList = [
    {
      id: 1,
      title: "The States Braces for Protests Over New COVID Rules",
      badge: "MEMBER ONLY",
    },
    { id: 2, title: "9 Awesome Destinations for Solo Female Travelers" },
    { id: 3, title: "The Best Islands for Beaches, From Aruba to the Baltics" },
    { id: 4, title: "Sony WF-10XM4: Headphones Are Our Absolute Favorite" },
  ];

  const totalPages = 9;
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribed:", email);
    setEmail("");
  };

  const RatingBar = ({ score, label }) => (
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

  return (
    <main className="w-full bg-white">
      {/* BREADCRUMB */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 pt-8">
        <nav className="text-[13px] font-semibold text-gray-500 mb-6">
          <Link href="/" className="hover:text-pink-600 transition-colors">
            Standard News
          </Link>
          <span className="mx-2">&gt;</span>
          <span className="text-gray-800">Articles by: {authorInfo.name}</span>
        </nav>

        {/* AUTHOR HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-dotted border-gray-300">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            <Image
              src={authorInfo.avatar}
              alt={authorInfo.name}
              width={90}
              height={90}
              className="rounded-full object-cover flex-shrink-0"
            />
            <div>
              <h1 className="flex items-center justify-center sm:justify-start gap-2 text-[26px] font-bold text-gray-900 underline decoration-pink-600 decoration-dotted underline-offset-8">
                {authorInfo.name}
                <BadgeCheck
                  size={20}
                  className="text-green-500 fill-green-500 text-white"
                />
              </h1>
              <p className="text-[14px] text-gray-600 leading-6 mt-3 max-w-[650px]">
                {authorInfo.bio}
              </p>
              <div className="flex items-center justify-center sm:justify-start flex-wrap gap-3 mt-3 text-[13px]">
                <span className="font-semibold text-gray-800">
                  {authorInfo.role}
                </span>
                <span className="text-gray-400">/</span>
                <span className="text-gray-500">Follow:</span>
                <div className="flex items-center gap-3">
                  {authorInfo.socials.map((s, idx) => (
                    <a
                      key={idx}
                      href={s.href}
                      className="text-gray-700 hover:text-pink-600 transition-colors"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="text-center flex-shrink-0">
            <p className="text-[32px] font-bold text-gray-900 leading-none">
              {authorInfo.articleCount}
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
              {posts.map((post) => (
                <div key={post.id}>
                  <div className="relative w-full h-[180px] mb-4">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover rounded"
                    />
                    <span
                      className={`absolute bottom-2 left-2 text-white text-[10px] font-bold px-2 py-1 uppercase ${
                        categoryColors[post.category] || "bg-gray-600"
                      }`}
                    >
                      {post.category}
                    </span>
                  </div>

                  <h3 className="text-[16px] font-bold leading-6 text-gray-900 hover:text-pink-600 transition-colors mb-1">
                    <Link href="#">{post.title}</Link>
                  </h3>

                  {post.rating && (
                    <RatingBar
                      score={post.rating.score}
                      label={post.rating.label}
                    />
                  )}

                  <p className="text-[13px] text-gray-500 leading-6 mt-2 mb-3">
                    {post.description}
                  </p>

                  <div className="flex items-center justify-between">
                    {post.sponsored ? (
                      <span className="flex items-center gap-1 text-[12px] font-semibold text-pink-600">
                        <Megaphone size={13} />
                        Sponsored by
                      </span>
                    ) : (
                      <div className="flex items-center gap-2 text-[12px] font-semibold text-gray-800">
                        <Image
                          src={authorInfo.avatar}
                          alt={authorInfo.name}
                          width={22}
                          height={22}
                          className="rounded-full object-cover"
                        />
                        {authorInfo.name}
                        <span className="text-gray-400 font-normal">|</span>
                        <span className="text-gray-500 font-normal">
                          {post.date}
                        </span>
                      </div>
                    )}
                    <Bookmark size={14} className="text-gray-500" />
                  </div>
                </div>
              ))}
            </div>

            {/* PAGINATION */}
            <div className="flex items-center gap-2 mt-14">
              {[1, 2, 3].map((num) => (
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
              ))}
              <span className="px-1 text-gray-400">...</span>
              {[8, 9].map((num) => (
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
              ))}
              <button className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="lg:col-span-4 space-y-8">
            {/* FOLLOW US */}
            <div className="text-center">
              <h3 className="text-[20px] font-bold text-gray-900">Follow US</h3>
              <p className="text-[13px] text-gray-500 mb-5">
                Find US on Social Medias
              </p>
              <div className="grid grid-cols-4 gap-3">
                {followUs.map((social) => (
                  <div
                    key={social.label}
                    className="flex flex-col items-center"
                  >
                    <div
                      className={`w-12 h-12 flex items-center justify-center rounded-full text-white text-[16px] mb-2 ${social.bg}`}
                    >
                      {social.icon}
                    </div>
                    <p className="text-[12px] font-bold text-gray-900">
                      {social.label}
                    </p>
                    <p className="text-[11px] text-gray-500">{social.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* NEWSLETTER */}
            <div className="border border-gray-200 rounded p-6 text-center">
              <p className="text-pink-600 text-[24px] font-extrabold mb-3">
                FOXIZ
              </p>
              <h3 className="text-[18px] font-bold text-gray-900 mb-2">
                Weekly Newsletter
              </h3>
              <p className="text-[13px] text-gray-500 mb-5">
                Subscribe to our newsletter to get our newest articles
                instantly!
              </p>

              <form onSubmit={handleSubscribe} className="space-y-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full h-[46px] bg-gray-100 px-4 text-sm outline-none"
                />
                <button
                  type="submit"
                  className="w-full bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold py-3 transition-colors"
                >
                  Sign Up Now
                </button>
              </form>

              <label className="flex items-start gap-2 mt-4 text-[12px] text-gray-600 text-left">
                <input type="checkbox" className="mt-1" />I have read and agree
                to the terms &amp; conditions
              </label>
            </div>

            {/* POPULAR NEWS */}
            <div>
              <h3 className="text-[18px] font-bold text-gray-900 mb-4">
                Popular News
              </h3>

              <Link href="#" className="block group mb-4">
                <div className="relative w-full h-[180px] mb-3">
                  <Image
                    src={popularMain.image}
                    alt={popularMain.title}
                    fill
                    className="object-cover rounded"
                  />
                  <span className="absolute bottom-2 left-2 bg-green-600 text-white text-[10px] font-bold px-2 py-1 uppercase">
                    {popularMain.category}
                  </span>
                </div>
                <h4 className="text-[15px] font-bold text-gray-900 group-hover:text-pink-600 transition-colors mb-2">
                  {popularMain.title}
                </h4>
                <p className="text-[12px] text-gray-500">
                  {popularMain.author} · {popularMain.date}
                </p>
              </Link>

              <ul className="space-y-3 border-t border-gray-200 pt-4">
                {popularList.map((item) => (
                  <li key={item.id} className="flex items-start gap-2">
                    <span className="text-pink-600 font-bold mt-[2px]">+</span>
                    <p className="text-[13px] leading-5">
                      {item.badge && (
                        <span className="inline-block bg-pink-600 text-white text-[9px] font-bold px-2 py-[2px] uppercase mr-2 align-middle">
                          {item.badge}
                        </span>
                      )}
                      <Link
                        href="#"
                        className="font-bold text-gray-900 hover:text-pink-600 transition-colors"
                      >
                        {item.title}
                      </Link>
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* ADVERTISEMENT */}
            <div>
              <p className="text-center text-[12px] text-gray-400 mb-3">
                - Advertisement -
              </p>
              <div className="relative w-full h-[220px] rounded overflow-hidden">
                <Image
                  src="/images/ad.webp"
                  alt="Advertisement"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}