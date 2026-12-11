import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";

const exploreLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Day Outing", path: "/day-outing" },
  { name: "Events", path: "/events" },
  { name: "Packages", path: "/packages" },
  { name: "Stay", path: "/stay" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact Us", path: "/contact" },
  { name: "Log in", path: "/login" },
];

const experienceLinks = [
  { name: "Family Outings", path: "/day-outing" },
  { name: "Celebrations", path: "/events" },
  { name: "Accommodation", path: "/stay" },
  { name: "Dining", path: "/day-outing" },
  { name: "Recreational Activities", path: "/day-outing" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#173e32] text-white/80">
      <div className="px-[4.5%] max-[900px]:px-[5%] pt-16 pb-12">
        {/* Top 5-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand Info (3 cols on desktop) */}
          <div className="lg:col-span-3 pr-2">
            <Link to="/" className="inline-block mb-5">
              <img
                src="/logo/sripada-logo.png"
                alt="Sripada Resorts"
                className="h-auto w-[130px] object-contain brightness-0 invert"
              />
            </Link>

            <p className="text-xs leading-relaxed text-white/75 max-w-[260px]">
              SRIPADA brings together leisure, celebrations, dining and
              comfortable stays in a welcoming destination near Nellore. A
              place to spend time together and create memories worth keeping.
            </p>
          </div>

          {/* Column 2: Explore (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#b98b70] font-medium mb-4">
              EXPLORE
            </h3>
            <ul className="space-y-2.5 text-xs">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Experiences (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#b98b70] font-medium mb-4">
              EXPERIENCES
            </h3>
            <ul className="space-y-2.5 text-xs">
              {experienceLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact (3 cols so phone & email stay on one line) */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#b98b70] font-medium mb-4">
              CONTACT
            </h3>
            <ul className="space-y-2.5 text-xs text-white/80">
              <li>
                <a
                  href="tel:+917799910091"
                  className="hover:text-white transition-colors"
                >
                  Phone: +91 77999 10091
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/917799910091"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: +91 77999 10091
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@sripadaresorts.in"
                  className="hover:text-white transition-colors"
                >
                  Email: hello@sripadaresorts.in
                </a>
              </li>
              <li className="leading-relaxed pt-1 text-white/75 max-w-[250px]">
                SRIPADA RESORTS, Kommarapudi, Nellore, Andhra Pradesh, India
              </li>
            </ul>
          </div>

          {/* Column 5: Follow & Visit (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#b98b70] font-medium mb-4">
              FOLLOW &amp; VISIT
            </h3>
            <ul className="space-y-3 text-xs">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-white/80 hover:text-white transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-white/75 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-white/80 hover:text-white transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-white/75 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  <span>Facebook</span>
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Kommarapudi+Nellore+Andhra+Pradesh"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-white/80 hover:text-white transition-colors"
                >
                  <MapPin className="w-4 h-4 text-white/75 shrink-0" />
                  <span>Google Maps</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Divider & Copyright Bar */}
        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/60">
          <p>© 2026 SRIPADA RESORTS. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}