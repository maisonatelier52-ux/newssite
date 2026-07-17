"use client";

import { useState } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  LogIn,
  Search,
  Bell,
  Sun,
  Heart,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";


import {
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";



export default function Header() {


  const [mobileOpen, setMobileOpen] = useState(false);



  return (

    <header className="w-full bg-white">


      {/* TOP HEADER */}

      <div className="border-b border-gray-200">


        <div
          className="
          relative
          w-full
          h-[90px]
          md:h-[140px]
          px-5
          md:px-10
          flex
          items-center
          justify-between
          "
        >



          {/* LEFT ICONS - DESKTOP ONLY */}

          <div
            className="
            hidden
            md:flex
            relative
            z-10
            items-center
            gap-5
            "
          >


            <LogIn
              size={26}
              strokeWidth={2.3}
              className="
              text-black
              cursor-pointer
              "
            />



            <FaXTwitter
              size={24}
              className="
              text-black
              cursor-pointer
              "
            />



            <FaYoutube
              size={26}
              className="
              text-black
              cursor-pointer
              "
            />


          </div>





          {/* MOBILE MENU ICON */}

          <button

onClick={()=>setMobileOpen(!mobileOpen)}

className="
md:hidden
relative
z-50
flex
items-center
justify-center
text-black
"

>

            {
              mobileOpen
              ?
              <X size={28}/>
              :
              <Menu size={28}/>
            }


          </button>








          {/* CENTER LOGO */}


          <div
            className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            z-0
            "
          >


            <Image

              src="/images/logo.webp"

              width={290}

              height={100}

              alt="News Logo"

              priority

              className="
              object-contain
              w-[180px]
              md:w-[290px]
              "

            />


          </div>









          {/* RIGHT ICONS */}

          <div
            className="
            relative
            z-10
            flex
            items-center
            gap-4
            md:gap-6
            "
          >




            {/* DESKTOP ONLY */}

            <div
              className="
              hidden
              md:flex
              items-center
              gap-6
              "
            >


              <Bell

                size={27}

                strokeWidth={2.3}

                className="
                text-black
                cursor-pointer
                "

              />



              <Search

                size={29}

                strokeWidth={2.3}

                className="
                text-black
                cursor-pointer
                "

              />




              <div
                className="
                h-8
                w-px
                bg-gray-300
                "
              />





              <div
                className="
                w-[52px]
                h-[28px]
                rounded-full
                bg-gray-100
                flex
                items-center
                justify-center
                cursor-pointer
                "
              >

                <Sun
                  size={17}
                />

              </div>


            </div>





            {/* MOBILE SEARCH */}

            <Search

              size={26}

              className="
              md:hidden
              text-black
              cursor-pointer
              "

            />



          </div>



        </div>


      </div>









      {/* DESKTOP NAVIGATION */}

      <nav
        className="
        hidden
        md:block
        border-b
        border-gray-200
        "
      >


        <div
          className="
          w-full
          px-10
          h-[58px]
          flex
          items-center
          justify-center
          gap-10
          "
        >



          <MenuItem name="Home"/>

          <MenuItem name="U.K News"/>

          <MenuItem name="Technology"/>

          <MenuItem name="Posts"/>

          <MenuItem name="Pages"/>

          <MenuItem name="Mobile AMP"/>

          <MenuItem name="Join Us"/>



        </div>


      </nav>










      {/* MOBILE MENU */}

      {
        mobileOpen &&

        <div
          className="
          md:hidden
          border-b
          border-gray-200
          bg-white
          "
        >


          <div
            className="
            flex
            flex-col
            px-6
            py-5
            gap-5
            "
          >


            <MenuItem name="Home"/>

            <MenuItem name="U.K News"/>

            <MenuItem name="Technology"/>

            <MenuItem name="Posts"/>

            <MenuItem name="Pages"/>

            <MenuItem name="Mobile AMP"/>

            <MenuItem name="Join Us"/>


          </div>


        </div>

      }




    </header>


  );


}







function MenuItem({name}){


return (

<Link

href="#"

className="
flex
items-center
gap-1
font-semibold
text-[16px]
text-black
hover:text-red-600
"

>

{name}

{/* <ChevronDown size={15}/> */}


</Link>

);


}