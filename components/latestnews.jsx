"use client";

import Link from "next/link";
import Image from "next/image";
import { Bookmark } from "lucide-react";


const latestPosts = [
  {
    id: 1,
    image: "/images/news1.webp",
    authorImage: "/images/author.webp",
    heading: "What’s Wrong With Asgard's 2022 Audit? A Lot, Thor Say",
    category: "Technology",
    author: "Ryan Sitters",
    date: "20 Aug, 2026",
    slug: "asgard-audit"
  },
  {
    id: 2,
    image: "/images/news2.webp",
    authorImage: "/images/author.webp",
    heading: "Two Anti-Lockdown Leaders Arrested as Protests Held Across Vallinor",
    category: "World News",
    author: "Ryan Sitters",
    date: "28 Aug, 2026",
    slug: "anti-lockdown-leaders"
  },
  {
    id: 3,
    image: "/images/news1.webp",
    authorImage: "/images/author.webp",
    heading: "National Day Rally Sacrifice, Effort Needed to Preserve Harmony",
    category: "Politics",
    author: "Ryan Sitters",
    date: "28 Aug, 2026",
    slug: "national-day-rally"
  },
  {
    id: 4,
    image: "/images/news2.webp",
    authorImage: "/images/author.webp",
    heading: "Corsair HS80 RGB Wireless Gaming Headset Review",
    category: "Technology",
    author: "Ryan Sitters",
    date: "08 Aug, 2026",
    slug: "corsair-review"
  }
];


export default function LatestNews() {

  return (
    <section className="w-full bg-white">

      <div className="
        max-w-7xl
        mx-auto
        px-5
        py-8
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-5
      ">

        {latestPosts.map((post) => (

          <Link
            key={post.id}
            href={`/${post.category}/${post.slug}`}
            className="
              group
              overflow-hidden
              bg-white
            "
          >

            {/* IMAGE */}

            <Image
              src={post.image}
              alt={post.heading}
              width={700}
              height={400}
              className="
                w-full
                h-[185px]
                object-cover
              "
            />


            {/* TITLE */}

            <h3 className="
              mt-3
              px-1
              text-[18px]
              leading-[1.3]
              font-bold
              text-black
              group-hover:text-pink-600
              transition
            ">
              {post.heading.length > 55
                ? post.heading.slice(0, 55) + "..."
                : post.heading}
            </h3>


            {/* AUTHOR AREA */}

            <div className="
              mt-4
              px-1
              flex
              items-center
              justify-between
            ">

              <div className="
                flex
                items-center
                gap-2
              ">

                <Image
                  src={post.authorImage}
                  alt={post.author}
                  width={30}
                  height={30}
                  className="
                    w-[30px]
                    h-[30px]
                    rounded-full
                    object-cover
                  "
                />


                <div>

                  <p className="
                    text-[13px]
                    font-semibold
                    text-black
                  ">
                    {post.author}
                  </p>

                  <p className="
                    text-[12px]
                    text-gray-500
                  ">
                    {post.date}
                  </p>

                </div>

              </div>


              <Bookmark
                size={18}
                strokeWidth={2}
                className="text-black"
              />

            </div>

          </Link>

        ))}

      </div>

    </section>
  );
}