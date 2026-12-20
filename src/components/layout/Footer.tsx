import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-10 bg-slate-900 text-white sm:mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 py-10 sm:gap-12 sm:py-14 md:grid-cols-3">
          {/* Logo */}
          <div>
            <h2 className="text-2xl font-black text-orange-500 sm:text-3xl">
              🛒 Tigule Nawo
            </h2>

            <p className="mt-3 leading-7 text-gray-400">
              Malawi's student marketplace.
              <br />
              Buy. Sell. Save.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 text-lg font-bold sm:mb-4 sm:text-xl">
              Quick Links
            </h3>

            <ul className="space-y-1 text-gray-400">
              <li>
                <Link
                  to="/marketplace"
                  className="inline-block py-1 hover:text-orange-500"
                >
                  Marketplace
                </Link>
              </li>

              <li>
                <Link
                  to="/sell"
                  className="inline-block py-1 hover:text-orange-500"
                >
                  Sell Item
                </Link>
              </li>

              <li>
                <Link
                  to="/login"
                  className="inline-block py-1 hover:text-orange-500"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/register"
                  className="inline-block py-1 hover:text-orange-500"
                >
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 text-lg font-bold sm:mb-4 sm:text-xl">
              Contact
            </h3>

            <div className="space-y-3 text-gray-400">
              {/* Email */}
              <a
                href="mailto:support@tigulenawo.com"
                className="flex items-center gap-3 hover:text-orange-500"
              >
                <Mail size={18} className="shrink-0" />
                <span className="break-all">support@tigulenawo.com</span>
              </a>

              {/* Phone */}
              <a
                href="tel:+265984554270"
                className="flex items-center gap-3 hover:text-orange-500"
              >
                <Phone size={18} className="shrink-0" />
                <span>+265 984 554 270</span>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3">
                <MapPin size={18} className="shrink-0" />
                <span>Lilongwe, Malawi</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-700 py-5 text-center text-xs text-gray-500 sm:py-6 sm:text-sm">
          © 2026 Tigule Nawo. Built with ❤️ for students in Malawi
        </div>
      </div>
    </footer>
  );
}
