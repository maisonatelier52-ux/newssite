"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark } from "lucide-react";


const techPosts = [
  {
    id:1,
    image:"/images/news1.webp",
    title:"Master MG300 Wireless Gaming Headset Review",
    date:"Aug 21, 21"
  },
  {
    id:2,
    image:"/images/news2.webp",
    title:"Here Are the 4 Cheapest Electric Vehicles You Can Buy",
    date:"Aug 21, 21"
  },
  {
    id:3,
    image:"/images/news1.webp",
    title:"Sony WF-1000XM4 Headphones Are Our Absolute Favorite",
    date:"Aug 20, 21"
  },
  {
    id:4,
    image:"/images/news2.webp",
    title:"How to Make Yourself Safe on Social Media",
    date:"Aug 19, 21"
  },
];


const latestPosts = [
  {
    id:1,
    image:"/images/news1.webp",
    category:"Technology",
    title:"How to Take the Perfect Instagram Selfie: Dos & Don’ts",
    description:"Modern technology has become a total phenomenon for civilization, defining force of a new social order in which efficiency is no longer an optional but a necessity.",
    author:"Ryan Sitters",
    date:"Oct 1, 21"
  },
  {
    id:2,
    image:"/images/news2.webp",
    category:"The Escapist",
    title:"9 Amazing Destinations for Solo Female Travelers",
    author:"Ryan Sitters",
    date:"Sep 18, 21"
  },
  {
    id:3,
    image:"/images/news1.webp",
    category:"Insider",
    title:"How Fashion Insiders Are Dressing for New York Fashion Week",
    author:"Ryan Sitters",
    date:"Sep 10, 21"
  },
  {
    id:4,
    image:"/images/news2.webp",
    category:"Insider",
    title:"18 Top Fall Fashion Trends from New York",
    author:"Ryan Sitters",
    date:"Sep 9, 21"
  },
  {
    id:5,
    image:"/images/news1.webp",
    category:"Technology",
    title:"Apple iMac M1 Review: The All-In-One for Almost Everyone",
    author:"Ryan Sitters",
    date:"Sep 8, 21"
  }
];


const editorPosts = [
  {
    id:1,
    category:"U.K News",
    title:"The States Braces for Protests Over New COVID Rules",
    date:"Aug 20, 21"
  },
  {
    id:2,
    category:"Travel",
    title:"The Best Islands for Beaches, From Aruba to the Baltics",
    date:"Aug 18, 21"
  },
  {
    id:3,
    category:"Technology",
    title:"Citizen Watches Review: Is Citizen a Good Watch Brand?",
    date:"Aug 15, 21"
  },
  {
    id:4,
    category:"Insider",
    title:"Business Casual: The Definitive Guide for Women",
    date:"Aug 12, 21"
  }
];


export default function FeaturedNews(){

return (

<section className="
w-full
bg-white
px-5
lg:px-12
py-8
">


<div className="
max-w-[1400px]
mx-auto
grid
grid-cols-1
lg:grid-cols-12
gap-5
">


{/* LEFT COLUMN */}

<div className="lg:col-span-3">


<h2 className="
text-[15px]
font-bold
border-l-4
border-green-500
pl-2
mb-4
">

Technology

</h2>



<Image

src="/images/news1.webp"

alt="technology"

width={400}

height={200}

className="
w-full
h-[150px]
object-cover
"

/>



<h3 className="
text-[15px]
font-bold
leading-5
mt-2
">

Master MG300 Wireless Gaming Headset Review

</h3>


<p className="
text-[11px]
text-gray-500
mt-2
">

Aug 21, 21

</p>





{/* ADVERTISEMENT */}

<div className="
mt-5
w-full
">

<Image
src="/images/ad.webp"
alt="Advertisement"
width={300}
height={600}
className="
w-full
h-[420px]
object-cover
"
/>

</div>





{/* SMALL LIST */}

<div className="
mt-5
space-y-4
">

{techPosts.slice(1).map((post)=>(

<div
key={post.id}
className="
flex
gap-3
"
>


<Image

src={post.image}

alt={post.title}

width={80}

height={60}

className="
w-[80px]
h-[55px]
object-cover
"

/>


<div>

<h3 className="
text-[12px]
font-bold
leading-4
">

{post.title}

</h3>


<p className="
text-[10px]
text-gray-500
">

{post.date}

</p>


</div>


</div>

))}


</div>


</div>










{/* CENTER COLUMN */}

<div className="lg:col-span-6">


<h2 className="
text-[17px]
font-bold
text-pink-600
mb-4
">

Latest News

</h2>





<Image

src={latestPosts[0].image}

alt={latestPosts[0].title}

width={700}

height={400}

className="
w-full
h-[280px]
object-cover
"

/>



<span className="
inline-block
bg-green-500
text-white
text-[10px]
font-bold
px-2
py-1
mt-3
">

{latestPosts[0].category}

</span>




<h1 className="
text-[38px]
font-bold
leading-9
mt-2
text-black
">

{latestPosts[0].title}

</h1>



<p className="
text-[12px]
text-gray-600
leading-5
mt-3
">

{latestPosts[0].description}

</p>





<div className="
flex
items-center
justify-between
mt-4
pb-4
border-b
">


<p className="
text-[12px]
font-semibold
">

{latestPosts[0].author} · {latestPosts[0].date}

</p>


<Bookmark size={16}/>


</div>







{/* SMALL ARTICLES */}

<div className="
mt-5
space-y-4
">


{latestPosts.slice(1).map((post)=>(

<div
key={post.id}
className="
flex
gap-3
border-b
pb-4
"
>


<Image

src={post.image}

alt={post.title}

width={110}

height={70}

className="
w-[110px]
h-[70px]
object-cover
"

/>



<div>


<span className="
text-[9px]
bg-green-500
text-white
px-1
">

{post.category}

</span>


<h3 className="
text-[13px]
font-bold
leading-4
mt-1
">

{post.title}

</h3>


<p className="
text-[10px]
text-gray-500
mt-1
">

{post.author} · {post.date}

</p>


</div>


</div>


))}


</div>


</div>









{/* RIGHT COLUMN */}

<div className="lg:col-span-3">


<div className="
lg:sticky
lg:top-5
border
border-gray-300
p-3
">


<h2 className="
text-[13px]
font-bold
border-b
pb-3
mb-4
">

EDITOR'S PICK

</h2>



<div className="
space-y-4
">


{editorPosts.map((post)=>(


<div
key={post.id}
className="
border-b
pb-3
"
>


<span className="
text-[9px]
bg-pink-600
text-white
px-1
">

{post.category}

</span>



<h3 className="
text-[12px]
font-bold
leading-4
mt-2
">

{post.title}

</h3>


<p className="
text-[10px]
text-gray-500
mt-2
">

{post.date}

</p>


</div>


))}


</div>


</div>


</div>


</div>


</section>

);

}