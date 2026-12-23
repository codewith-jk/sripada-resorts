import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CloudRain,
  Flame,
  Gamepad2,
  LayoutGrid,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Sparkles,
  Trees,
  Users,
  Waves,
} from 'lucide-react';
import homeHeroImg from '../assets/home hero.png';
import aboutStoryImg from '../assets/about story.png';
import longShotImg from '../assets/long shot.png';
import poolImg from '../assets/pool.png';
import rainDanceImg from '../assets/rain-dance.png';
import indoorGamesImg from '../assets/indoor-games.png';
import kidsPlayImg from '../assets/kids play.png';
import lawnGamesImg from '../assets/lawn-games.png';
import bornfireImg from '../assets/bornfire.png';
import roomStandardImg from '../assets/room-standard.png';
import roomPremiumImg from '../assets/room-premium.png';
import weddingImg from '../assets/wedding.png';
import haldiImg from '../assets/haldi.png';
import diningImg from '../assets/dining.png';
import boardroomImg from '../assets/boardroom.png';
import birthdayImg from '../assets/birthday.png';
import talpagiriImg from '../assets/talpagiri.webp';
import vedagiriImg from '../assets/vedagiri.jpg';
import jonnavadaImg from '../assets/jonnavada.jpg';
import penchalakonaImg from '../assets/penchalakona.jpg';
import mypaduImg from '../assets/mypadu-beach.jpg';
import mgbMallImg from '../assets/mgb-mall.jpg';
import hospitalImg from '../assets/hospital.jpg';
import highwayImg from '../assets/national-highway.jpg';

const MAPS_URL = 'https://maps.app.goo.gl/RrdH58PezHP8RkR87?g_st=aw';

const BOOKING_TABS = [
  { id: 'stay', label: 'Stay', defaultExperience: 'Standard room' },
  { id: 'day-outing', label: 'Day outing', defaultExperience: 'Family day outing' },
  { id: 'events', label: 'Events', defaultExperience: 'Wedding / Reception' },
  { id: 'corporate', label: 'Corporate', defaultExperience: 'Boardroom meeting' },
];

const EXPERIENCE_OPTIONS = {
  stay: ['Standard room', 'Premium room', 'Luxury room'],
  'day-outing': ['Family day outing', 'School & college outing', 'Group day outing'],
  events: ['Wedding / Reception', 'Haldi / Sangeet', 'Birthday / Anniversary'],
  corporate: ['Boardroom meeting', 'Corporate gathering & MICE', 'Team outing'],
};

const AT_A_GLANCE_NODES = [
  {
    id: 'property',
    title: '≈ 2-acre property',
    subtitle: 'Open, green surroundings',
    style: { top: 'calc(50% - 107px)', right: 'calc(50% + 132px)' },
    alignRight: true,
  },
  {
    id: 'location',
    title: 'Kommarapudi, near Nellore',
    subtitle: 'Andhra Pradesh',
    style: { top: 'calc(50% - 107px)', left: 'calc(50% + 132px)' },
    alignRight: false,
  },
  {
    id: 'rooms',
    title: 'Three room categories',
    subtitle: 'Standard, Premium & Luxury',
    style: { top: '50%', right: 'calc(50% + 169px)' },
    alignRight: true,
  },
  {
    id: 'recreation',
    title: 'Pool, rain dance & games',
    subtitle: 'Kids zone, indoor & outdoor play',
    style: { top: '50%', left: 'calc(50% + 169px)' },
    alignRight: false,
  },
  {
    id: 'events',
    title: 'Open lawn & function hall',
    subtitle: 'For haldi, sangeet, weddings & receptions',
    style: { top: 'calc(50% + 107px)', right: 'calc(50% + 132px)' },
    alignRight: true,
  },
  {
    id: 'dining',
    title: 'Restaurant on site',
    subtitle: 'Event catering on enquiry',
    style: { top: 'calc(50% + 107px)', left: 'calc(50% + 132px)' },
    alignRight: false,
  },
];

const NEARBY_PLACES = [
  {
    id: 'vedagiri',
    name: 'Vedagiri (Narasimha Konda)',
    subtitle: 'Hilltop Temple · Nellore',
    description:
      'Ancient Sri Vedagiri Lakshmi Narasimha Swamy Temple perched atop a scenic hill with stone steps and sweeping views across the Penna plains.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Vedagiri+Narasimha+Swamy+Temple+Nellore',
    image: vedagiriImg,
  },
  {
    id: 'talpagiri',
    name: 'Talpagiri Ranganatha Swamy Temple',
    subtitle: 'Heritage Temple · Penna Riverbank',
    description:
      'One of Nellore’s oldest sacred landmarks along the Penna River, admired for its towering seven-tiered gopuram and classic Dravidian stonework.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Talpagiri+Ranganatha+Swamy+Temple+Nellore',
    image: talpagiriImg,
  },
  {
    id: 'penchalakona',
    name: 'Penchalakona',
    subtitle: 'Forested Valley · Stream & Waterfall',
    description:
      'Nestled at the foot of the Velikonda hills, combining a serene Narasimha Swamy shrine with mountain streams and a seasonal waterfall.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Penchalakona+Nellore',
    image: penchalakonaImg,
  },
  {
    id: 'jonnawada',
    name: 'Jonnawada Kamakshi Tai Temple',
    subtitle: 'Riverside Sanctuary · Penna',
    description:
      'A peaceful temple town on the banks of the Penna River, known for Sri Mallikarjuna Swamy and Kamakshi Tai Temple and its unhurried charm.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Jonnawada+Nellore',
    image: jonnavadaImg,
  },
  {
    id: 'mypadu-beach',
    name: 'Mypadu Beach',
    subtitle: 'Coastal Escape · 35 km',
    description:
      'Golden sands and breezy Bay of Bengal shoreline near Nellore—ideal for a relaxed seaside drive, sunrise walks, and fresh coastal air.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Mypadu+Beach+Nellore',
    image: mypaduImg,
  },
  {
    id: 'mgb-mall',
    name: 'MGB Felicity Mall',
    subtitle: 'Shopping & Dining · 15 km',
    description:
      'Nellore’s premier lifestyle destination offering retail stores, multiplex cinema, family entertainment, and casual dining just a short drive away.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=MGB+Felicity+Mall+Nellore',
    image: mgbMallImg,
  },
  {
    id: 'hospital',
    name: 'Multi-Specialty Hospitals',
    subtitle: 'Medical Care · 12 km',
    description:
      '24/7 emergency and multi-specialty healthcare centers in Nellore within a quick 12 km reach for complete peace of mind during your stay.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Hospitals+near+Kommarapudi+Nellore',
    image: hospitalImg,
  },
  {
    id: 'national-highway',
    name: 'National Highway (NH-16)',
    subtitle: 'Seamless Connectivity · 15 km',
    description:
      'Direct access to the Chennai–Kolkata NH-16 corridor just 15 km from SRIPADA, making highway arrivals and intercity travel effortless.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=NH+16+Nellore',
    image: highwayImg,
  },
];

