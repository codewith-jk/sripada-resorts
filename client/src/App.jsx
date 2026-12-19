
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
  const isResetPasswordPage = pathname.startsWith("/reset-password");

  const hideFooter = isLoginPage || isResetPasswordPage;
  const hideBookNow = isLoginPage || isBookingPage || isResetPasswordPage;

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />

      <Navbar />

      <div className="flex-1">
        <AppRoutes />
      </div>

      {!hideFooter && <Footer />}

      {/* Fixed Right-Edge Vertical Book Now Tab */}
      {!hideBookNow && (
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
    </div>
  );
}

export default App;
