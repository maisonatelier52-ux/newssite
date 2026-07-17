"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {Bookmark, Share2, Printer, Mail, MoreHorizontal, ChevronLeft, ChevronRight, MessageSquare, Tag, Link2, } from "lucide-react";
import {FaFacebookF, FaXTwitter, FaYoutube, FaTelegram, } from "react-icons/fa6";

export default function ArticlePage({ params }) {
  const { category, slug } = params;

  const [activePage, setActivePage] = useState(1);
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");

  // ---------- Dummy data (replace with real fetch using category/slug) ----------
  const article = {
    breadcrumb: ["Standard News", "Blog", "Technology"],
    category: "TECHNOLOGY",
    title: "How to Take the Perfect Instagram Selfie: Dos & Don'ts",
    excerpt:
      "Modern technology has become a total phenomenon for civilization, the defining force of a new social order in which efficiency is no longer an option but a necessity imposed on all human activity.",
    image: "/images/news1.webp",
    photoCredit: "Matt Mullenweg",
    author: {
      name: "Ryan Sillers",
      role: "Senior Editor",
      avatar: "/images/author.webp",
    },
    published: "Oct 1, 21",
    updated: "Apr 7, 22 8:03 am",
    highlight: "Technology is best when it brings people together.",
    sectionNumber: "1",
    sectionTitle: "Good design is making something intelligible and memorable",
    quote:
      "Good design is making something intelligible and memorable. Great design is making something memorable and meaningful.",
    quoteAuthor: "Dieter Rams",
    tags: ["Design", "Engineering", "Innovation"],
    sources: ["rubynews.com", "timenews.com"],
    via: ["ThemeRuby", "MarsNews"],
  };

  const furtherReading = [
    "Here Are the 4 Cheapest Electric Vehicles You Can Buy",
    "Corsair HS80 RGB Wireless Gaming Headset Review",
    "Protect Your Phone while Protecting Yourself Against Excessive Blue Light",
    "Master MG300 Wireless Gaming Headset Review",
    "Can We Recreate Dinosaurs from Their DNA?",
  ];

  const quickLinks = ["My Bookmark", "Interests", "Contact Us", "Blog Index"];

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
    image: "/images/news2.webp",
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

  const relatedPosts = [
    {
      id: 1,
      image: "/images/news1.webp",
      category: "U.K NEWS",
      title: "Key Trends Developing in Global Equity Markets",
      date: "Aug 29, 21",
    },
    {
      id: 2,
      image: "/images/news2.webp",
      category: "TECHNOLOGY",
      title: "Apple iMac M1 Review: the All-In-One for Almost Everyone",
      date: "Sep 6, 21",
    },
    {
      id: 3,
      image: "/images/news1.webp",
      category: "TECHNOLOGY",
      title: "Google's Self-Designed Tensor Chips will Power Its Next",
      date: "Sep 6, 21",
    },
    {
      id: 4,
      image: "/images/news2.webp",
      category: "TECHNOLOGY",
      title: "Google Must Allow Developers to Use Other Payment Systems",
      date: "Aug 6, 21",
    },
  ];

  const totalPages = 5;

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    console.log("Comment submitted:", comment);
    setComment("");
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribed:", email);
    setEmail("");
  };

  return (
    <main className="w-full bg-white">
      {/* BREADCRUMB */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 pt-6">
        <nav className="text-[13px] font-semibold text-gray-500">
          {article.breadcrumb.map((crumb, idx) => (
            <span key={idx}>
              <Link href="#" className="hover:text-pink-600 transition-colors">
                {crumb}
              </Link>
              <span className="mx-2">&gt;</span>
            </span>
          ))}
          <span className="text-gray-800">{article.title}</span>
        </nav>
      </div>

      {/* HERO */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 mt-4">
        <div className="relative w-full">
          {/* IMAGE — always its own fixed-height box, never covered */}
          <div className="relative w-full h-[220px] sm:h-[420px] lg:h-[520px] rounded overflow-hidden">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
            />
            <span className="hidden sm:block absolute bottom-4 right-4 text-[12px] text-white/80 italic">
              {article.photoCredit}
            </span>
          </div>

          {/* CONTENT BOX — stacked below image on mobile, absolute overlay from sm: up */}
          <div className="bg-black/90 sm:bg-black/85 text-white p-5 sm:p-7 sm:absolute sm:left-0 sm:bottom-0 sm:w-[65%] lg:w-[55%]">
            <span className="inline-block bg-teal-600 text-white text-[11px] font-bold px-3 py-1 uppercase mb-3">
              {article.category}
            </span>
            <h1 className="text-[20px] sm:text-[30px] font-bold leading-tight mb-3">
              {article.title}
            </h1>
            <p className="text-[13px] text-gray-300 leading-6 mb-4">
              {article.excerpt}
            </p>

            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <Image
                  src={article.author.avatar}
                  alt={article.author.name}
                  width={38}
                  height={38}
                  className="rounded-full object-cover"
                />
                <div className="text-[12px]">
                  <span className="font-bold text-pink-500">
                    {article.author.name}
                  </span>{" "}
                  <span className="text-gray-400">- {article.author.role}</span>
                  <p className="text-gray-400">
                    Published: {article.published}
                  </p>
                  <p className="text-gray-400">
                    Last updated: {article.updated}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-white">
                <button className="flex items-center gap-1 text-[12px] font-semibold">
                  <Share2 size={14} /> Share
                </button>
                <FaFacebookF size={14} className="cursor-pointer" />
                <FaXTwitter size={14} className="cursor-pointer" />
                <Mail size={14} className="cursor-pointer" />
                <Printer size={14} className="cursor-pointer" />
                <MoreHorizontal size={16} className="cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HIGHLIGHT LINE */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 mt-6">
        <p className="border-l-4 border-pink-600 pl-4 text-[14px] font-semibold text-gray-700 italic">
          {article.highlight}
        </p>
      </div>

      {/* MAIN GRID */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* SHARE RAIL — stretches full row height so it can stick the whole way down */}
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center gap-4 sticky top-24 self-start">
            <span className="text-[10px] font-bold text-gray-400 tracking-wide">
              SHARE
            </span>
            <button className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white transition-colors">
              <FaFacebookF size={14} />
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-black hover:text-white transition-colors">
              <FaXTwitter size={14} />
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-orange-500 hover:text-white transition-colors">
              <Mail size={14} />
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-700 hover:text-white transition-colors">
              <Printer size={14} />
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-700 hover:text-white transition-colors">
              <MoreHorizontal size={16} />
            </button>
          </div>

          {/* ARTICLE CONTENT */}
          <div className="lg:col-span-7">
            {/* SECTION HEADER */}
            <div className="flex items-center justify-between bg-gray-50 px-4 py-3 rounded mb-6">
              <div className="flex items-center gap-3">
                <span className="bg-pink-600 text-white text-[11px] font-bold px-3 py-1 uppercase">
                  Section
                </span>
                <p className="text-[14px] font-bold text-gray-900">
                  {article.sectionNumber} - {article.sectionTitle}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-7 h-7 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-200">
                  <ChevronLeft size={14} />
                </button>
                <button className="w-7 h-7 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-200">
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* PARAGRAPH WITH DROP CAP */}
            <p className="text-[15px] leading-8 text-gray-700 mb-6">
              <span className="float-left text-[60px] font-bold leading-[50px] pr-2 text-gray-900">
                G
              </span>
              ood web design has visual weight, is{" "}
              <a href="#" className="text-pink-600 underline font-semibold">
                optimized for various devices
              </a>
              , and has content that is prioritized for the medium. The most
              important elements of a web page should have more visual weight to{" "}
              <span className="font-bold">"naturally attract"</span> a visitor's
              attention.
            </p>

            <p className="text-[15px] leading-8 text-gray-700 mb-8">
              Optimization for various types of devices and resolutions plays a
              fundamental role in modern website design. Web page layouts should
              be{" "}
              <a href="#" className="text-pink-600 underline font-semibold">
                genuinely responsive
              </a>{" "}
              and not rely on any fixed-size elements. Web designers using{" "}
              <a href="#" className="text-pink-600 underline font-semibold">
                fluid grids
              </a>{" "}
              and flexible images will guarantee that a web page will render
              well on a variety of devices, windows, and screen sizes.
            </p>

            {/* BLOCKQUOTE */}
            <div className="text-center py-8">
              <span className="text-[60px] leading-none text-pink-600 font-serif">
                &ldquo;
              </span>
              <p className="text-[22px] font-bold text-gray-900 leading-snug max-w-[600px] mx-auto -mt-4">
                {article.quote}
              </p>
              <p className="text-[13px] text-gray-500 mt-4">
                <span className="inline-block w-6 border-t border-gray-400 align-middle mr-2" />
                {article.quoteAuthor}
              </p>
            </div>

            <p className="text-[15px] leading-8 text-gray-700 mb-8">
              Most users search for something interesting (or useful) and
              clickable; as soon as some promising candidates are found, users
              click.{" "}
              <span className="font-bold text-gray-900">
                If the new page doesn't meet users' expectations,
              </span>{" "}
              the back button is clicked and the search process is continued.
            </p>

            {/* PAGINATION */}
            <div className="flex items-center justify-between flex-wrap gap-3 mb-10">
              <div className="flex items-center gap-2">
                {[...Array(totalPages)].map((_, i) => {
                  const pageNum = i + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setActivePage(pageNum)}
                      className={`w-8 h-8 text-[13px] font-bold rounded ${
                        activePage === pageNum
                          ? "bg-pink-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
              <button className="flex items-center gap-2 text-[13px] font-bold text-gray-800 hover:text-pink-600">
                Next Page
                <ChevronRight size={14} />
              </button>
            </div>

            {/* FURTHER READING */}
            <ul className="space-y-3 mb-8">
              {furtherReading.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold mt-[2px]">+</span>
                  <Link
                    href="#"
                    className="text-[14px] font-bold text-gray-900 hover:text-pink-600 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>

            {/* QUICK LINK */}
            <div className="mb-8">
              <h3 className="text-[15px] font-bold text-gray-900 mb-3">
                Quick Link
              </h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-[14px] font-semibold text-gray-800 hover:text-pink-600 transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-gray-200 mb-6" />

            {/* META: TAGGED / SOURCES / VIA */}
            <div className="space-y-2 mb-8 text-[13px]">
              <p className="flex items-center gap-2 text-gray-700">
                <Tag size={14} />
                <span className="font-bold text-gray-900">TAGGED:</span>
                <span className="font-semibold">{article.tags.join(", ")}</span>
              </p>
              <p className="flex items-center gap-2 text-gray-700">
                <Mail size={14} />
                <span className="font-bold text-gray-900">SOURCES:</span>
                <span className="font-semibold">
                  {article.sources.join(", ")}
                </span>
              </p>
              <p className="flex items-center gap-2 text-gray-700">
                <Link2 size={14} />
                <span className="font-bold text-gray-900">VIA:</span>
                <span className="font-semibold">{article.via.join(", ")}</span>
              </p>
            </div>

            {/* SHARE THIS ARTICLE */}
            <div className="flex items-center flex-wrap gap-3 mb-10">
              <p className="flex items-center gap-2 text-[14px] font-bold text-gray-900">
                <Share2 size={16} />
                Share This Article
              </p>
              <div className="flex items-center gap-2">
                <button className="w-9 h-9 flex items-center justify-center bg-blue-600 text-white rounded">
                  <FaFacebookF size={14} />
                </button>
                <button className="w-9 h-9 flex items-center justify-center bg-black text-white rounded">
                  <FaXTwitter size={14} />
                </button>
                <button className="w-9 h-9 flex items-center justify-center bg-orange-500 text-white rounded">
                  <Mail size={14} />
                </button>
                <button className="w-9 h-9 flex items-center justify-center bg-gray-700 text-white rounded">
                  <Printer size={14} />
                </button>
              </div>
            </div>

            {/* LEAVE A COMMENT */}
            <div>
              <h3 className="flex items-center gap-2 text-[18px] font-bold text-gray-900 mb-2">
                <MessageSquare size={18} />
                Leave a Comment
              </h3>
              <p className="text-[13px] text-gray-500 italic mb-4">
                Your email address will not be published. Required fields are
                marked *
              </p>

              <form onSubmit={handleCommentSubmit}>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Leave a Comment"
                  rows={6}
                  className="w-full bg-gray-100 p-4 text-sm outline-none resize-none mb-4"
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Your name"
                    className="h-[46px] bg-gray-100 px-4 text-sm outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Your email"
                    className="h-[46px] bg-gray-100 px-4 text-sm outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Your website"
                    className="h-[46px] bg-gray-100 px-4 text-sm outline-none"
                  />
                </div>

                <label className="flex items-center gap-2 text-[13px] text-gray-600 mb-5">
                  <input type="checkbox" />
                  Save my name, email, and website in this browser for the next
                  time I comment.
                </label>

                <button
                  type="submit"
                  className="bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold px-6 py-3 transition-colors"
                >
                  Post Comment
                </button>
              </form>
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
                  <span className="absolute bottom-2 left-2 bg-teal-600 text-white text-[10px] font-bold px-2 py-1 uppercase">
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
              <div className="w-full h-[220px] bg-gray-100 flex items-center justify-center rounded">
                <p className="text-[14px] font-semibold text-gray-500">
                  Right Place for Your Ads
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* YOU MIGHT ALSO LIKE — full-width section, outside the article/sidebar grid */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 pb-14">
        <h2 className="flex items-center gap-2 text-[20px] font-bold text-gray-900 pb-3 border-b-2 border-gray-900 mb-6">
          <span className="w-3 h-3 bg-pink-600 inline-block" />
          You Might Also Like
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {relatedPosts.map((post) => (
            <Link key={post.id} href="#" className="group">
              <div className="relative w-full h-[180px] mb-3">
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
              <h3 className="text-[14px] font-bold leading-5 text-gray-900 group-hover:text-pink-600 transition-colors">
                {post.title}
              </h3>
              <div className="flex items-center justify-between mt-2">
                <p className="text-[12px] text-gray-500">{post.date}</p>
                <Bookmark size={13} className="text-gray-500" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}