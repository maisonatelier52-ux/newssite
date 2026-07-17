"use client";

import Image from "next/image";

const team = [
  {
    id:1,
    image:"/images/author.webp",
    name:"Ryan Sitters",
    role:"Editor in Chief"
  },
  {
    id:2,
    image:"/images/author.webp",
    name:"Emma Wilson",
    role:"Senior Journalist"
  },
  {
    id:3,
    image:"/images/author.webp",
    name:"David Carter",
    role:"Technology Editor"
  }
];

const values = [
  {
    title:"Independent Journalism",
    text:"We deliver accurate, unbiased and reliable reporting focused on facts and meaningful stories."
  },
  {
    title:"Global Coverage",
    text:"Our newsroom covers business, technology, politics, culture and important global events."
  },
  {
    title:"Trusted Sources",
    text:"Every story follows strict editorial standards with transparency and verification."
  }
];

export default function AboutPage(){

return(

<main className="bg-white">

{/* HERO */}

<section className="
relative
h-[420px]
flex
items-center
justify-center
overflow-hidden
bg-black
">

<Image
src="/images/news1.webp"
alt="About"
fill
className="object-cover opacity-40"
/>

<div className="
relative
z-10
text-center
text-white
px-5
max-w-3xl
">

<h1 className="
text-4xl
lg:text-6xl
font-bold
mb-5
">
About Our Newsroom
</h1>

<p className="
text-gray-200
leading-8
text-base
lg:text-lg
">
Delivering trusted journalism, breaking stories and meaningful insights that help readers understand the world.
</p>

</div>

</section>


{/* ABOUT INTRO */}

<section className="
max-w-[1200px]
mx-auto
px-5
py-16
grid
grid-cols-1
lg:grid-cols-2
gap-10
items-center
">

<Image
src="/images/news2.webp"
alt="Newsroom"
width={600}
height={400}
className="
w-full
h-[400px]
object-cover
"
/>

<div>

<span className="
text-pink-600
font-bold
text-sm
">
WHO WE ARE
</span>

<h2 className="
text-3xl
font-bold
mt-3
mb-5
">
A Modern Digital News Platform Built For The Future
</h2>

<p className="
text-gray-600
leading-8
mb-4
">
We are an independent digital newsroom focused on delivering high-quality journalism across business, technology, lifestyle, entertainment and global affairs.
</p>

<p className="
text-gray-600
leading-8
">
Our mission is to provide accurate information, deeper analysis and stories that matter.
</p>

</div>

</section>


{/* STATISTICS */}

<section className="
bg-gray-950
text-white
py-14
">

<div className="
max-w-[1200px]
mx-auto
px-5
grid
grid-cols-2
lg:grid-cols-4
gap-8
text-center
">

<div>
<h3 className="text-4xl font-bold">10M+</h3>
<p className="text-gray-400 mt-2">Monthly Readers</p>
</div>

<div>
<h3 className="text-4xl font-bold">50K+</h3>
<p className="text-gray-400 mt-2">Articles Published</p>
</div>

<div>
<h3 className="text-4xl font-bold">120+</h3>
<p className="text-gray-400 mt-2">Countries Covered</p>
</div>

<div>
<h3 className="text-4xl font-bold">24/7</h3>
<p className="text-gray-400 mt-2">News Updates</p>
</div>

</div>

</section>


{/* VALUES */}

<section className="
max-w-[1200px]
mx-auto
px-5
py-16
">

<h2 className="
text-3xl
font-bold
text-center
mb-10
">
Our Journalism Principles
</h2>

<div className="
grid
grid-cols-1
md:grid-cols-3
gap-6
">

{values.map((item)=>(

<div
key={item.title}
className="
border
p-7
hover:shadow-lg
transition
">

<h3 className="
text-xl
font-bold
mb-3
">
{item.title}
</h3>

<p className="
text-gray-600
leading-7
">
{item.text}
</p>

</div>

))}

</div>

</section>


{/* TEAM */}

<section className="
bg-gray-50
py-16
">

<div className="
max-w-[1200px]
mx-auto
px-5
">

<h2 className="
text-3xl
font-bold
text-center
mb-10
">
Meet Our Editorial Team
</h2>

<div className="
grid
grid-cols-1
sm:grid-cols-3
gap-8
">

{team.map((member)=>(

<div
key={member.id}
className="
bg-white
p-5
text-center
">

<Image
src={member.image}
alt={member.name}
width={120}
height={120}
className="
w-[120px]
h-[120px]
rounded-full
mx-auto
object-cover
"
/>

<h3 className="
font-bold
text-lg
mt-4
">
{member.name}
</h3>

<p className="
text-gray-500
text-sm
">
{member.role}
</p>

</div>

))}

</div>

</div>

</section>


{/* NEWSLETTER */}

<section className="
py-16
px-5
">

<div className="
max-w-[1000px]
mx-auto
border
border-gray-800
p-8
lg:p-12
text-center
">

<h2 className="
text-3xl
font-bold
">
Stay Updated With Latest Stories
</h2>

<p className="
text-gray-600
mt-3
">
Subscribe to receive breaking news, exclusive stories and updates.
</p>

<div className="
mt-6
flex
flex-col
sm:flex-row
justify-center
gap-3
">

<input
type="email"
placeholder="Enter your email address"
className="
h-[55px]
border
border-gray-300
px-5
w-full
sm:w-[400px]
outline-none
"
/>

<button
className="
h-[55px]
bg-pink-600
text-white
px-8
font-bold
">
Subscribe
</button>

</div>

<p className="
text-xs
text-gray-500
mt-4
">
By subscribing, you agree to our terms & conditions.
</p>

</div>

</section>


</main>

);

}