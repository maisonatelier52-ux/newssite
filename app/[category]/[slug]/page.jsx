"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Bookmark,
  Share2,
  Printer,
  Mail,
  MoreHorizontal,
  Tag,
  Link2,
  ChevronDown,
} from "lucide-react";
import {
  FaFacebookF,
  FaXTwitter,
  FaYoutube,
  FaTelegram,
} from "react-icons/fa6";

// ── JSON data ─────────────────────────────────────────────────────────────
// Adjust this path to wherever articles.json actually lives in your project,
// e.g. "@/public/data/articles.json" or "../../../public/data/articles.json"
import articleData from "../../../public/data/article.json";

// ── Helpers ───────────────────────────────────────────────────────────────

const parseDate = (dateStr) => {
  // expects "DD/MM/YYYY"
  const [day, month, year] = dateStr.split("/");
  return new Date(year, month - 1, day);
};

// Pull one article at a time from other categories (round-robin), same
// approach as the reference project, so "related"/"popular" content stays
// varied instead of just dumping the newest category first.
const getLatestFromOtherCategories = (currentCategory, count = 15) => {
  const otherCats = Object.keys(articleData).filter(
    (cat) => cat.toLowerCase() !== currentCategory.toLowerCase()
  );
  const buckets = {};
  otherCats.forEach((cat) => {
    buckets[cat] = [...(articleData[cat] || [])].sort(
      (a, b) => parseDate(b.date) - parseDate(a.date)
    );
  });
  const result = [];
  const pointers = {};
  otherCats.forEach((cat) => (pointers[cat] = 0));
  while (result.length < count) {
    let added = false;
    for (const cat of otherCats) {
      if (result.length >= count) break;
      const idx = pointers[cat];
      if (buckets[cat][idx]) {
        result.push({ ...buckets[cat][idx], categoryKey: cat });
        pointers[cat]++;
        added = true;
      }
    }
    if (!added) break;
  }
  return result.sort((a, b) => parseDate(b.date) - parseDate(a.date));
};

