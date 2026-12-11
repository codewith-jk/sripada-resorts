import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import AppRoutes from "./routes/AppRoutes";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const { pathname } = useLocation();
  const isLoginPage = pathname === "/login";
  const isBookingPage = pathname === "/booking";

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">
        <AppRoutes />
      </div>
      {!isLoginPage && <Footer />}

      {/* Fixed Right-Edge Vertical Book Now Tab */}
      {!isLoginPage && !isBookingPage && (
        <Link
          to="/booking"
          aria-label="Book Now"
          className="fixed right-0 top-1/2 -translate-y-1/2 z-[999] flex items-center justify-center rounded-l-lg bg-[#173e32] hover:bg-[#123127] text-[#f8f6ef] border border-r-0 border-[#b98b70]/50 px-3 py-5 shadow-xl transition-all duration-300 hover:pr-4"
        >
          <span
            style={{ writingMode: "vertical-rl" }}
            className="rotate-180 text-[11px] font-semibold uppercase tracking-[0.24em] whitespace-nowrap"
          >
            Book Now
          </span>
        </Link>
      )}

      {/* Floating Bottom-Right WhatsApp Chat Button */}
      {!isLoginPage && (
        <a
          href="https://wa.me/917799910091"
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat with SRIPADA Resorts on WhatsApp"
          className="fixed bottom-6 right-6 z-[999] flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-300 hover:scale-105 hover:bg-[#20bd5a]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            fill="currentColor"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.4L3.1 28.8l6.58-1.726a12.74 12.74 0 0 0 6.324 1.676h.006c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.636-3.75-9.052A12.716 12.716 0 0 0 16.004 3.2zm0 23.38h-.004a10.58 10.58 0 0 1-5.394-1.478l-.388-.23-3.904 1.024 1.042-3.806-.252-.402a10.556 10.556 0 0 1-1.622-5.638c0-5.844 4.756-10.6 10.606-10.6 2.832 0 5.494 1.104 7.496 3.108a10.532 10.532 0 0 1 3.102 7.496c0 5.846-4.758 10.596-10.682 10.596zm5.816-7.94c-.318-.16-1.884-.93-2.176-1.036-.292-.106-.504-.16-.716.16-.212.318-.822 1.036-1.008 1.248-.186.212-.372.238-.69.08-.318-.16-1.344-.496-2.56-1.58-.946-.844-1.586-1.886-1.772-2.204-.186-.318-.02-.49.14-.648.144-.142.318-.372.478-.558.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.62-.52-.536-.716-.546l-.61-.01c-.212 0-.558.08-.85.398-.292.318-1.114 1.088-1.114 2.654 0 1.566 1.14 3.078 1.3 3.29.16.212 2.244 3.426 5.436 4.804.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.884-.77 2.15-1.514.266-.744.266-1.38.186-1.514-.08-.132-.292-.212-.61-.372z" />
          </svg>
        </a>
      )}
    </div>
  );
}

export default App;