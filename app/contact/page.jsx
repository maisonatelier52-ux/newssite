"use client";

import {
  Mail,
  Phone,
  MapPin,
  Clock
} from "lucide-react";

export default function ContactPage(){

return(

<main className="bg-white">


{/* HERO */}

<section className="
bg-gray-950
text-white
py-20
px-5
text-center
">

<h1 className="
text-4xl
lg:text-5xl
font-bold
">
Contact Us
</h1>

<p className="
text-gray-300
mt-4
max-w-2xl
mx-auto
leading-7
">
Have questions, feedback, or suggestions? Get in touch with our team.
</p>

</section>


{/* CONTACT CARDS */}

<section className="
max-w-[1200px]
mx-auto
px-5
py-14
">

<div className="
grid
grid-cols-1
md:grid-cols-4
gap-6
">


<div className="
border
p-6
text-center
">

<Mail
size={30}
className="mx-auto text-pink-600 mb-4"
/>

<h3 className="
font-bold
text-lg
">
Email
</h3>

<p className="
text-gray-600
text-sm
mt-2
">
contact@example.com
</p>

</div>


<div className="
border
p-6
text-center
">

<Phone
size={30}
className="mx-auto text-pink-600 mb-4"
/>

<h3 className="
font-bold
text-lg
">
Phone
</h3>

<p className="
text-gray-600
text-sm
mt-2
">
+1 (000) 000-0000
</p>

</div>


<div className="
border
p-6
text-center
">

<MapPin
size={30}
className="mx-auto text-pink-600 mb-4"
/>

<h3 className="
font-bold
text-lg
">
Office
</h3>

<p className="
text-gray-600
text-sm
mt-2
">
New York, USA
</p>

</div>


<div className="
border
p-6
text-center
">

<Clock
size={30}
className="mx-auto text-pink-600 mb-4"
/>

<h3 className="
font-bold
text-lg
">
Working Hours
</h3>

<p className="
text-gray-600
text-sm
mt-2
">
Mon - Fri
<br/>
9AM - 6PM
</p>

</div>


</div>

</section>


{/* CONTACT FORM */}


<section className="
max-w-[1200px]
mx-auto
px-5
pb-16
grid
grid-cols-1
lg:grid-cols-2
gap-12
">


<div>

<h2 className="
text-3xl
font-bold
mb-5
">
Get In Touch
</h2>


<p className="
text-gray-600
leading-8
mb-6
">
We are always happy to hear from our readers. Send us your questions, feedback, or partnership inquiries.
</p>


<div className="
space-y-3
text-gray-700
">

<p>
<strong>Editorial:</strong> editorial@example.com
</p>

<p>
<strong>Advertising:</strong> advertising@example.com
</p>

<p>
<strong>Support:</strong> support@example.com
</p>

</div>


</div>



<div className="
border
p-6
">


<div className="
grid
grid-cols-1
md:grid-cols-2
gap-4
">


<input
type="text"
placeholder="Your Name"
className="
h-[50px]
border
px-4
outline-none
"
/>


<input
type="email"
placeholder="Your Email"
className="
h-[50px]
border
px-4
outline-none
"
/>


</div>


<input
type="text"
placeholder="Subject"
className="
mt-4
w-full
h-[50px]
border
px-4
outline-none
"
/>


<textarea
placeholder="Your Message"
className="
mt-4
w-full
h-[150px]
border
p-4
outline-none
resize-none
"
/>


<button
className="
mt-4
bg-pink-600
text-white
px-8
py-3
font-bold
"
>
Send Message
</button>


</div>


</section>




{/* FINAL CTA */}


<section className="
bg-gray-50
py-14
px-5
">


<div className="
max-w-[900px]
mx-auto
text-center
">


<h2 className="
text-3xl
font-bold
">
We'd Love To Hear From You
</h2>


<p className="
text-gray-600
mt-3
leading-7
">
Have questions, feedback, or suggestions? Our team is always happy to connect with our readers.
</p>


<div className="
mt-6
flex
justify-center
gap-4
flex-wrap
">


<button
className="
bg-pink-600
text-white
px-8
py-3
font-bold
"
>
Contact Support
</button>


<button
className="
border
border-gray-300
px-8
py-3
font-bold
"
>
Visit Homepage
</button>


</div>


</div>


</section>


</main>

);

}