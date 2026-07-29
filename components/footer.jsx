import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPinterestP, FaXTwitter } from "react-icons/fa6";

// ⚠️ Adjust this path to match where Footer.jsx actually lives relative to /public/data/articles.json
import articleData from "../public/data/article.json";

export default function Footer() {
  // ✅ Categories pulled from articles.json keys, same pattern as the reference project
  const categories = Object.keys(articleData).map((key) => ({
    label: key.replace(/-/g, " "),
    href: `/${key}`,
  }));

  const quickLinks = [
    { label: "About", href: "/about" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms-and-condition" },
    { label: "Contact US", href: "/contact" },
  ];

  const topCategories = [
    { label: "The Escapist", href: "/the-escapist" },
    { label: "Business", href: "/business" },
    { label: "Entertainment", href: "/entertainment" },
    { label: "ES Money", href: "/es-money" },
  ];

  const socialIcons = [
    { Icon: FaFacebookF, label: "Facebook", href: "https://facebook.com" },
    { Icon: FaXTwitter, label: "Twitter", href: "https://x.com" },
    { Icon: FaInstagram, label: "Instagram", href: "https://instagram.com" },
    { Icon: FaPinterestP, label: "Pinterest", href: "https://pinterest.com" },
    { Icon: FaLinkedinIn, label: "LinkedIn", href: "https://linkedin.com" },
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
              <h2 className="text-[20px] font-bold text-gray-900">Categories</h2>
            </div>

            {/* CATEGORY LINKS */}
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold">
              {categories.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  title={`View ${cat.label} news`}
                  className="text-gray-900 hover:text-pink-600 transition-colors capitalize"
                >
                  {cat.label}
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
          <h3 className="text-[20px] font-bold mb-5 text-gray-900">About US</h3>
          <p className="text-[15px] leading-7 text-gray-800">We influence 20 million users and is the number one business and technology news network on the planet.</p>

          <div className="flex items-center gap-4 mt-6">
            {socialIcons.map(({ Icon, label, href }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                title={`Follow us on ${label}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-900 hover:text-pink-600 transition-colors"
              >
                <Icon size={18} />
              </Link>
            ))}
          </div>
        </div>

        {/* QUICK LINK */}
        <div>
          <h3 className="text-[20px] font-bold mb-5 text-gray-900">Quick Link</h3>
          <ul className="space-y-3 text-[15px] font-semibold">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} title={link.label} className="text-gray-900 hover:text-pink-600 transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* TOP CATEGORIES */}
        <div>
          <h3 className="text-[20px] font-bold mb-5 text-gray-900">Top Categories</h3>
          <ul className="space-y-3 text-[15px] font-semibold">
            {topCategories.map((cat) => (
              <li key={cat.href}>
                <Link href={cat.href} title={`${cat.label} News`} className="text-gray-900 hover:text-pink-600 transition-colors">
                  {cat.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* SUBSCRIBE */}
        <div>
          <h3 className="text-[20px] font-bold mb-5 text-gray-900">Subscribe US</h3>
          <p className="text-[15px] leading-7 mb-5 text-gray-800">Subscribe to our newsletter to get our newest articles instantly!</p>

          <form className="w-full flex flex-col gap-3">
            <input type="email" name="email" required placeholder="Your email address" className="h-[48px] w-full bg-gray-100 px-4 text-sm outline-none text-gray-900 placeholder-gray-500 rounded"/>
            <button type="submit" className="h-[48px] w-full px-4 bg-pink-600 text-white text-sm font-bold hover:bg-pink-700 transition-colors whitespace-nowrap flex items-center justify-center rounded">
              Sign Up Now
            </button>
          </form>

          <label htmlFor="terms" className="flex items-start gap-2 mt-4 text-gray-600 text-xs">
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