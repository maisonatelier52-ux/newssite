"use client";

import Image from "next/image";
import { Bookmark } from "lucide-react";

export default function HorizontalSection({ title = "Section Title", posts = [], adImage = "/images/ad.webp" }) {
  const dummyPosts = [
    { id: 1, image: "/images/news1.webp", title: "Sample Article 1", date: "Aug 21, 21" },
    { id: 2, image: "/images/news2.webp", title: "Sample Article 2", date: "Aug 20, 21" },
    { id: 3, image: "/images/news1.webp", title: "Sample Article 3", date: "Aug 19, 21" },
    { id: 4, image: "/images/news2.webp", title: "Sample Article 4", date: "Aug 18, 21" },
    { id: 5, image: "/images/news1.webp", title: "Sample Article 5", date: "Aug 17, 21" },
    { id: 6, image: "/images/news2.webp", title: "Sample Article 6", date: "Aug 16, 21" },
  ];

  const renderPosts = posts.length > 0 ? posts : dummyPosts;

  return (
    <section className="w-full bg-white px-5 lg:px-16 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-[17px] font-bold border-l-4 border-purple-600 pl-2">{title}</h2>
        <span className="text-sm font-semibold cursor-pointer">View All</span>
      </div>

      {/* Horizontal Row of 6 Items */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {renderPosts.slice(0, 6).map((post) => (
          <div key={post.id} className="flex flex-col">
            <Image
              src={post.image}
              alt={post.title}
              width={160}
              height={120}
              className="w-full h-[120px] sm:h-[130px] lg:h-[140px] object-cover rounded"
            />
            <h3 className="text-[12px] font-bold mt-1 leading-5">{post.title}</h3>
            <p className="text-[10px] text-gray-500 mt-1">{post.date}</p>
            <Bookmark size={14} className="mt-1" />
          </div>
        ))}
      </div>

      {/* Advertisement Banner - Smaller Width */}
      <div className="mt-6 w-full flex justify-center">
        <div className="w-full sm:w-[600px] lg:w-[700px]">
          <Image
            src={adImage}        // <-- Pass your ad.webp here
            alt="Advertisement"
            width={700}
            height={150}
            className="w-full h-[150px] sm:h-[180px] lg:h-[100px] object-cover rounded"
          />
        </div>
      </div>
    </section>
  );
}