export default function ArticlePage({ params }) {
  const { category, slug } = use(params);
  const [email, setEmail] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // ---------- Look up the article from JSON instead of dummy data ----------
  const categoryKey = category?.toLowerCase();
  const categoryPosts = articleData[categoryKey] || [];
  const found = categoryPosts.find((item) => item.slug === slug);

  if (!found) {
    return (
      <main className="w-full bg-white py-24 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Article not found
        </h1>
        <p className="text-gray-500 mb-6">
          The article you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/" className="text-pink-600 font-semibold hover:underline">
          Back to Home
        </Link>
      </main>
    );
  }

  // Map the JSON shape onto the same "article" object your JSX already expects
  const article = {
    breadcrumb: ["Standard News", "Blog", categoryKey],
    category: (categoryKey || "").toUpperCase(),
    title: found.title,
    excerpt: found.excerpt,
    image: found.image,
    photoCredit: found.photoCredit,
    author: found.author,
    published: found.published,
    updated: found.updated,
    highlight: found.highlight,
    quote: found.quote,
    quoteAuthor: found.quoteAuthor,
    tags: found.tags || [],
    sources: found.sources || [],
    via: found.via || [],
  };

  // "content" from JSON replaces the old hardcoded extraSections/paragraphs.
  // heading -> h2 block, paragraph -> normal paragraph, matching your old
  // extraSections shape ({ heading, paragraph }) as closely as possible so
  // your JSX below barely has to change.
  const contentBlocks = found.content || [];
  const extraSections = [];
  for (let i = 0; i < contentBlocks.length; i++) {
    const block = contentBlocks[i];
    if (block.type === "heading") {
      const next = contentBlocks[i + 1];
      extraSections.push({
        heading: block.text,
        paragraph: next && next.type === "paragraph" ? next.text : "",
      });
      if (next && next.type === "paragraph") i++;
    }
  }
  // Intro paragraphs are any leading paragraph blocks before the first heading
  const introParagraphs = [];
  for (const block of contentBlocks) {
    if (block.type === "heading") break;
    if (block.type === "paragraph") introParagraphs.push(block.text);
  }

  const faqs = found.faqs || [];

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

  // ---------- Derive Popular News + Related Posts from JSON ----------
  const pool = getLatestFromOtherCategories(categoryKey, 15);

  const popularMain = pool[0]
    ? {
        image: pool[0].image,
        category: (pool[0].categoryKey || "").toUpperCase(),
        title: pool[0].title,
        author: pool[0].author?.name || "Staff Writer",
        date: pool[0].published,
      }
    : null;

  const popularList = pool.slice(1, 5).map((p, idx) => ({
    id: idx,
    title: p.title,
    href: `/${p.categoryKey}/${p.slug}`,
  }));

  // Related posts: prefer other articles in the SAME category first, then
  // fall back to the cross-category pool so the grid is always filled.
  const sameCategoryOthers = categoryPosts
    .filter((p) => p.slug !== slug)
    .map((p) => ({ ...p, categoryKey }));
  const relatedSource = [...sameCategoryOthers, ...pool].slice(0, 4);
  const relatedPosts = relatedSource.map((p, idx) => ({
    id: idx,
    image: p.image,
    category: (p.categoryKey || "").toUpperCase(),
    title: p.title,
    date: p.published,
    href: `/${p.categoryKey}/${p.slug}`,
  }));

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
            <Image src={article.image} alt={article.title} fill className="object-cover"/>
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
                <Image src={article.author.avatar} alt={article.author.name} width={38} height={38} className="rounded-full object-cover"/>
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
          {/* SHARE RAIL */}
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center gap-4 sticky top-24 self-start">
            <span className="text-[10px] font-bold text-gray-400 tracking-wide">SHARE</span>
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
            {/* PARAGRAPH WITH DROP CAP (first intro paragraph from JSON) */}
            {introParagraphs[0] && (
              <p className="text-[15px] leading-8 text-gray-700 mb-6">
                <span className="float-left text-[60px] font-bold leading-[50px] pr-2 text-gray-900">
                  {introParagraphs[0].charAt(0)}
                </span>
                {introParagraphs[0].slice(1)}
              </p>
            )}

            {/* Remaining intro paragraphs */}
            {introParagraphs.slice(1).map((text, idx) => (
              <p key={idx} className="text-[15px] leading-8 text-gray-700 mb-8">
                {text}
              </p>
            ))}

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

            {/* EXTRA CONTENT SECTIONS (heading + paragraph pairs from JSON) */}
            {extraSections.map((section, idx) => (
              <div key={idx} className="mb-8">
                <h2 className="text-[20px] font-bold text-gray-900 mb-3">
                  {section.heading}
                </h2>
                <p className="text-[15px] leading-8 text-gray-700">
                  {section.paragraph}
                </p>
              </div>
            ))}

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

            {/* FAQ SECTION */}
            {faqs.length > 0 && (
              <div className="mb-10">
                <h2 className="text-[20px] font-bold text-gray-900 mb-5">
                  Frequently Asked Questions
                </h2>

                <div className="space-y-3">
                  {faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={idx}
                        className="border border-gray-200 rounded overflow-hidden"
                      >
                        <button
                          onClick={() => toggleFaq(idx)}
                          className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors"
                        >
                          <span className="text-[15px] font-bold text-gray-900">
                            {faq.question}
                          </span>
                          <ChevronDown
                            size={18}
                            className={`flex-shrink-0 text-gray-600 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <div
                          className={`grid transition-all duration-300 ease-in-out ${
                            isOpen
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="px-5 py-4 text-[14px] leading-7 text-gray-600 border-t border-gray-200">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SHARE THIS ARTICLE */}
            <div className="flex items-center flex-wrap gap-3">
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
              <p className="text-pink-600 text-[24px] font-extrabold mb-3">FOXIZ</p>
              <h3 className="text-[18px] font-bold text-gray-900 mb-2">Weekly Newsletter</h3>
              <p className="text-[13px] text-gray-500 mb-5">
                Subscribe to our newsletter to get our newest articles instantly!
              </p>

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

                <Link href="#" className="block group mb-4">
                  <div className="relative w-full h-[180px] mb-3">
                    <Image src={popularMain.image} alt={popularMain.title} fill className="object-cover rounded"/>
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
                        <Link href={item.href} className="font-bold text-gray-900 hover:text-pink-600 transition-colors">
                          {item.title}
                        </Link>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* ADVERTISEMENT */}
            <div>
              <p className="text-center text-[12px] text-gray-400 mb-3">- Advertisement -</p>
              <div className="w-full h-[220px] bg-gray-100 flex items-center justify-center rounded">
                <p className="text-[14px] font-semibold text-gray-500">Right Place for Your Ads</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* YOU MIGHT ALSO LIKE */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 pb-14">
        <h2 className="flex items-center gap-2 text-[20px] font-bold text-gray-900 pb-3 border-b-2 border-gray-900 mb-6">
          <span className="w-3 h-3 bg-pink-600 inline-block" />
          You Might Also Like
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {relatedPosts.map((post) => (
            <Link key={post.id} href={post.href} className="group">
              <div className="relative w-full h-[180px] mb-3">
                <Image src={post.image} alt={post.title} fill className="object-cover rounded"/>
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