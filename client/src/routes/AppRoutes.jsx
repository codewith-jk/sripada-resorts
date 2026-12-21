import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Experiences from "../pages/Experiences";
import Events from "../pages/Events";
import Packages from "../pages/Packages";
import Stay from "../pages/Stay";
import Gallery from "../pages/Gallery";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import Booking from "../pages/Booking";
import PrivacyPolicy from '../pages/PrivacyPolicy';
import Terms from '../pages/Terms';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/day-outing" element={<Experiences />} />
      <Route path="/events" element={<Events />} />
      <Route path="/packages" element={<Packages />} />
      <Route path="/stay" element={<Stay />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<Terms />} />
    </Routes>
  );
}