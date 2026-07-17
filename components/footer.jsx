import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {
  const categories = [
    "ES Money",
    "U.K News",
    "The Escapist",
    "Insider",
    "Science",
    "Technology",
    "LifeStyle",
    "Marketing",
  ];

  const quickLinks = ["My Bookmark", "Interests", "Contact Us", "Blog Index"];

  const topCategories = [
    "The Escapist",
    "U.K News",
    "Entertainment",
    "ES Money",
  ];

  const socialIcons = [
    { Icon: FaFacebookF, label: "Facebook" },
    { Icon: FaXTwitter, label: "Twitter" },
    { Icon: FaInstagram, label: "Instagram" },
    { Icon: FaPinterestP, label: "Pinterest" },
    { Icon: FaLinkedinIn, label: "LinkedIn" },
  ];

  return (
    <footer className="w-full overflow-x-hidden bg-white text-gray-900">
      {/* CATEGORY BAR */}
      <div className="px-5 sm:px-8 lg:px-16 pt-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            {/* TITLE */}
            <div className="flex items-center gap-3">
              <span className="w-[7px] h-[24px] bg-pink-600" />
              <h2 className="text-[20px] font-bold text-gray-900">
                Categories
              </h2>
            </div>

            {/* CATEGORY LINKS */}
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold">
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href="#"
                  className="text-gray-900 hover:text-pink-600 transition-colors"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          {/* BORDER */}
          <div className="mt-7 border-b-2 border-dotted border-gray-200" />
        </div>
      </div>

      {/* FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* ABOUT */}
        <div>
          <h3 className="text-[17px] font-bold mb-5 text-gray-900">
            About US
          </h3>
          <p className="text-[15px] leading-7 text-gray-800">
            We influence 20 million users and is the number one business and
            technology news network on the planet.
          </p>

          <div className="flex items-center gap-4 mt-6">
            {socialIcons.map(({ Icon, label }) => (
              <Link
                key={label}
                href="#"
                aria-label={label}
                className="text-gray-900 hover:text-pink-600 transition-colors"
              >
                <Icon size={18} />
              </Link>
            ))}
          </div>
        </div>

        {/* QUICK LINK */}
        <div>
          <h3 className="text-[17px] font-bold mb-5 text-gray-900">
            Quick Link
          </h3>
          <ul className="space-y-3 text-[15px] font-semibold">
            {quickLinks.map((link) => (
              <li key={link}>
                <Link
                  href="#"
                  className="text-gray-900 hover:text-pink-600 transition-colors"
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* TOP CATEGORIES */}
        <div>
          <h3 className="text-[17px] font-bold mb-5 text-gray-900">
            Top Categories
          </h3>
          <ul className="space-y-3 text-[15px] font-semibold">
            {topCategories.map((cat) => (
              <li key={cat}>
                <Link
                  href="#"
                  className="text-gray-900 hover:text-pink-600 transition-colors"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* SUBSCRIBE */}
        <div>
          <h3 className="text-[17px] font-bold mb-5 text-gray-900">
            Subscribe US
          </h3>
          <p className="text-[15px] leading-7 mb-5 text-gray-800">
            Subscribe to our newsletter to get our newest articles instantly!
          </p>

          {/* <form className="flex flex-col sm:flex-row">
            <input
              type="email"
              name="email"
              required
              placeholder="Your email address"
              className="h-[48px] flex-1 bg-gray-100 px-4 text-sm outline-none text-gray-900 placeholder-gray-500"
            />
            <button
              type="submit"
              className="h-[48px] px-6 bg-pink-600 text-white text-sm font-bold hover:bg-pink-700 transition-colors"
            >
              Sign Up Now
            </button>
          </form> */}
          <form className="w-full flex flex-col sm:flex-row">
  <input
    type="email"
    name="email"
    required
    placeholder="Your email address"
    className="h-[48px] min-w-0 flex-1 bg-gray-100 px-4 text-sm outline-none text-gray-900 placeholder-gray-500"
  />
  <button
    type="submit"
    className="h-[48px] shrink-0 px-4 sm:px-6 bg-pink-600 text-white text-sm font-bold hover:bg-pink-700 transition-colors whitespace-nowrap flex items-center justify-center"
  >
    Sign Up Now
  </button>
</form>

          <label
            htmlFor="terms"
            className="flex items-start gap-2 mt-4 text-gray-600 text-xs"
          >
            <input id="terms" type="checkbox" />
            <span>I have read and agree to the terms &amp; conditions</span>
          </label>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-gray-200 py-5 px-5 sm:px-8 lg:px-16 text-center text-xs text-gray-500">
        © Foxiz News Network, Ruby Design Company. All Rights Reserved
      </div>
    </footer>
  );
}