"use client";

import { useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { LogIn, Search, Bell, Sun, Menu, X } from "lucide-react";

import { FaXTwitter, FaYoutube } from "react-icons/fa6";

// ⚠️ Adjust this path to match where Header.jsx actually lives relative to /public/data/articles.json
import articleData from "../public/data/article.json";

// Nav links — update slugs to match your actual [category] routes
const navItems = [
  { name: "Home", href: "/" },
  { name: "Business", href: "/business" },
  { name: "Technology", href: "/technology" },
  { name: "Posts", href: "/posts" },
  { name: "Pages", href: "/pages" },
  { name: "Mobile AMP", href: "/mobile-amp" },
  { name: "Join Us", href: "/join-us" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Flatten articles.json (grouped by category) into one searchable list
  const allSearchItems = Object.entries(articleData).flatMap(
    ([category, posts]) =>
      posts.map((post) => ({
        title: post.title,
        slug: post.slug,
        category,
        image: post.image,
        date: post.date,
      }))
  );

  function handleSearchInput(e) {
    const value = e.target.value;
    setQuery(value);

    if (value.trim().length < 2) {
      setResults([]);
      return;
    }

    const filtered = allSearchItems.filter((item) =>
      item.title.toLowerCase().includes(value.toLowerCase())
    );

    setResults(filtered.slice(0, 6));
  }

  function toggleSearch() {
    setSearchOpen((prev) => !prev);
    setQuery("");
    setResults([]);
  }

  function closeSearch() {
    setSearchOpen(false);
    setQuery("");
    setResults([]);
  }

  return (
    <header className="w-full bg-white">
      {/* TOP HEADER */}
      <div className="border-b border-gray-200">
        <div className="relative w-full h-[90px] md:h-[140px] px-5 md:px-10 flex items-center justify-between">
          {/* LEFT ICONS - DESKTOP ONLY */}
          <div className="hidden md:flex relative z-10 items-center gap-5">
            <LogIn size={26} strokeWidth={2.3} className="text-black cursor-pointer" />
            <FaXTwitter size={24} className="text-black cursor-pointer" />
            <FaYoutube size={26} className="text-black cursor-pointer" />
          </div>

          {/* MOBILE MENU ICON */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative z-50 flex items-center justify-center text-black"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          {/* CENTER LOGO */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
            <Image
              src="/images/logo.webp"
              width={290}
              height={100}
              alt="News Logo"
              priority
              className="object-contain w-[180px] md:w-[290px]"
            />
          </div>

          {/* RIGHT ICONS */}
          <div className="relative z-10 flex items-center gap-4 md:gap-6">
            {/* DESKTOP ONLY */}
            <div className="hidden md:flex items-center gap-6">
              <Bell size={27} strokeWidth={2.3} className="text-black cursor-pointer" />

              <button onClick={toggleSearch} aria-label="Toggle search">
                {searchOpen ? (
                  <X size={29} strokeWidth={2.3} className="text-black cursor-pointer" />
                ) : (
                  <Search size={29} strokeWidth={2.3} className="text-black cursor-pointer" />
                )}
              </button>

              <div className="h-8 w-px bg-gray-300" />

              <div className="w-[52px] h-[28px] rounded-full bg-gray-100 flex items-center justify-center cursor-pointer">
                <Sun size={17} />
              </div>
            </div>

            {/* MOBILE SEARCH */}
            <button onClick={toggleSearch} aria-label="Toggle search" className="md:hidden">
              {searchOpen ? (
                <X size={26} className="text-black cursor-pointer" />
              ) : (
                <Search size={26} className="text-black cursor-pointer" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* SEARCH PANEL — toggled by the search icon, same style as header */}
      {searchOpen && (
        <div className="border-b border-gray-200 bg-white">
          <div className="px-5 md:px-10 py-4 max-w-2xl mx-auto">
            <input
              type="text"
              autoFocus
              placeholder="Search news..."
              value={query}
              onChange={handleSearchInput}
              className="w-full border border-gray-300 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-red-600"
            />

            {results.length > 0 && (
              <div className="mt-3 bg-white border border-gray-200 rounded-lg shadow-lg max-h-[320px] overflow-y-auto">
                {results.map((item, index) => (
                  <Link
                    key={`${item.category}-${item.slug}-${index}`}
                    href={`/${item.category}/${item.slug}`}
                    title={`View article: ${item.title}`}
                    className="block px-4 py-3 text-sm hover:bg-gray-100 border-b border-gray-100 last:border-b-0"
                    onClick={closeSearch}
                  >
                    <div className="font-semibold text-gray-800 line-clamp-2">
                      {item.title}
                    </div>
                    <div className="text-xs text-gray-500 mt-1 capitalize">
                      {item.category.replace("-", " ")} · {item.date}
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {query.trim().length >= 2 && results.length === 0 && (
              <p className="mt-3 text-sm text-gray-500">
                No results found for "{query}"
              </p>
            )}
          </div>
        </div>
      )}

      {/* DESKTOP NAVIGATION */}
      <nav className="hidden md:block border-b border-gray-200">
        <div className="w-full px-10 h-[58px] flex items-center justify-center gap-10">
          {navItems.map((item) => (
            <MenuItem key={item.name} name={item.name} href={item.href} />
          ))}
        </div>
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden border-b border-gray-200 bg-white">
          <div className="flex flex-col px-6 py-5 gap-5">
            {navItems.map((item) => (
              <MenuItem
                key={item.name}
                name={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
              />
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function MenuItem({ name, href, onClick }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-1 font-semibold text-[16px] text-black hover:text-red-600"
    >
      {name}
    </Link>
  );
}