const EXPERIENCE_PANELS = [
  {
    number: '01',
    eyebrow: '01 · STAY',
    tabLabel: 'Stay',
    title: 'Rooms for a slow, comfortable break.',
    description:
      'Standard, Premium and Luxury rooms, from about 200 to 475 sq. ft., with AC and Non-AC options.',
    pills: ['3 room categories', 'AC & Non-AC', 'Wi-Fi'],
    primaryCta: { label: 'Explore Stay', to: '/stay' },
    secondaryCta: { label: 'Book Now', to: '/contact' },
    image: roomStandardImg,
  },
  {
    number: '02',
    eyebrow: '02 · DAY OUTING',
    tabLabel: 'Day outing',
    title: 'A day to unwind, at your own pace.',
    description: 'Take a break and make time for a day out at SRIPADA.',
    pills: ['Swimming pool', 'Rain dance', 'Games'],
    primaryCta: { label: 'Explore Day Outing', to: '/day-outing' },
    secondaryCta: { label: 'Enquire Now', to: '/contact' },
    image: poolImg,
  },
  {
    number: '03',
    eyebrow: '03 · EVENTS & CELEBRATIONS',
    tabLabel: 'Events & celebrations',
    title: 'Come together for special moments.',
    description: 'Bring your next event or celebration to SRIPADA.',
    pills: ['Open lawn', 'Function hall', 'Catering enquiry'],
    primaryCta: { label: 'Explore Events', to: '/events' },
    secondaryCta: { label: 'Enquire Now', to: '/contact' },
    image: haldiImg,
  },
  {
    number: '04',
    eyebrow: '04 · CORPORATE',
    tabLabel: 'Corporate',
    title: 'Step away from the everyday.',
    description: 'Plan your next corporate gathering at SRIPADA.',
    pills: ['Boardroom', 'Group outings', 'Team gatherings'],
    primaryCta: { label: 'Explore Corporate', to: '/events' },
    secondaryCta: { label: 'Enquire Now', to: '/contact' },
    image: boardroomImg,
  },
];

const ROOM_CATEGORIES = [
  {
    id: 'standard',
    name: 'Standard',
    meta: '≈ 200 sq. ft. · TV · AC or Non-AC',
    badge: 'Standard room · ≈ 200 sq. ft.',
    headline: 'Comfort In Simplicity.',
    description:
      'Designed for a relaxed stay, with the essentials for guests looking to unwind.',
    features: ['TV', 'AC or Non-AC', 'Wi-Fi', 'Housekeeping'],
    image: roomStandardImg,
  },
  {
    id: 'premium',
    name: 'Premium',
    meta: '≈ 450 sq. ft. · Balcony · Kettle',
    badge: 'Premium room · ≈ 450 sq. ft.',
    headline: 'Premium Comfort.',
    description: 'Approximately 450 sq. ft., with a balcony and kettle.',
    features: ['Balcony', 'Kettle', 'Wi-Fi', 'Housekeeping'],
    image: roomPremiumImg,
  },
  {
    id: 'luxury',
    name: 'Luxury',
    meta: '≈ 475 sq. ft. · Balcony · Mini-fridge',
    badge: 'Luxury room · ≈ 475 sq. ft.',
    headline: 'A Little More Luxury.',
    description: 'Approximately 475 sq. ft., with a balcony and mini-fridge.',
    features: ['Balcony', 'Mini-fridge', 'Wi-Fi', 'Housekeeping'],
    image: poolImg,
  },
];

const RECREATION_LEFT = [
  {
    title: 'Swimming pool',
    description: 'Cool off and take a refreshing break in the water.',
    Icon: Waves,
  },
  {
    title: 'Rain dance',
    description: 'Music, water and good company for a lively afternoon.',
    Icon: CloudRain,
  },
  {
    title: 'Indoor games',
    description: 'Chess, carrom, foosball, board games and PlayStation.',
    Icon: Gamepad2,
  },
];

const RECREATION_RIGHT = [
  {
    title: 'Kids zone',
    description: 'A safe, playful space for younger visitors.',
    Icon: Users,
  },
  {
    title: 'Outdoor games',
    description: 'Cricket, badminton, pickleball, cycling and tug of war.',
    Icon: Trees,
  },
  {
    title: 'Bonfire',
    description: 'End the day together around a warm evening fire.',
    Icon: Flame,
  },
];

const WHY_SRIPADA = [
  {
    title: 'Everything in one place',
    description: 'Stay, dine, play and celebrate without leaving the property.',
    Icon: LayoutGrid,
  },
  {
    title: 'Family-friendly',
    description:
      'Activities and spaces for every age, from kids to grandparents.',
    Icon: Users,
  },
  {
    title: 'Occasions of every size',
    description: 'From intimate birthdays to weddings and team gatherings.',
    Icon: Sparkles,
  },
  {
    title: 'Close to Nellore',
    description:
      'Green, open surroundings in Kommarapudi, an easy drive away.',
    Icon: MapPin,
  },
];

const GALLERY_SLIDES = [
  { caption: 'Cottages among the green hills', image: longShotImg },
  { caption: 'Poolside afternoons in Kommarapudi', image: poolImg },
  { caption: 'Haldi & sunlit celebrations', image: haldiImg },
  { caption: 'Evening gatherings & lawn events', image: weddingImg },
  { caption: 'Premium stay rooms surrounded by greenery', image: roomPremiumImg },
  { caption: 'Shared meals & warm hospitality', image: diningImg },
  { caption: 'Outdoor games & open lawn play', image: lawnGamesImg },
  { caption: 'Focused boardroom & team sessions', image: boardroomImg },
];

