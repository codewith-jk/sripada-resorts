import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import sripadaLogo from "../../assets/sripada without bg.png";

const INSTAGRAM_URL =
  "https://www.instagram.com/sripada_resort?knvt=NzI0c3Q4cGc3Znc2";
const FACEBOOK_URL = "https://www.facebook.com/share/14sbuLE2Jbj/";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Kommarapudi+Nellore+Andhra+Pradesh";

const EXPLORE_LINKS = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Day Outing", path: "/day-outing" },
  { name: "Events", path: "/events" },
  { name: "Packages", path: "/packages" },
  { name: "Stay", path: "/stay" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact Us", path: "/contact" },
];

const EXPERIENCE_LINKS = [
  { name: "Family Outings", path: "/day-outing" },
  { name: "Celebrations", path: "/events" },
  { name: "Accommodation", path: "/stay" },
  { name: "Dining", path: "/contact" },
  { name: "Recreational Activities", path: "/day-outing" },
];

const SOCIAL_CLASS =
  "w-9 h-9 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:border-[#d4a98c] hover:text-white transition-colors";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#133329] text-[#f8f6ef] overflow-hidden">
      {/* Main Footer Grid */}
      <div className="max-w-[1380px] mx-auto px-[4.5%] max-[900px]:px-[5%] pt-16 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            <Link
              to="/"
              onClick={scrollToTop}
              aria-label="Sripada Resorts — Back to top"
              className="inline-block mb-5"
            >
              <img
                src={sripadaLogo}
                alt="Sripada Resorts"
                className="h-auto w-[125px] object-contain brightness-0 invert"
              />
            </Link>

            <p className="text-xs sm:text-[13px] leading-relaxed text-white/75 max-w-sm mb-6">
              SRIPADA brings together leisure, celebrations, dining and
              comfortable stays in a welcoming 2-acre destination near Nellore.
              A place to spend time together and create memories worth keeping.
            </p>

            {/* Quick Social Icon Pills */}
            <div className="flex items-center gap-2.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className={SOCIAL_CLASS}
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className={SOCIAL_CLASS}
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Google Maps"
                className={SOCIAL_CLASS}
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#d4a98c] font-semibold mb-5">
              Explore
            </p>
            <ul className="space-y-3 text-xs sm:text-[13px]">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    onClick={scrollToTop}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Experiences Links */}
          <div className="lg:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#d4a98c] font-semibold mb-5">
              Experiences
            </p>
            <ul className="space-y-3 text-xs sm:text-[13px]">
              {EXPERIENCE_LINKS.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    onClick={scrollToTop}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#d4a98c] font-semibold mb-5">
              Contact &amp; Visit
            </p>
            <ul className="space-y-4 text-xs sm:text-[13px] text-white/80">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#d4a98c] shrink-0 mt-0.5" />
                <div>
                  <a
                    href="tel:+917799910091"
                    className="hover:text-white transition-colors block"
                  >
                    +91 77999 10091
                  </a>
                  <span className="text-[11px] text-white/50">
                    Call &amp; WhatsApp
                  </span>
                </div>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#d4a98c] shrink-0" />
                <a
                  href="mailto:hello@sripadaresort.com"
                  className="text-white/90 hover:text-white transition-colors break-all"
                >
                  hello@sripadaresort.com
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#d4a98c] shrink-0 mt-0.5" />
                <span className="leading-relaxed text-white/75">
                  SRIPADA RESORTS, Near Narasimha Konda,
                  <br />
                  Kommarapudi, Nellore, Andhra Pradesh, India.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-black/15">
        <div className="max-w-[1380px] mx-auto px-[4.5%] max-[900px]:px-[5%] lg:pr-24 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/60">
          <p>
            © {new Date().getFullYear()} SRIPADA RESORTS. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              to="/privacy-policy"
              onClick={scrollToTop}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              onClick={scrollToTop}
              className="hover:text-white transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;