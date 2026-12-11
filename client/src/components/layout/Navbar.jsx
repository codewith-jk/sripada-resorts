import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import AnnouncementBar from "./AnnouncementBar";
import sripadaLogo from "../../assets/sripada without bg.png";

const navLinks = [
  { name: "About Us", path: "/about" },
  { name: "Day Outing", path: "/day-outing" },
  { name: "Events", path: "/events" },
  { name: "Packages", path: "/packages" },
  { name: "Stay", path: "/stay" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact Us", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 28);
        rafId = null;
      });
    };

    setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

const HERO_PAGES = [
    "/",
    "/about",
    "/day-outing",
    "/events",
    "/packages",
    "/stay",
    "/gallery",
    "/contact",
  ];
    const hasDarkHero = HERO_PAGES.includes(pathname.toLowerCase());
    const isGlass = !hasDarkHero || scrolled || menuOpen;

    return (
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ease-out ${
          isGlass
            ? "bg-[#f8f6ef]/88 backdrop-blur-md shadow-sm"
            : "bg-gradient-to-b from-black/45 via-black/15 to-transparent"
        }`}
      >
        <AnnouncementBar />

        <nav
          className={`relative border-b transition-colors duration-500 ease-out ${
            isGlass ? "border-[#173e32]/10" : "border-transparent"
          }`}
        >
          <div className="flex min-h-[72px] items-center justify-between gap-6 px-[4.5%] max-[1200px]:px-[3%] max-[900px]:min-h-[70px] max-[900px]:px-[5%] max-[480px]:min-h-[64px] max-[480px]:px-[4%]">
            {/* Logo */}
            {/* Logo */}
            <Link to="/" className="shrink-0">
              <img
                src={sripadaLogo}
                alt="Sripada Resorts"
                className={`block h-auto w-[105px] object-contain transition-all duration-500 ease-out max-[1200px]:w-[95px] max-[480px]:w-[88px] ${
                  isGlass ? "" : "brightness-0 invert"
                }`}
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="flex flex-1 items-center justify-center gap-6 max-[1200px]:gap-[18px] max-[1050px]:gap-3 max-[900px]:hidden">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.path === "/"}
                className={({ isActive }) =>
                    `group relative flex h-[72px] items-center whitespace-nowrap text-[13.5px] font-medium transition-colors duration-300 ${
                      isGlass
                        ? isActive
                          ? "font-medium text-[#173e32]"
                          : "text-[#4c504b] hover:text-[#173e32]"
                        : isActive
                          ? "font-medium text-white"
                          : "text-white/85 hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      <span
                        className={`absolute bottom-[19px] left-0 h-[1.5px] bg-[#b98b70] transition-all duration-300 ease-out ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Right Actions: Anchored to Far Right */}
            <div className="ml-auto flex shrink-0 items-center justify-end gap-3.5 max-[900px]:gap-2">
              <a
                href="https://wa.me/917799910091"
                target="_blank"
                rel="noreferrer"
                className={`flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border px-4 text-[12.5px] font-medium transition-all duration-500 ease-out max-[1150px]:hidden ${
                  isGlass
                    ? "border-[#173e32]/25 text-[#173e32] hover:border-[#173e32]"
                    : "border-white/50 bg-white/10 text-white backdrop-blur-xs hover:bg-white/20"
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>+91 77999 10091</span>
              </a>

            <Link
              to="/login"
              className={`flex h-10 shrink-0 items-center justify-center rounded-full px-5 text-[13px] font-semibold transition-all duration-500 ease-out max-[900px]:hidden ${
                isGlass
                  ? "bg-[#173e32] text-[#f8f6ef] hover:bg-[#123127]"
                  : "bg-white text-[#173e32] hover:bg-[#f8f6ef]"
              }`}
            >
              Log in
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              className={`hidden h-9 w-9 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border transition-colors duration-500 ease-out max-[900px]:flex ${
                isGlass ? "border-[#173e32]/30" : "border-white/50"
              }`}
            >
              <span
                className={`h-[1.5px] w-[17px] transition-colors duration-500 ${
                  isGlass ? "bg-[#173e32]" : "bg-white"
                }`}
              />
              <span
                className={`h-[1.5px] w-[17px] transition-colors duration-500 ${
                  isGlass ? "bg-[#173e32]" : "bg-white"
                }`}
              />
              <span
                className={`h-[1.5px] w-[17px] transition-colors duration-500 ${
                  isGlass ? "bg-[#173e32]" : "bg-white"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`absolute left-0 top-full flex w-full flex-col overflow-hidden bg-[#f8f6ef]/95 backdrop-blur-md px-[5%] shadow-lg transition-all duration-300 min-[901px]:hidden ${
            menuOpen
              ? "max-h-[560px] border-t border-[#173e32]/10 py-4"
              : "max-h-0 py-0"
          }`}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
              className="border-b border-[#173e32]/10 py-3 text-[13px] text-[#4c504b] hover:text-[#173e32]"
            >
              {link.name}
            </NavLink>
          ))}

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex justify-center rounded-sm border border-[#173e32]/30 py-3 text-[12px] font-medium text-[#173e32]"
            >
              Log in
            </Link>
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="flex justify-center rounded-sm bg-[#173e32] py-3 text-[12px] font-medium text-white"
            >
              Book Now
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;