const HOME_FAQS = [
  {
    question: 'Where is SRIPADA located?',
    answer:
      'SRIPADA is in Kommarapudi, near Nellore, Andhra Pradesh. Use Get Directions in the contact section for the route.',
  },
  {
    question: 'What experiences are available?',
    answer:
      'SRIPADA brings together stays (Standard, Premium and Luxury rooms), day outings, celebrations and events, dining, and indoor/outdoor recreation.',
  },
  {
    question: 'Do you offer day outing packages?',
    answer:
      'Yes, day outing options are available for families, friends, schools, colleges and groups — our team confirms details directly with your enquiry.',
  },
  {
    question: 'Can I enquire about accommodation?',
    answer:
      'Yes, you can check availability and enquire about Standard, Premium or Luxury rooms through the booking bar or contact form.',
  },
  {
    question: 'Can SRIPADA host private celebrations?',
    answer:
      'Yes, open lawns and event spaces are suited for weddings, haldi, sangeet, receptions, birthdays, anniversaries and family get-togethers.',
  },
  {
    question: 'Is advance booking required?',
    answer:
      'Advance enquiry and booking are recommended so our team can prepare rooms, dining and activity arrangements for your dates.',
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [activeBookingTab, setActiveBookingTab] = useState('stay');
  const [selectedExperience, setSelectedExperience] = useState('Standard room');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guestCount, setGuestCount] = useState(2);
  const [availabilityMessage, setAvailabilityMessage] = useState('');

  const totalNearby = NEARBY_PLACES.length;
  const [nearbyTrackIndex, setNearbyTrackIndex] = useState(1);
  const [isTrackAnimating, setIsTrackAnimating] = useState(true);
  const [isNearbyHovered, setIsNearbyHovered] = useState(false);
  const [activeOrbitId, setActiveOrbitId] = useState('property');

  const activeNearbyIndex =
    (nearbyTrackIndex - 1 + totalNearby) % totalNearby;

  const slideNearbyTo = (nextTrackIdx) => {
    setIsTrackAnimating(true);
    setNearbyTrackIndex(nextTrackIdx);
  };

  useEffect(() => {
    if (isNearbyHovered) return;
    const timer = window.setInterval(() => {
      setIsTrackAnimating(true);
      setNearbyTrackIndex((prev) => prev + 1);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isNearbyHovered]);

  const [activePanelIndex, setActivePanelIndex] = useState(0);
  const [selectedRoomId, setSelectedRoomId] = useState('standard');
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [isGalleryHovered, setIsGalleryHovered] = useState(false);

  useEffect(() => {
    if (isGalleryHovered) return;
    const timer = window.setInterval(() => {
      setGalleryIndex((prev) =>
        prev === GALLERY_SLIDES.length - 1 ? 0 : prev + 1
      );
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isGalleryHovered]);

  const [enquiryForm, setEnquiryForm] = useState({
    fullName: '',
    phone: '',
    enquiryType: 'Day Outing',
    preferredDate: '',
    guests: '',
    message: '',
  });
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const handleTabSelect = (tab) => {
    setActiveBookingTab(tab.id);
    setSelectedExperience(tab.defaultExperience);
    setAvailabilityMessage('');
  };

  const handleCheckAvailability = (e) => {
    e.preventDefault();
    if (activeBookingTab === 'stay') {
      const mappedRoom = selectedExperience.toLowerCase().includes('luxury')
        ? 'luxury'
        : selectedExperience.toLowerCase().includes('standard')
          ? 'standard'
          : 'premium';

      navigate('/booking', {
        state: {
          roomId: mappedRoom,
          checkIn: checkInDate,
          checkOut: checkOutDate,
          adults: String(guestCount || 2),
          children: '0',
        },
      });
      return;
    }

    setAvailabilityMessage(
      `Enquiry prepared for ${selectedExperience} (${guestCount} ${
        Number(guestCount) === 1 ? 'guest' : 'guests'
      }${checkInDate ? ` on ${checkInDate}` : ''}). Our team confirms availability directly.`
    );
  };

  const activeRoom =
    ROOM_CATEGORIES.find((r) => r.id === selectedRoomId) || ROOM_CATEGORIES[0];

  const handlePrevGallery = () => {
    setGalleryIndex((prev) =>
      prev === 0 ? GALLERY_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNextGallery = () => {
    setGalleryIndex((prev) =>
      prev === GALLERY_SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  const currentSlide = GALLERY_SLIDES[galleryIndex];
  const nextSlide = GALLERY_SLIDES[(galleryIndex + 1) % GALLERY_SLIDES.length];
  const progressPercent = ((galleryIndex + 1) / GALLERY_SLIDES.length) * 100;

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    setEnquirySubmitted(true);
  };

  const buildWhatsAppEnquiryLink = () => {
    const lines = [
      'Hi SRIPADA Resorts, I would like to enquire:',
      enquiryForm.fullName ? `Name: ${enquiryForm.fullName}` : null,
      enquiryForm.phone ? `Phone: ${enquiryForm.phone}` : null,
      enquiryForm.enquiryType ? `Type: ${enquiryForm.enquiryType}` : null,
      enquiryForm.guests ? `Guests: ${enquiryForm.guests}` : null,
      enquiryForm.preferredDate ? `Date: ${enquiryForm.preferredDate}` : null,
      enquiryForm.message ? `Note: ${enquiryForm.message}` : null,
    ].filter(Boolean);

    return `https://wa.me/917799910091?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <main className="w-full bg-[#f8f6ef] text-[#173e32] isolate">
      {/* Section 1: Editorial Hero + Frosted Glass Availability Bar */}
      <section className="relative min-h-[100svh] w-full flex flex-col justify-between pt-28 sm:pt-32 pb-6 md:pb-8 px-[4.5%] max-[900px]:px-[5%] overflow-hidden bg-[#122620]">
        <img
          src={homeHeroImg}
          alt="Sripada Resorts surrounded by lush greenery in Kommarapudi, Nellore"
          className="absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/35"
        />

        {/* Center Hero Copy */}
        <div className="relative z-10 my-auto max-w-3xl mx-auto text-center text-white pt-6 pb-8">
          <h1 className="font-serif text-5xl sm:text-6xl md:text-[76px] font-normal leading-[1.04] tracking-tight mb-7 drop-shadow-[0_2px_18px_rgba(0,0,0,0.25)]">
            Where Moments
            <br />
            Become Memories.
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/about"
              className="inline-flex items-center justify-center rounded-sm bg-white px-7 py-3 text-xs font-semibold text-[#173e32] hover:bg-[#f8f6ef] transition-colors duration-200"
            >
              Explore SRIPADA
            </Link>
            <Link
              to="/packages"
              className="inline-flex items-center justify-center rounded-sm border border-white/50 bg-white/12 backdrop-blur-md px-6 py-3 text-xs font-medium text-white hover:bg-white/22 transition-colors duration-200"
            >
              View Packages
            </Link>
          </div>
        </div>

        {/* Bottom-Docked Frosted Glass Availability Bar */}
        <div className="relative z-20 max-w-[1160px] w-full mx-auto rounded-xl border border-white/30 bg-white/14 backdrop-blur-2xl p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.22)] text-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3 mb-4">
            <div className="flex flex-wrap items-center gap-6">
              {BOOKING_TABS.map((tab) => {
                const isActive = activeBookingTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabSelect(tab)}
                    className={`relative pb-3 -mb-[13px] text-xs font-medium transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-white border-b-2 border-[#d4a98c]'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span className="hidden sm:inline text-[11px] text-white/65">
              Direct enquiry · Team confirms availability
            </span>
          </div>

          <form
            onSubmit={handleCheckAvailability}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end"
          >
            <div className="lg:col-span-3">
              <label className="block text-[10px] uppercase tracking-[0.18em] text-white/70 mb-1.5">
                Experience
              </label>
              <select
                value={selectedExperience}
                onChange={(e) => setSelectedExperience(e.target.value)}
                className="w-full h-11 rounded-md border border-white/20 bg-white/10 px-3.5 text-xs text-white focus:border-[#d4a98c] focus:outline-none"
              >
                {EXPERIENCE_OPTIONS[activeBookingTab].map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-[#173e32] text-white"
                  >
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label className="block text-[10px] uppercase tracking-[0.18em] text-white/70 mb-1.5">
                Date
              </label>
              <input
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                className="w-full h-11 rounded-md border border-white/20 bg-white/10 px-3.5 text-xs text-white [color-scheme:dark] focus:border-[#d4a98c] focus:outline-none"
              />
            </div>

            <div className="lg:col-span-3">
              <label className="block text-[10px] uppercase tracking-[0.18em] text-white/70 mb-1.5">
                Until (for stays)
              </label>
              <input
                type="date"
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                className="w-full h-11 rounded-md border border-white/20 bg-white/10 px-3.5 text-xs text-white [color-scheme:dark] focus:border-[#d4a98c] focus:outline-none"
              />
            </div>

            <div className="lg:col-span-1">
              <label className="block text-[10px] uppercase tracking-[0.18em] text-white/70 mb-1.5">
                Guests
              </label>
              <input
                type="number"
                min={1}
                max={200}
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                className="w-full h-11 rounded-md border border-white/20 bg-white/10 px-3 text-xs text-white focus:border-[#d4a98c] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-2">
              <button
                type="submit"
                className="w-full h-11 rounded-md bg-[#f8f6ef] px-4 text-xs font-semibold text-[#173e32] hover:bg-white transition-colors duration-200 cursor-pointer"
              >
                Check availability
              </button>
            </div>
          </form>

          <p className="text-[11px] text-white/65 mt-3">
            This sends an enquiry. Our team confirms availability with you
            directly.
          </p>

          {availabilityMessage && (
            <p className="mt-2.5 rounded-md border border-white/20 bg-white/10 px-3.5 py-2 text-xs text-white">
              {availabilityMessage}
            </p>
          )}
        </div>
      </section>

      {/* Section 2: About SRIPADA Split Section */}
      <section className="pt-20 pb-10 md:pt-24 md:pb-12 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-3">
              ABOUT SRIPADA
            </p>

            <h2 className="font-serif text-4xl sm:text-[46px] md:text-[52px] font-normal leading-[1.08] text-[#173e32] mb-4">
              A destination for every occasion.
            </h2>

            <p className="font-serif italic text-base sm:text-lg text-[#173e32]/90 mb-4">
              More than a place to visit. A place to spend time together.
            </p>

            <p className="text-xs sm:text-sm leading-relaxed text-[#4c504b] mb-8">
              SRIPADA is designed around the experiences that bring people
              together. Whether it&apos;s a relaxed family outing, a special
              celebration, a comfortable stay or a day filled with activities,
              every visit is a chance to make time for what matters.
            </p>

            <div className="grid grid-cols-2 gap-6 pb-7 border-b border-[#173e32]/15">
              <div>
                <p className="font-serif text-2xl sm:text-[28px] font-normal text-[#173e32]">
                  ≈ 2 acres
                </p>
                <p className="text-[11px] text-[#8C7A6B] mt-0.5">
                  of green surroundings
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-[28px] font-normal text-[#173e32]">
                  Near Nellore
                </p>
                <p className="text-[11px] text-[#8C7A6B] mt-0.5">
                  Kommarapudi, Andhra Pradesh
                </p>
              </div>
            </div>

            <div className="mt-6">
              <Link
                to="/about"
                className="inline-block border-b border-[#173e32] pb-0.5 text-xs font-medium text-[#173e32] hover:text-[#2b5e4e] hover:border-[#2b5e4e] transition-colors duration-200"
              >
                Discover SRIPADA
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 relative pb-8 sm:pb-12 pl-0 sm:pl-12">
            <div className="overflow-hidden rounded-lg shadow-sm">
              <img
                src={aboutStoryImg}
                alt="Guests celebrating by the poolside at Sripada Resort"
                className="w-full aspect-[16/10.5] object-cover object-center"
              />
            </div>

            <div className="hidden sm:block w-[44%] max-w-[290px] rounded-lg bg-white p-1.5 shadow-lg border border-[#173e32]/10 absolute bottom-0 left-0">
              <img
                src={poolImg}
                alt="Evening pool and lounge area at Sripada Resort"
                className="w-full aspect-[16/10] object-cover object-center rounded-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: At a Glance Orbit (Exact Concentric Geometry) */}
      <section className="relative pt-6 pb-24 md:pt-8 md:pb-44 px-[4.5%] max-[900px]:px-[5%] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none max-w-[1380px] mx-auto mb-2 opacity-60"
        >
          <svg viewBox="0 0 1200 60" className="w-full h-11" fill="none">
            <path
              d="M140 16 Q460 54 780 18 T1120 30"
              stroke="#b98b70"
              strokeWidth="1.2"
              strokeDasharray="2 5"
            />
          </svg>
        </div>

        <div className="relative max-w-[1160px] mx-auto flex flex-col items-center">
          <div className="relative z-10 text-center max-w-md mx-auto mb-7 md:mb-8">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              AT A GLANCE
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal leading-[1.12] text-[#173e32]">
              Everything SRIPADA Offers, In One Place.
            </h2>
          </div>

          <div className="relative w-full h-auto md:h-[352px] flex flex-col items-center justify-center">
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[56%] w-[700px] h-[700px] rounded-full border-[34px] border-[#eae2d3]/55"
            />

            <div className="relative z-10 w-[270px] h-[270px] md:w-[348px] md:h-[348px] rounded-full p-2.5 border border-[#b98b70]/60 bg-[#f8f6ef] mb-8 md:mb-0">
              <img
                src={aboutStoryImg}
                alt="Sripada Resort lawn, pool and palm surroundings"
                className="w-full h-full rounded-full object-cover object-center"
              />
            </div>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-5 md:block">
              {AT_A_GLANCE_NODES.map((node) => {
                const isSelected = node.id === activeOrbitId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    style={node.style}
                    onMouseEnter={() => setActiveOrbitId(node.id)}
                    onClick={() => setActiveOrbitId(node.id)}
                    className={`md:absolute md:-translate-y-1/2 z-20 flex items-center gap-2.5 cursor-pointer focus:outline-none group whitespace-nowrap ${
                      node.alignRight ? 'md:text-right' : 'md:text-left'
                    }`}
                  >
                    {node.alignRight ? (
                      <>
                        <div>
                          <p className="text-xs sm:text-[13px] font-semibold text-[#173e32] leading-snug">
                            {node.title}
                          </p>
                          <p className="text-[11px] text-[#6c706b] leading-snug">
                            {node.subtitle}
                          </p>
                        </div>
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 transition-transform duration-200 ${
                            isSelected
                              ? 'bg-[#173e32] scale-125'
                              : 'bg-[#173e32] group-hover:scale-125'
                          }`}
                        />
                      </>
                    ) : (
                      <>
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 transition-transform duration-200 ${
                            isSelected
                              ? 'bg-[#173e32] scale-125'
                              : 'bg-[#173e32] group-hover:scale-125'
                          }`}
                        />
                        <div>
                          <p className="text-xs sm:text-[13px] font-semibold text-[#173e32] leading-snug">
                            {node.title}
                          </p>
                          <p className="text-[11px] text-[#6c706b] leading-snug">
                            {node.subtitle}
                          </p>
                        </div>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Explore Around SRIPADA (Silky Continuous Horizontal Scroll Stage) */}
      <section className="bg-[#eae2d3] py-20 md:py-24 overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-[4.5%] max-[900px]:px-[5%]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
                AROUND SRIPADA
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal text-[#173e32] mb-2">
                Explore Around SRIPADA.
              </h2>
              <p className="text-xs sm:text-sm text-[#4c504b] max-w-lg leading-relaxed">
                Sacred hilltop temples, riverbanks and forested hills around
                Nellore within easy reach of your stay.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-end">
              <span className="text-xs tracking-widest text-[#173e32]/70 mr-1 tabular-nums">
                {String(activeNearbyIndex + 1).padStart(2, '0')} /{' '}
                {String(totalNearby).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => slideNearbyTo(nearbyTrackIndex - 1)}
                aria-label="Previous nearby place"
                className="w-10 h-10 rounded-full bg-white text-[#173e32] border border-[#173e32]/15 flex items-center justify-center hover:bg-[#173e32] hover:text-white transition-colors duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => slideNearbyTo(nearbyTrackIndex + 1)}
                aria-label="Next nearby place"
                className="w-10 h-10 rounded-full bg-white text-[#173e32] border border-[#173e32]/15 flex items-center justify-center hover:bg-[#173e32] hover:text-white transition-colors duration-200 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {(() => {
          const extendedPlaces = [
            NEARBY_PLACES[totalNearby - 1],
            ...NEARBY_PLACES,
            NEARBY_PLACES[0],
          ];

          const handleTrackTransitionEnd = () => {
            if (nearbyTrackIndex === 0) {
              setIsTrackAnimating(false);
              setNearbyTrackIndex(totalNearby);
            } else if (nearbyTrackIndex === totalNearby + 1) {
              setIsTrackAnimating(false);
              setNearbyTrackIndex(1);
            }
          };

          return (
            <div
              onMouseEnter={() => setIsNearbyHovered(true)}
              onMouseLeave={() => setIsNearbyHovered(false)}
              className="relative w-full"
            >
              <div className="hidden lg:block overflow-hidden py-4">
                <div
                  onTransitionEnd={handleTrackTransitionEnd}
                  style={{
                    transform: `translate3d(-${(nearbyTrackIndex - 1) * (100 / 3)}%, 0, 0)`,
                  }}
                  className={`flex items-stretch ${
                    isTrackAnimating
                      ? 'transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
                      : ''
                  }`}
                >
                  {extendedPlaces.map((place, trackIdx) => {
                    const isCenter = trackIdx === nearbyTrackIndex;
                    return (
                      <div
                        key={`${place.id}-${trackIdx}`}
                        className="w-1/3 shrink-0 px-3.5"
                      >
                        <article
                          onClick={() => !isCenter && slideNearbyTo(trackIdx)}
                          className={`group h-full rounded-2xl overflow-hidden flex flex-col justify-between transition-[transform,opacity,box-shadow] duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isCenter
                              ? 'bg-[#faf9f5] shadow-[0_24px_60px_rgba(23,62,50,0.14)] border border-[#173e32]/15 scale-100 opacity-100'
                              : 'bg-white/75 border border-[#173e32]/10 scale-[0.92] opacity-70 hover:opacity-95 cursor-pointer'
                          }`}
                        >
                          <div className="relative w-full h-[270px] overflow-hidden bg-[#173e32]/10">
                            <img
                              src={place.image}
                              alt={place.name}
                              className="w-full h-full object-cover object-center transform-gpu transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                            />
                            <span className="absolute top-3.5 left-3.5 rounded-full bg-white/90 backdrop-blur-xs px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#173e32] font-medium">
                              {place.subtitle}
                            </span>
                          </div>

                          <div className="flex-1 p-7 flex flex-col justify-between text-center">
                            <div>
                              <h3 className="font-serif text-2xl xl:text-[27px] font-normal text-[#173e32] leading-snug mb-2.5">
                                {place.name}
                              </h3>
                              <p className="text-xs sm:text-sm text-[#4c504b] leading-relaxed max-w-sm mx-auto mb-6">
                                {place.description}
                              </p>
                            </div>

                            <div>
                              <a
                                href={place.mapUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className={`inline-flex items-center justify-center gap-1.5 text-xs font-medium transition-colors duration-300 ${
                                  isCenter
                                    ? 'rounded-sm bg-[#173e32] text-white px-5 py-2.5 hover:bg-[#123127]'
                                    : 'text-[#173e32] border-b border-[#173e32]/40 pb-0.5'
                                }`}
                              >
                                <MapPin
                                  className={`w-3.5 h-3.5 ${
                                    isCenter
                                      ? 'text-[#b98b70]'
                                      : 'text-[#173e32]'
                                  }`}
                                />
                                <span>Open in Google Maps</span>
                              </a>
                            </div>
                          </div>
                        </article>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:hidden px-[5%]">
                {(() => {
                  const mobilePlace = NEARBY_PLACES[activeNearbyIndex];
                  return (
                    <article className="rounded-2xl bg-[#faf9f5] overflow-hidden shadow-md border border-[#173e32]/15">
                      <div className="relative w-full h-[250px] overflow-hidden">
                        <img
                          src={mobilePlace.image}
                          alt={mobilePlace.name}
                          className="w-full h-full object-cover object-center"
                        />
                        <span className="absolute top-3.5 left-3.5 rounded-full bg-white/90 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#173e32] font-medium">
                          {mobilePlace.subtitle}
                        </span>
                      </div>
                      <div className="p-6 text-center">
                        <h3 className="font-serif text-2xl font-normal text-[#173e32] mb-2">
                          {mobilePlace.name}
                        </h3>
                        <p className="text-xs text-[#4c504b] leading-relaxed mb-5">
                          {mobilePlace.description}
                        </p>
                        <a
                          href={mobilePlace.mapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-sm bg-[#173e32] text-white px-5 py-2.5 text-xs font-medium"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#b98b70]" />
                          <span>Open in Google Maps</span>
                        </a>
                      </div>
                    </article>
                  );
                })()}
              </div>

              <div className="mt-7 flex items-center justify-center gap-2">
                {NEARBY_PLACES.map((place, index) => {
                  const isActive = index === activeNearbyIndex;
                  return (
                    <button
                      key={place.id}
                      type="button"
                      aria-label={`Show ${place.name}`}
                      onClick={() => slideNearbyTo(index + 1)}
                      className={`h-1.5 rounded-full transition-[width,background-color] duration-500 cursor-pointer ${
                        isActive
                          ? 'w-7 bg-[#173e32]'
                          : 'w-1.5 bg-[#173e32]/25 hover:bg-[#173e32]/50'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          );
        })()}
      </section>

      {/* Section 5: Four Ways to Spend Your Time Here */}
      <section className="bg-[#eae2d3]/65 py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
                EXPERIENCES AT SRIPADA
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal leading-[1.1] text-[#173e32] max-w-md">
                Four Ways To Spend Your Time Here.
              </h2>
            </div>

            <div className="text-xs text-[#4c504b] space-y-1 max-w-xs">
              <p>
                Stay the night, come for the day, celebrate an occasion or bring
                your team together.
              </p>
              <p className="text-[11px] text-[#8C7A6B]">
                Choose a panel to explore.
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[470px]">
            {EXPERIENCE_PANELS.map((panel, idx) => {
              const isExpanded = activePanelIndex === idx;
              return (
                <div
                  key={panel.number}
                  onMouseEnter={() => setActivePanelIndex(idx)}
                  onClick={() => setActivePanelIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActivePanelIndex(idx);
                    }
                  }}
                  className={`relative rounded-xl overflow-hidden transition-[flex] duration-500 cursor-pointer min-h-[260px] lg:min-h-0 ${
                    isExpanded ? 'lg:flex-[3.4]' : 'lg:flex-[0.65]'
                  }`}
                >
                  <img
                    src={panel.image}
                    alt={panel.title}
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700"
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-colors duration-300 ${
                      isExpanded
                        ? 'bg-gradient-to-t from-black/80 via-black/35 to-black/15'
                        : 'bg-black/45 hover:bg-black/35'
                    }`}
                  />

                  {isExpanded ? (
                    <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-9 text-white">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-white/80 mb-2">
                        {panel.eyebrow}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-3xl md:text-[36px] font-normal leading-tight mb-2.5 max-w-lg">
                        {panel.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/85 max-w-lg leading-relaxed mb-4">
                        {panel.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-5">
                        {panel.pills.map((pill) => (
                          <span
                            key={pill}
                            className="rounded-md bg-black/35 backdrop-blur-xs border border-white/15 px-2.5 py-1 text-[10px] text-white/90"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          to={panel.primaryCta.to}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center justify-center rounded-sm bg-white px-4 py-2 text-xs font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors duration-200"
                        >
                          {panel.primaryCta.label}
                        </Link>
                        <Link
                          to={panel.secondaryCta.to}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center justify-center rounded-sm border border-white/60 bg-black/25 px-4 py-2 text-xs font-medium text-white hover:bg-white/15 transition-colors duration-200"
                        >
                          {panel.secondaryCta.label}
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="relative z-10 h-full p-4 flex lg:flex-col items-center lg:items-start justify-between text-white">
                      <span className="w-7 h-7 rounded-full border border-white/40 bg-black/25 flex items-center justify-center text-[10px] font-medium">
                        {panel.number}
                      </span>

                      <span className="font-serif text-base sm:text-lg lg:[writing-mode:vertical-rl] lg:rotate-180 tracking-wide whitespace-nowrap">
                        {panel.tabLabel}
                      </span>

                      <span className="hidden lg:block w-7 h-7" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Your Stay at SRIPADA */}
      <section className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
                ACCOMMODATION
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal text-[#173e32]">
               Your Stay At SRIPADA.
              </h2>
            </div>

            <div className="text-xs text-[#4c504b] md:text-right">
              <p>A comfortable space to slow down and enjoy your time.</p>
              <p>Choose the room that suits your stay.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 flex flex-col gap-3.5">
              {ROOM_CATEGORIES.map((room) => {
                const isSelected = room.id === selectedRoomId;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setSelectedRoomId(room.id)}
                    className={`w-full text-left rounded-lg p-4 flex items-center gap-4 transition-colors duration-200 cursor-pointer border ${
                      isSelected
                        ? 'bg-[#173e32] text-white border-[#173e32] shadow-sm'
                        : 'bg-white text-[#173e32] border-[#173e32]/10 hover:border-[#173e32]/30'
                    }`}
                  >
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-20 h-16 rounded-md object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-lg font-normal leading-snug">
                        {room.name}
                      </p>
                      <p
                        className={`text-[11px] mt-0.5 leading-snug ${
                          isSelected ? 'text-white/75' : 'text-[#8C7A6B]'
                        }`}
                      >
                        {room.meta}
                      </p>
                    </div>
                    {isSelected && (
                      <ChevronRight className="w-4 h-4 text-white/80 shrink-0" />
                    )}
                  </button>
                );
              })}

              <p className="text-[11px] text-[#8C7A6B] pt-1">
                Wi-Fi, toiletries, intercom and housekeeping in every room.
              </p>
            </div>

            <div className="lg:col-span-8 relative min-h-[380px] sm:min-h-[420px] rounded-xl overflow-hidden shadow-sm flex items-end">
              <img
                src={activeRoom.image}
                alt={activeRoom.headline}
                className="absolute inset-0 h-full w-full object-cover object-center transition-all duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10"
              />

              <div className="relative z-10 p-6 sm:p-9 text-white max-w-xl">
                <span className="inline-block rounded-sm bg-white/15 backdrop-blur-xs px-2.5 py-1 text-[10px] text-white/90 mb-3">
                  {activeRoom.badge}
                </span>

                <h3 className="font-serif text-3xl sm:text-4xl font-normal mb-2">
                  {activeRoom.headline}
                </h3>

                <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-4">
                  {activeRoom.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-[11px] text-white/90 mb-5">
                  {activeRoom.features.map((feat) => (
                    <span key={feat} className="inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-[#b98b70]" />
                      <span>{feat}</span>
                    </span>
                  ))}
                </div>

                <Link
                  to="/booking"
                  state={{ roomId: activeRoom.id }}
                  className="inline-flex items-center justify-center rounded-sm bg-white px-5 py-2.5 text-xs font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors duration-200"
                >
                  Check availability
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Events & Celebrations Split Row + Wave Divider */}
      <section className="relative pt-8 pb-24 md:pb-32 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
              EVENTS &amp; CELEBRATIONS
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal leading-[1.1] text-[#173e32] mb-6">
              Make Every Celebration Special.
            </h2>

            <ul className="space-y-3 text-xs sm:text-sm text-[#4c504b] mb-7">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                <span>
                  <strong className="font-semibold text-[#173e32]">
                    Open lawn
                  </strong>{' '}
                  for weddings, haldi, sangeet and receptions under the sky.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                <span>
                  <strong className="font-semibold text-[#173e32]">
                    Mini function hall
                  </strong>{' '}
                  for birthdays, anniversaries and smaller gatherings.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                <span>
                  <strong className="font-semibold text-[#173e32]">
                    Your setup, your way
                  </strong>{' '}
                  — seating, catering and arrangements discussed when you
                  enquire.
                </span>
              </li>
            </ul>

            <Link
              to="/events"
              className="inline-flex items-center justify-center rounded-sm bg-[#173e32] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#123127] transition-colors duration-200"
            >
              Plan Your Event
            </Link>
          </div>

          <div className="lg:col-span-7">
            <img
              src={aboutStoryImg}
              alt="Families and guests enjoying a sunlit gathering at Sripada Resorts"
              className="w-full aspect-[16/10] object-cover rounded-lg shadow-sm"
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 70"
            className="w-full h-12 sm:h-16"
            preserveAspectRatio="none"
          >
            <path
              d="M0,36 C360,72 720,0 1080,34 C1260,50 1360,42 1440,28 L1440,70 L0,70 Z"
              fill="#eae2d3"
            />
          </svg>
        </div>
      </section>

      {/* Section 8: Unwind, Play & Recharge Arch Showcase */}
      <section className="bg-[#eae2d3] py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              DAY OUTING &amp; RECREATION
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal text-[#173e32] mb-2">
              Unwind, Play &amp; Recharge.
            </h2>
            <p className="text-xs sm:text-sm text-[#4c504b]">
              Activities for every age — from the pool in the afternoon to the
              bonfire at night.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 space-y-4">
              {RECREATION_LEFT.map(({ title, description, Icon }) => (
                <div
                  key={title}
                  className="rounded-lg bg-white p-5 flex items-start gap-4 shadow-2xs border border-[#173e32]/5"
                >
                  <div className="w-9 h-9 rounded-full bg-[#f5f1e8] flex items-center justify-center text-[#173e32] shrink-0">
                    <Icon className="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-normal text-[#173e32] mb-1">
                      {title}
                    </h3>
                    <p className="text-xs text-[#6c706b] leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="w-full max-w-[350px] aspect-[3/3.65] overflow-hidden rounded-t-full rounded-b-lg shadow-sm">
                <img
                  src={aboutStoryImg}
                  alt="Guests by the swimming pool at Sripada Resorts"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4">
              {RECREATION_RIGHT.map(({ title, description, Icon }) => (
                <div
                  key={title}
                  className="rounded-lg bg-white p-5 flex items-start gap-4 shadow-2xs border border-[#173e32]/5"
                >
                  <div className="w-9 h-9 rounded-full bg-[#f5f1e8] flex items-center justify-center text-[#173e32] shrink-0">
                    <Icon className="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-normal text-[#173e32] mb-1">
                      {title}
                    </h3>
                    <p className="text-xs text-[#6c706b] leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              to="/day-outing"
              className="inline-flex items-center justify-center rounded-sm border border-[#173e32]/30 bg-white/60 px-6 py-2.5 text-xs font-medium text-[#173e32] hover:bg-white transition-colors duration-200"
            >
              Plan Your Day Out
            </Link>
          </div>
        </div>
      </section>

      {/* Section 9: Dining Split Row + Why Guests Choose SRIPADA */}
      <section className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-20 md:mb-24">
            <div className="lg:col-span-6">
              <img
                src={diningImg}
                alt="Guests sharing a meal outdoors at Sripada Resorts"
                className="w-full aspect-[16/10] object-cover rounded-lg shadow-sm"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
                DINING
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal leading-[1.1] text-[#173e32] mb-3">
                Good Food, Good Company.
              </h2>
              <p className="text-xs sm:text-sm text-[#4c504b] leading-relaxed mb-5 max-w-md">
                Enjoy meals as part of your outing, stay or celebration — with
                the greenery all around you.
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#4c504b] mb-7">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                  <span>
                    Restaurant for guests staying, visiting or celebrating with
                    us.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                  <span>
                    Day outing meals — welcome drink, lunch and evening snacks.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                  <span>
                    Event catering arranged when you plan your occasion.
                  </span>
                </li>
              </ul>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-sm border border-[#173e32]/30 px-5 py-2.5 text-xs font-medium text-[#173e32] hover:bg-[#173e32]/5 transition-colors duration-200"
              >
                Ask About Dining
              </Link>
            </div>
          </div>

          <div>
            <div className="text-center mb-10">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
                WHY SRIPADA
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-normal text-[#173e32]">
                Why Guests Choose SRIPADA.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_SRIPADA.map(({ title, description, Icon }) => (
                <div
                  key={title}
                  className="rounded-lg bg-white p-7 text-center shadow-2xs border border-[#173e32]/8"
                >
                  <Icon className="w-5 h-5 text-[#8C7A6B] mx-auto mb-3.5 stroke-[1.5]" />
                  <h3 className="font-serif text-xl font-normal text-[#173e32] mb-1.5">
                    {title}
                  </h3>
                  <p className="text-xs text-[#6c706b] leading-relaxed">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Moments at SRIPADA Gallery Band */}
      <section
        onMouseEnter={() => setIsGalleryHovered(true)}
        onMouseLeave={() => setIsGalleryHovered(false)}
        className="bg-[#173e32] text-white py-14 md:py-16 overflow-hidden"
      >
        <div className="max-w-[1380px] mx-auto px-[4.5%] max-[900px]:px-[5%]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#d4a98c] font-medium mb-1.5">
                GALLERY
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-normal leading-tight">
                Moments At SRIPADA.
              </h2>
            </div>

            <div className="text-xs text-white/75 max-w-xs sm:text-right">
              <p className="leading-relaxed mb-1.5">
                A glimpse of the spaces, experiences and occasions that bring the
                destination to life.
              </p>
              <Link
                to="/gallery"
                className="inline-block text-white border-b border-[#d4a98c] pb-0.5 hover:text-[#d4a98c] transition-colors duration-200"
              >
                View full gallery
              </Link>
            </div>
          </div>

          <div className="relative flex items-start gap-6">
            <div className="w-full lg:w-[80%] shrink-0">
              <div className="overflow-hidden rounded-lg h-[340px] sm:h-[390px] lg:h-[430px] bg-black/25 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
                <img
                  src={currentSlide.image}
                  alt={currentSlide.caption}
                  className="w-full h-full object-cover object-center transition-all duration-700 ease-out"
                />
              </div>
              <p className="font-serif italic text-base text-white/90 mt-3">
                {currentSlide.caption}
              </p>
            </div>

            <button
              type="button"
              onClick={handleNextGallery}
              aria-label={`Next photo: ${nextSlide.caption}`}
              className="hidden lg:block w-[22%] shrink-0 group cursor-pointer focus:outline-none text-left"
            >
              <div className="overflow-hidden rounded-lg h-[430px] bg-black/25 border border-white/10 opacity-60 group-hover:opacity-90 transition-opacity duration-500">
                <img
                  src={nextSlide.image}
                  alt={nextSlide.caption}
                  className="w-full h-full object-cover object-center transform-gpu transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </button>
          </div>

          <div className="mt-6 flex items-center gap-6">
            <span className="text-xs tracking-[0.16em] text-white/90 shrink-0 tabular-nums">
              <strong className="font-semibold text-white">
                {String(galleryIndex + 1).padStart(2, '0')}
              </strong>{' '}
              <span className="text-white/45">
                / {String(GALLERY_SLIDES.length).padStart(2, '0')}
              </span>
            </span>

            <div className="flex-1 h-[2px] bg-white/15 overflow-hidden rounded-full">
              <div
                className="h-full bg-[#d4a98c] transition-[width] duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handlePrevGallery}
                aria-label="Previous gallery photo"
                className="w-9 h-9 rounded-full border border-white/30 bg-white/[0.04] flex items-center justify-center text-white/90 hover:bg-white hover:text-[#173e32] hover:border-white transition-colors duration-300 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextGallery}
                aria-label="Next gallery photo"
                className="w-9 h-9 rounded-full border border-white/30 bg-white/[0.04] flex items-center justify-center text-white/90 hover:bg-white hover:text-[#173e32] hover:border-white transition-colors duration-300 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Upgraded Split Enquiry Form Card */}
      <section
        id="enquiry-section"
        className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%] scroll-mt-24"
      >
        <div className="max-w-[1320px] mx-auto rounded-2xl overflow-hidden border border-[#173e32]/12 bg-white shadow-sm grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT: Balanced Forest Panel + Aerial Directions Card */}
          <div className="lg:col-span-5 bg-[#173e32] text-[#f8f6ef] p-8 sm:p-10 lg:p-11 flex flex-col justify-between gap-9">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#d4a98c] font-semibold mb-3">
                VISIT &amp; ENQUIRIES
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl font-normal leading-[1.1] mb-3.5">
                Your Next Getaway Is Closer Than You Think.
              </h2>

              <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-7">
                An easy drive from Nellore — come for a day, stay a night or
                celebrate with everyone you love.
              </p>

              <div className="space-y-4 border-t border-white/12 pt-6 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#d4a98c] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#d4a98c] mb-0.5">
                      ADDRESS
                    </p>
                    <p className="text-white/90 leading-relaxed">
                      SRIPADA RESORTS, Kommarapudi, Near Narasimha Konda, Nellore
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#d4a98c] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#d4a98c] mb-0.5">
                      PHONE &amp; WHATSAPP
                    </p>
                    <a
                      href="tel:+917799910091"
                      className="text-white/90 hover:text-[#d4a98c] transition-colors duration-200"
                    >
                      +91 77999 10091
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#d4a98c] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#d4a98c] mb-0.5">
                      EMAIL
                    </p>
                    <a
                      href="mailto:hello@sripadaresorts.com"
                      className="text-white/90 hover:text-[#d4a98c] transition-colors duration-200"
                    >
                      hello@sripadaresorts.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#d4a98c] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#d4a98c] mb-0.5">
                      HOURS
                    </p>
                    <p className="text-white/85">
                      Day Outing: 9:30 AM – 6:30 PM · Stay Check-in: 11:00 AM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="group relative block h-36 sm:h-40 rounded-xl overflow-hidden border border-white/15"
            >
              <img
                src={longShotImg}
                alt="Greenery around Sripada Resorts in Kommarapudi, Nellore"
                className="absolute inset-0 h-full w-full object-cover object-center transform-gpu transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
              />
              <div className="relative z-10 h-full flex items-end justify-between p-4">
                <div>
                  <p className="text-[9.5px] uppercase tracking-[0.2em] text-[#e5be9e]">
                    Google Maps
                  </p>
                  <p className="text-xs font-medium text-white">
                    Get Directions
                  </p>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#173e32] transition-colors duration-200 group-hover:bg-[#d4a98c]">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </a>
          </div>

          {/* RIGHT: Clean Enquiry Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            <div className="mb-7">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#b98b70] font-semibold mb-2">
                QUICK ENQUIRY
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#173e32] mb-2">
                Tell Us What You&apos;re Planning
              </h3>
              <p className="text-xs sm:text-sm text-[#4c504b]">
                Share a few details and our team will confirm availability directly.
              </p>
            </div>

            <form onSubmit={handleEnquirySubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                    Full name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={enquiryForm.fullName}
                    onChange={(e) =>
                      setEnquiryForm({ ...enquiryForm, fullName: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#173e32]/15 bg-[#faf9f5] px-3.5 py-2.5 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:bg-white focus:border-[#173e32] focus:outline-none transition-colors duration-200"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                    Phone number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91"
                    value={enquiryForm.phone}
                    onChange={(e) =>
                      setEnquiryForm({ ...enquiryForm, phone: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#173e32]/15 bg-[#faf9f5] px-3.5 py-2.5 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:bg-white focus:border-[#173e32] focus:outline-none transition-colors duration-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                    Enquiry type
                  </label>
                  <select
                    value={enquiryForm.enquiryType}
                    onChange={(e) =>
                      setEnquiryForm({
                        ...enquiryForm,
                        enquiryType: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-[#173e32]/15 bg-[#faf9f5] px-3.5 py-2.5 text-xs text-[#173e32] focus:bg-white focus:border-[#173e32] focus:outline-none transition-colors duration-200"
                  >
                    <option value="Day Outing">Day Outing</option>
                    <option value="Stay / Rooms">Stay / Rooms</option>
                    <option value="Events & Celebrations">
                      Events &amp; Celebrations
                    </option>
                    <option value="Corporate & Meetings">
                      Corporate &amp; Meetings
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                    Preferred date
                  </label>
                  <input
                    type="date"
                    value={enquiryForm.preferredDate}
                    onChange={(e) =>
                      setEnquiryForm({
                        ...enquiryForm,
                        preferredDate: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-[#173e32]/15 bg-[#faf9f5] px-3.5 py-2.5 text-xs text-[#173e32] focus:bg-white focus:border-[#173e32] focus:outline-none transition-colors duration-200"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                    Guests
                  </label>
                  <input
                    type="number"
                    min={1}
                    placeholder="e.g. 10"
                    value={enquiryForm.guests}
                    onChange={(e) =>
                      setEnquiryForm({ ...enquiryForm, guests: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#173e32]/15 bg-[#faf9f5] px-3.5 py-2.5 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:bg-white focus:border-[#173e32] focus:outline-none transition-colors duration-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Timings, room preferences, event setup or anything else we should know"
                  value={enquiryForm.message}
                  onChange={(e) =>
                    setEnquiryForm({ ...enquiryForm, message: e.target.value })
                  }
                  className="w-full rounded-lg border border-[#173e32]/15 bg-[#faf9f5] px-3.5 py-2.5 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:bg-white focus:border-[#173e32] focus:outline-none resize-none transition-colors duration-200"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-6 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors duration-200 cursor-pointer"
                >
                  <span>Submit Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={buildWhatsAppEnquiryLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#173e32]/25 bg-white px-5 py-3 text-xs font-medium text-[#173e32] hover:border-[#173e32] transition-colors duration-200"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#b98b70]" />
                  <span>Send via WhatsApp</span>
                </a>
              </div>

              {enquirySubmitted && (
                <div className="flex items-center gap-2.5 rounded-lg bg-[#f3efe6] px-4 py-3 text-xs text-[#173e32]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Thank you, {enquiryForm.fullName} — your enquiry has been
                    noted for our SRIPADA team.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Section 12: FAQ Accordion */}
      <section className="bg-[#eae2d3] py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
              FAQ
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08] text-[#173e32] mb-4">
              Questions,
              <br />
              Answered.
            </h2>
            <p className="text-xs sm:text-sm text-[#4c504b] leading-relaxed mb-7 max-w-xs">
              The things guests ask us most. Can&apos;t find yours? We&apos;re a
              call away.
            </p>

            <div className="rounded-lg bg-white p-5 border-l-2 border-[#b98b70] shadow-2xs max-w-xs">
              <h3 className="font-serif text-xl font-normal text-[#173e32] mb-1">
               Still Have A Question?
              </h3>
              <p className="text-xs text-[#6c706b] mb-4">
                Talk to our team about outings, stays or events.
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href="tel:+917799910091"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#173e32] px-4 py-2 text-xs font-medium text-white hover:bg-[#123127] transition-colors duration-200"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call us</span>
                </a>
                <a
                  href="https://wa.me/917799910091"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#173e32]/25 px-3.5 py-2 text-xs font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors duration-200"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  className="rounded-lg bg-white px-5 py-4 shadow-2xs border border-[#173e32]/6"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-xs font-medium text-[#b98b70] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-base sm:text-lg font-normal text-[#173e32]">
                        {item.question}
                      </span>
                    </span>

                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#173e32] text-white'
                          : 'bg-[#f5f1e8] text-[#173e32]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-3 pl-8 pr-10 text-xs sm:text-sm text-[#4c504b] leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 13: Bottom CTA Band */}
      <section className="relative w-full min-h-[380px] md:min-h-[430px] overflow-hidden flex items-center justify-center text-center px-6 py-16 md:py-20">
        <img
          src={birthdayImg}
          alt="Celebration gathering at Sripada Resorts"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 max-w-2xl mx-auto text-white">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-[56px] font-normal leading-[1.1] mb-4">
            Let&apos;s Make Your Next
            <br />
            Moment Memorable.
          </h2>

          <p className="text-sm sm:text-[15px] text-white/85 font-light max-w-md mx-auto leading-relaxed mb-7">
            Whether you&apos;re planning a getaway, a family celebration or a
            day out with friends, SRIPADA welcomes you with open arms.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#enquiry-section"
              className="inline-flex items-center justify-center rounded-sm bg-white px-7 py-3 text-xs sm:text-sm font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors duration-200"
            >
              Book Now
            </a>

            <a
              href="tel:+917799910091"
              className="inline-flex items-center justify-center rounded-sm border border-white/75 px-6 py-3 text-xs sm:text-sm font-medium text-white hover:bg-white/10 transition-colors duration-200"
            >
              Call Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}