import Link from "next/link";
import { FaFacebookF, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-900 mt-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 */}
          <div>
            {/* TravelHub Logo - ডার্ক মোডে গ্রাডিয়েন্ট রঙ যেন ফুটে ওঠে সেজন্য একটু অ্যাডজাস্ট করা হয়েছে */}
            <h2 className="text-2xl font-black mb-4 bg-gradient-to-r from-[#6ac045] to-[#4b932f] dark:from-[#7ae053] dark:to-[#6ac045] bg-clip-text text-transparent">
              TravelHub
            </h2>

            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Book bus, train, launch & flight tickets easily from anywhere.
              Fast, secure and reliable ticket booking platform for your travel
              needs.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-800 dark:text-gray-100">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm font-medium text-gray-600 dark:text-gray-400">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#6ac045] dark:hover:text-[#7ae053] transition-colors"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/tickets"
                  className="hover:text-[#6ac045] dark:hover:text-[#7ae053] transition-colors"
                >
                  All Tickets
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#6ac045] dark:hover:text-[#7ae053] transition-colors"
                >
                  Contact Us
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  className="hover:text-[#6ac045] dark:hover:text-[#7ae053] transition-colors"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-800 dark:text-gray-100">
              Contact Info
            </h3>

            <ul className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-[#6ac045] dark:text-[#7ae053]" />
                <span className="hover:text-[#6ac045] dark:hover:text-[#7ae053] cursor-pointer transition-colors">
                  mdfaruk102210@gmail.com
                </span>
              </li>

              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-[#6ac045] dark:text-[#7ae053]" />
                <span>+880 1234-567890</span>
              </li>

              <li className="flex items-center gap-3">
                <FaFacebookF className="text-[#6ac045] dark:text-[#7ae053]" />
                <a
                  href="https://www.facebook.com/mdakahhasanpartho"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#6ac045] dark:hover:text-[#7ae053] transition-colors"
                >
                  Facebook Page
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-800 dark:text-gray-100">
              Payment Methods
            </h3>

            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 font-bold text-sm tracking-wide text-gray-700 dark:text-gray-300 shadow-sm">
                Stripe
              </div>
            </div>

            <p className="mt-4 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Secure online payments powered by trusted payment gateways.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 dark:border-gray-900 mt-10 pt-6 text-center text-xs text-gray-500 dark:text-gray-500 font-medium">
          © 2026 TravelHub. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
