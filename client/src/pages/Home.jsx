import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  ChevronLeft,
  ChevronRight,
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

const BOOKING_TABS = [
  { id: 'stay', label: 'Stay', defaultExperience: 'Standard room' },
  { id: 'day-outing', label: 'Day outing', defaultExperience: 'Day outing package' },
  { id: 'events', label: 'Events', defaultExperience: 'Wedding / Celebration' },
  { id: 'corporate', label: 'Corporate', defaultExperience: 'Boardroom / Offsite' },
];

const EXPERIENCE_OPTIONS = {
  stay: ['Standard room', 'Premium room', 'Luxury room'],
  'day-outing': ['Family day outing', 'School & college outing', 'Group day outing'],
  events: ['Wedding / Reception', 'Haldi / Sangeet', 'Birthday / Anniversary'],
  corporate: ['Boardroom meeting', 'Corporate gathering & MICE', 'Team outing'],
};

const ORBIT_LEFT = [
  {
    title: '≈ 2-acre property',
    subtitle: 'Open, green surroundings',
  },
  {
    title: 'Three room categories',
    subtitle: 'Standard, Premium & Luxury',
  },
  {
    title: 'Open lawn & function hall',
    subtitle: 'For haldi, sangeet, weddings & receptions',
  },
];

const ORBIT_RIGHT = [
  {
    title: 'Kommarapudi, near Nellore',
    subtitle: 'Andhra Pradesh',
  },
  {
    title: 'Pool, rain dance & games',
    subtitle: 'Kids zone, indoor & outdoor play',
  },
  {
    title: 'Restaurant on site',
    subtitle: 'Event catering on enquiry',
  },
];

const NEARBY_PLACES = [
  {
    id: 'vedagiri',
    name: 'Vedagiri',
    description: 'Hill temple with wide views over the surrounding countryside.',
    distance: 'Distance to be confirmed',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Vedagiri+Narasimha+Swamy+Temple+Nellore',
    illustration: 'vedagiri',
  },
  {
    id: 'narasimha-konda',
    name: 'Narasimha Konda',
    description: 'Hilltop temple reached by stone steps, lovely at sunrise.',
    distance: 'Distance to be confirmed',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Narasimha+Konda+Nellore',
    illustration: 'narasimha',
  },
  {
    id: 'penchalakona',
    name: 'Penchalakona',
    description:
      'Temple in the forested hills, with a stream and seasonal waterfall.',
    distance: 'Distance to be confirmed',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Penchalakona+Nellore',
    illustration: 'penchalakona',
  },
  {
    id: 'jonnawada',
    name: 'Jonnawada',
    description: 'Riverside temple setting near Penna.',
    distance: 'Distance to be confirmed',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Jonnawada+Nellore',
    illustration: 'jonnawada',
  },
];

function PlaceIllustration({ variant }) {
  if (variant === 'vedagiri') {
    return (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="400" height="260" fill="#e6b18a" />
        <circle cx="110" cy="88" r="24" fill="#f7dec2" opacity="0.8" />
        <path d="M98 68 Q106 62 114 68 Q122 62 130 68" stroke="#6d5242" strokeWidth="1.5" fill="none" />
        <path d="M142 96 Q148 92 154 96 Q160 92 166 96" stroke="#6d5242" strokeWidth="1.5" fill="none" />
        <path d="M0 190 Q90 120 185 185 T400 175 L400 260 L0 260 Z" fill="#8fa27e" />
        <path d="M135 215 Q225 90 275 110 Q320 130 375 215 Z" fill="#6b8563" />
        <path d="M254 112 L222 215 L268 215 L270 112 Z" fill="#8b6f5c" />
        <line x1="262" y1="118" x2="255" y2="210" stroke="#e9d8c3" strokeWidth="1.5" strokeDasharray="4 4" />
        <rect x="256" y="96" width="22" height="16" fill="#efe6d8" />
        <polygon points="255,96 267,82 279,96" fill="#d9cbb8" />
        <path d="M0 198 Q130 185 260 202 T400 195 L400 260 L0 260 Z" fill="#1b4332" />
      </svg>
    );
  }

  if (variant === 'narasimha') {
    return (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="400" height="260" fill="#f4d4a8" />
        <circle cx="304" cy="78" r="26" fill="#fff2d6" opacity="0.85" />
        <path d="M0 195 Q110 155 210 195 T400 180 L400 260 L0 260 Z" fill="#a8c1a7" />
        <path d="M85 215 Q175 75 215 95 Q255 115 320 215 Z" fill="#6d8968" />
        <path d="M198 102 L162 215 L212 215 L214 102 Z" fill="#8d725e" />
        <line x1="205" y1="108" x2="196" y2="210" stroke="#f5eadc" strokeWidth="1.5" strokeDasharray="4 4" />
        <rect x="197" y="84" width="22" height="18" fill="#f6efe4" />
        <polygon points="196,84 208,68 220,84" fill="#dfd2be" />
        <path d="M72 185 Q72 165 62 156 M72 175 Q82 167 88 160" stroke="#284b3c" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M332 185 Q332 165 322 156 M332 175 Q342 167 348 160" stroke="#284b3c" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M0 200 Q140 188 280 202 T400 196 L400 260 L0 260 Z" fill="#1b4332" />
      </svg>
    );
  }

  if (variant === 'penchalakona') {
    return (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="400" height="260" fill="#d7e3dc" />
        <path d="M0 170 Q100 105 210 165 T400 140 L400 260 L0 260 Z" fill="#99b3a3" />
        <path d="M0 185 Q130 135 260 180 T400 165 L400 260 L0 260 Z" fill="#6c8b78" />
        <rect x="108" y="146" width="18" height="44" rx="2" fill="#f8faf9" />
        <rect x="276" y="158" width="22" height="22" fill="#f3ece0" />
        <polygon points="274,158 287,144 300,158" fill="#ddd0bc" />
        <rect x="280" y="136" width="14" height="10" fill="#f3ece0" />
        <path d="M0 194 Q150 182 300 198 T400 192 L400 260 L0 260 Z" fill="#1b4332" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 260" className="w-full h-full object-cover" aria-hidden="true">
      <rect width="400" height="260" fill="#ecc49d" />
      <rect x="146" y="86" width="38" height="96" fill="#e9dcc7" />
      <rect x="152" y="72" width="26" height="14" fill="#dfd0b8" />
      <polygon points="150,72 165,58 180,72" fill="#c9b496" />
      <rect x="160" y="146" width="10" height="36" fill="#6d5242" />
      <path d="M98 182 Q98 158 86 146 M98 170 Q110 160 116 152" stroke="#284b3c" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <rect x="0" y="182" width="400" height="78" fill="#9fb5ba" />
      <line x1="35" y1="208" x2="125" y2="208" stroke="#d5e5e8" strokeWidth="2" />
      <line x1="210" y1="224" x2="320" y2="224" stroke="#d5e5e8" strokeWidth="2" />
    </svg>
  );
}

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
    headline: 'Comfort in simplicity.',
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
    headline: 'Premium comfort.',
    description: 'Approximately 450 sq. ft., with a balcony and kettle.',
    features: ['Balcony', 'Kettle', 'Wi-Fi', 'Housekeeping'],
    image: roomPremiumImg,
  },
  {
    id: 'luxury',
    name: 'Luxury',
    meta: '≈ 475 sq. ft. · Balcony · Mini-fridge',
    badge: 'Luxury room · ≈ 475 sq. ft.',
    headline: 'A little more luxury.',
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
  {
    caption: 'Cottages among the green hills',
    image: longShotImg,
  },
  {
    caption: 'Poolside afternoons in Kommarapudi',
    image: poolImg,
  },
  {
    caption: 'Haldi & sunlit celebrations',
    image: haldiImg,
  },
  {
    caption: 'Evening gatherings & lawn events',
    image: weddingImg,
  },
  {
    caption: 'Premium stay rooms surrounded by greenery',
    image: roomPremiumImg,
  },
  {
    caption: 'Shared meals & warm hospitality',
    image: diningImg,
  },
  {
    caption: 'Outdoor games & open lawn play',
    image: lawnGamesImg,
  },
  {
    caption: 'Focused boardroom & team sessions',
    image: boardroomImg,
  },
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
  const [activeBookingTab, setActiveBookingTab] = useState('stay');
  const [selectedExperience, setSelectedExperience] = useState('Standard room');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guestCount, setGuestCount] = useState(2);
  const [availabilityMessage, setAvailabilityMessage] = useState('');

  const nearbyTrackRef = useRef(null);
  const [activePanelIndex, setActivePanelIndex] = useState(0);
  const [selectedRoomId, setSelectedRoomId] = useState('standard');
  const [galleryIndex, setGalleryIndex] = useState(0);

  const [enquiryForm, setEnquiryForm] = useState({
    fullName: '',
    phone: '',
    enquiryType: 'Day Outing',
    preferredDate: '',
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
    setAvailabilityMessage(
      `Enquiry prepared for ${selectedExperience} (${guestCount} ${
        Number(guestCount) === 1 ? 'guest' : 'guests'
      }${checkInDate ? ` on ${checkInDate}` : ''}). Our team confirms availability directly.`
    );
  };

  const handleScrollNearby = (direction) => {
    if (!nearbyTrackRef.current) return;
    nearbyTrackRef.current.scrollBy({
      left: direction === 'left' ? -360 : 360,
      behavior: 'smooth',
    });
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

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <main className="w-full bg-[#f8f6ef] text-[#173e32]">
      {/* Section 1: Hero + Floating Booking Bar */}
      <section className="relative min-h-[100svh] w-full flex flex-col justify-between pt-32 sm:pt-36 pb-10 px-[4.5%] max-[900px]:px-[5%]">
        <img
          src={homeHeroImg}
          alt="Sripada Resorts surrounded by lush greenery in Kommarapudi, Nellore"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-[#173e32]/85"
        />

        {/* Center Hero Copy */}
        <div className="relative z-10 my-auto max-w-3xl mx-auto text-center text-white py-8">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-xs border border-white/25 px-4 py-1.5 text-[11px] text-white/95 mb-6">
            <MapPin className="w-3.5 h-3.5 text-white/90" />
            <span>Kommarapudi, Nellore, Andhra Pradesh</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-[74px] font-normal leading-[1.03] tracking-tight mb-4">
            Where moments
            <br />
            become memories.
          </h1>

          <p className="font-serif italic text-lg sm:text-xl text-white/90 mb-4">
            A premium event &amp; leisure destination
          </p>

          <p className="text-xs sm:text-sm text-white/85 max-w-xl mx-auto leading-relaxed font-light mb-8">
            From family outings and comfortable stays to celebrations and leisure
            experiences, discover a destination made for spending time together.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/about"
              className="inline-flex items-center justify-center rounded-sm bg-white px-6 py-3 text-xs font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
            >
              Explore SRIPADA
            </Link>

            <a
              href="#enquiry-section"
              className="inline-flex items-center justify-center rounded-sm border border-white/60 bg-white/10 backdrop-blur-xs px-6 py-3 text-xs font-medium text-white hover:bg-white/20 transition-colors"
            >
              Book Now
            </a>
          </div>
        </div>

        {/* Floating Availability / Enquiry Card */}
        <div className="relative z-20 max-w-[1240px] w-full mx-auto -mb-24 sm:-mb-28 rounded-xl bg-white p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-[#173e32]/10">
          <div className="flex flex-wrap items-center gap-6 border-b border-[#173e32]/10 pb-3 mb-5">
            {BOOKING_TABS.map((tab) => {
              const isActive = activeBookingTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabSelect(tab)}
                  className={`relative pb-3 -mb-[13px] text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#173e32] border-b-2 border-[#173e32]'
                      : 'text-[#6c706b] hover:text-[#173e32]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <form
            onSubmit={handleCheckAvailability}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
          >
            <div className="lg:col-span-3">
              <label className="block text-[11px] font-medium text-[#4c504b] mb-1.5">
                Experience
              </label>
              <select
                value={selectedExperience}
                onChange={(e) => setSelectedExperience(e.target.value)}
                className="w-full rounded-md border border-[#173e32]/15 bg-[#faf9f5] px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
              >
                {EXPERIENCE_OPTIONS[activeBookingTab].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label className="block text-[11px] font-medium text-[#4c504b] mb-1.5">
                Date
              </label>
              <input
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                className="w-full rounded-md border border-[#173e32]/15 bg-[#faf9f5] px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
              />
            </div>

            <div className="lg:col-span-3">
              <label className="block text-[11px] font-medium text-[#4c504b] mb-1.5">
                Until (for stays)
              </label>
              <input
                type="date"
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                className="w-full rounded-md border border-[#173e32]/15 bg-[#faf9f5] px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
              />
            </div>

            <div className="lg:col-span-1">
              <label className="block text-[11px] font-medium text-[#4c504b] mb-1.5">
                Guests
              </label>
              <input
                type="number"
                min={1}
                max={200}
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                className="w-full rounded-md border border-[#173e32]/15 bg-[#faf9f5] px-3 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-2">
              <button
                type="submit"
                className="w-full rounded-md bg-[#173e32] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#123127] transition-colors cursor-pointer"
              >
                Check availability
              </button>
            </div>
          </form>

          <p className="text-[11px] text-[#8C7A6B] mt-3">
            This sends an enquiry. Our team confirms availability with you
            directly.
          </p>

          {availabilityMessage && (
            <p className="mt-2.5 rounded-md bg-[#f3efe6] px-3.5 py-2 text-xs text-[#173e32]">
              {availabilityMessage}
            </p>
          )}
        </div>
      </section>

      {/* Section 2: About SRIPADA Split Section */}
      <section className="pt-36 sm:pt-40 pb-20 md:pb-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Copy */}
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
                className="inline-block border-b border-[#173e32] pb-0.5 text-xs font-medium text-[#173e32] hover:text-[#2b5e4e] hover:border-[#2b5e4e] transition-colors"
              >
                Discover SRIPADA
              </Link>
            </div>
          </div>

          {/* Right Overlapping Photos */}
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

      {/* Section 3: At a Glance Orbit Diagram */}
      <section className="relative py-16 md:py-24 px-[4.5%] max-[900px]:px-[5%] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none max-w-[1380px] mx-auto mb-6 opacity-50"
        >
          <svg viewBox="0 0 1200 70" className="w-full h-12" fill="none">
            <path
              d="M20 22 Q320 68 620 28 T1180 42"
              stroke="#b98b70"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />
          </svg>
        </div>

        <div className="relative max-w-[1240px] mx-auto">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] rounded-full border border-[#eae2d3]"
          />

          <div className="relative z-10 text-center max-w-xl mx-auto mb-12 md:mb-14">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
              AT A GLANCE
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal leading-[1.12] text-[#173e32]">
              Everything SRIPADA offers, in one place.
            </h2>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 space-y-10 md:space-y-16 text-left md:text-right order-2 md:order-1">
              {ORBIT_LEFT.map((node) => (
                <div
                  key={node.title}
                  className="flex md:justify-end items-center gap-3.5"
                >
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-[#173e32]">
                      {node.title}
                    </p>
                    <p className="text-[11px] text-[#8C7A6B] leading-snug">
                      {node.subtitle}
                    </p>
                  </div>
                  <span className="hidden md:inline-block w-10 h-[1px] bg-[#b98b70]/50 shrink-0" />
                  <span className="hidden md:inline-block w-2 h-2 rounded-full bg-[#173e32] shrink-0" />
                </div>
              ))}
            </div>

            <div className="md:col-span-4 flex justify-center order-1 md:order-2">
              <div className="w-64 h-64 sm:w-76 sm:h-76 rounded-full p-2.5 border border-[#b98b70]/45 bg-[#f8f6ef]">
                <img
                  src={longShotImg}
                  alt="Aerial view of Sripada Resort property and pool"
                  className="w-full h-full rounded-full object-cover object-center"
                />
              </div>
            </div>

            <div className="md:col-span-4 space-y-10 md:space-y-16 text-left order-3">
              {ORBIT_RIGHT.map((node) => (
                <div key={node.title} className="flex items-center gap-3.5">
                  <span className="hidden md:inline-block w-2 h-2 rounded-full bg-[#173e32] shrink-0" />
                  <span className="hidden md:inline-block w-10 h-[1px] bg-[#b98b70]/50 shrink-0" />
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-[#173e32]">
                      {node.title}
                    </p>
                    <p className="text-[11px] text-[#8C7A6B] leading-snug">
                      {node.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Explore Around SRIPADA (Sand Band) */}
      <section className="bg-[#eae2d3] py-20 md:py-24 overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-[4.5%] max-[900px]:px-[5%]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
                NEARBY PLACES
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-normal text-[#173e32] mb-2">
                Explore around SRIPADA.
              </h2>
              <p className="text-xs sm:text-sm text-[#4c504b] max-w-md leading-relaxed">
                Make a day of it — places of interest around Nellore to visit
                during your stay.
              </p>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-end">
              <button
                type="button"
                onClick={() => handleScrollNearby('left')}
                aria-label="Scroll nearby places left"
                className="w-9 h-9 rounded-full bg-white text-[#173e32] border border-[#173e32]/15 flex items-center justify-center hover:bg-[#f8f6ef] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollNearby('right')}
                aria-label="Scroll nearby places right"
                className="w-9 h-9 rounded-full bg-white text-[#173e32] border border-[#173e32]/15 flex items-center justify-center hover:bg-[#f8f6ef] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-[1380px] mx-auto pl-[4.5%] max-[900px]:pl-[5%]">
          <div
            ref={nearbyTrackRef}
            className="flex gap-6 overflow-x-auto pb-2 pr-[4.5%] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {NEARBY_PLACES.map((place) => (
              <article
                key={place.id}
                className="w-[310px] sm:w-[350px] shrink-0 rounded-lg bg-white overflow-hidden shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="w-full h-52 overflow-hidden">
                    <PlaceIllustration variant={place.illustration} />
                  </div>
                  <div className="p-6 pb-3">
                    <h3 className="font-serif text-2xl font-normal text-[#173e32] mb-1.5">
                      {place.name}
                    </h3>
                    <p className="text-xs text-[#6c706b] leading-relaxed min-h-[38px]">
                      {place.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <div className="flex items-center justify-between border-t border-[#173e32]/10 pt-3.5 text-[11px]">
                    <span className="text-[#b98b70]">{place.distance}</span>
                    <a
                      href={place.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-[#173e32] border-b border-[#173e32] pb-0.5 hover:text-[#2b5e4e] transition-colors"
                    >
                      View location
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Four Ways to Spend Your Time Here (Expanding Strip Accordion) */}
      <section className="bg-[#eae2d3]/65 py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
                EXPERIENCES AT SRIPADA
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal leading-[1.1] text-[#173e32] max-w-md">
                Four ways to spend your time here.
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
                  className={`relative rounded-xl overflow-hidden transition-all duration-500 cursor-pointer min-h-[260px] lg:min-h-0 ${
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
                          className="inline-flex items-center justify-center rounded-sm bg-white px-4 py-2 text-xs font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
                        >
                          {panel.primaryCta.label}
                        </Link>
                        <Link
                          to={panel.secondaryCta.to}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center justify-center rounded-sm border border-white/60 bg-black/25 px-4 py-2 text-xs font-medium text-white hover:bg-white/15 transition-colors"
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

      {/* Section 6: Your Stay at SRIPADA (Interactive Room Selector - Compact Stack) */}
      <section className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
                ACCOMMODATION
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal text-[#173e32]">
                Your stay at SRIPADA.
              </h2>
            </div>

            <div className="text-xs text-[#4c504b] md:text-right">
              <p>A comfortable space to slow down and enjoy your time.</p>
              <p>Choose the room that suits your stay.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Room Selector Tabs (Tight Stack matching Figma) */}
            <div className="lg:col-span-4 flex flex-col gap-3.5">
              {ROOM_CATEGORIES.map((room) => {
                const isSelected = room.id === selectedRoomId;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setSelectedRoomId(room.id)}
                    className={`w-full text-left rounded-lg p-4 flex items-center gap-4 transition-all cursor-pointer border ${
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

            {/* Right Active Room Showcase Card */}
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
                  to="/stay"
                  className="inline-flex items-center justify-center rounded-sm bg-white px-5 py-2.5 text-xs font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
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
              Make every celebration special.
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
              className="inline-flex items-center justify-center rounded-sm bg-[#173e32] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#123127] transition-colors"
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

      {/* Section 8: Unwind, Play & Recharge Arch Showcase (Sand Band) */}
      <section className="bg-[#eae2d3] py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              DAY OUTING &amp; RECREATION
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal text-[#173e32] mb-2">
              Unwind, play &amp; recharge.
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
              className="inline-flex items-center justify-center rounded-sm border border-[#173e32]/30 bg-white/60 px-6 py-2.5 text-xs font-medium text-[#173e32] hover:bg-white transition-colors"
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
                Good food, good company.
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
                className="inline-flex items-center justify-center rounded-sm border border-[#173e32]/30 px-5 py-2.5 text-xs font-medium text-[#173e32] hover:bg-[#173e32]/5 transition-colors"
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
                Why guests choose SRIPADA.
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

      {/* Section 10: Moments at SRIPADA Gallery Band (Viewport-fitted) */}
      <section className="bg-[#173e32] text-white py-14 md:py-16 overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-[4.5%] max-[900px]:px-[5%]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-1.5">
                GALLERY
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal">
                Moments at SRIPADA.
              </h2>
            </div>

            <div className="text-xs text-white/75 max-w-xs">
              <p className="leading-relaxed mb-1.5">
                A glimpse of the spaces, experiences and occasions that bring the
                destination to life.
              </p>
              <Link
                to="/gallery"
                className="inline-block text-white border-b border-white/60 pb-0.5 hover:border-white transition-colors"
              >
                View full gallery
              </Link>
            </div>
          </div>

          {/* Active Slide + Full-Height Peek of Next Slide */}
          <div className="relative flex items-start gap-6">
            <div className="w-full lg:w-[82%] shrink-0">
              <div className="overflow-hidden rounded-md h-[320px] sm:h-[390px] lg:h-[430px] bg-black/20">
                <img
                  src={currentSlide.image}
                  alt={currentSlide.caption}
                  className="w-full h-full object-cover object-center transition-all duration-500"
                />
              </div>
              <p className="font-serif italic text-sm text-white/85 mt-3">
                {currentSlide.caption}
              </p>
            </div>

            <div className="hidden lg:block w-[24%] shrink-0 opacity-45">
              <div className="overflow-hidden rounded-md h-[430px] bg-black/20">
                <img
                  src={nextSlide.image}
                  alt={nextSlide.caption}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Progress Bar + Counter + Arrows */}
          <div className="mt-6 flex items-center gap-5">
            <span className="text-xs tracking-wider text-white/90 shrink-0">
              <strong className="font-semibold">
                {String(galleryIndex + 1).padStart(2, '0')}
              </strong>{' '}
              <span className="text-white/50">
                / {String(GALLERY_SLIDES.length).padStart(2, '0')}
              </span>
            </span>

            <div className="flex-1 h-[2px] bg-white/15 overflow-hidden">
              <div
                className="h-full bg-white/80 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrevGallery}
                aria-label="Previous gallery photo"
                className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center text-white/85 hover:text-white hover:border-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextGallery}
                aria-label="Next gallery photo"
                className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center text-white/85 hover:text-white hover:border-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Split Enquiry Form Card */}
      <section
        id="enquiry-section"
        className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%] scroll-mt-24"
      >
        <div className="max-w-[1240px] mx-auto rounded-xl overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 bg-[#173e32] text-white p-8 sm:p-11 flex flex-col justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-3">
                VISIT &amp; ENQUIRIES
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl font-normal leading-[1.12] mb-4">
                Your next getaway is closer than you think.
              </h2>

              <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-8">
                An easy drive from Nellore — come for a day, stay a night or
                celebrate with everyone you love.
              </p>

              <div className="space-y-5 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/55 mb-0.5">
                      ADDRESS
                    </p>
                    <p className="text-white/90 leading-relaxed">
                      SRIPADA RESORTS, Kommarapudi, Nellore, Andhra Pradesh
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/55 mb-0.5">
                      PHONE &amp; WHATSAPP
                    </p>
                    <a
                      href="tel:+917799910091"
                      className="text-white/90 hover:text-white transition-colors"
                    >
                      +91 77999 10091
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/55 mb-0.5">
                      EMAIL
                    </p>
                    <a
                      href="mailto:hello@sripadaresorts.com"
                      className="text-white/90 hover:text-white transition-colors"
                    >
                      hello@sripadaresorts.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-8 sm:p-11">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#173e32] mb-6">
              Tell us what you&apos;re planning
            </h3>

            <form onSubmit={handleEnquirySubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-[#4c504b] mb-1.5">
                    Full name
                  </label>
                  <input
                    type="text"
                    required
                    value={enquiryForm.fullName}
                    onChange={(e) =>
                      setEnquiryForm({ ...enquiryForm, fullName: e.target.value })
                    }
                    className="w-full rounded-md border border-[#173e32]/15 bg-[#faf9f5] px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#4c504b] mb-1.5">
                    Phone number
                  </label>
                  <input
                    type="tel"
                    required
                    value={enquiryForm.phone}
                    onChange={(e) =>
                      setEnquiryForm({ ...enquiryForm, phone: e.target.value })
                    }
                    className="w-full rounded-md border border-[#173e32]/15 bg-[#faf9f5] px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-[#4c504b] mb-1.5">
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
                    className="w-full rounded-md border border-[#173e32]/15 bg-[#faf9f5] px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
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
                  <label className="block text-[11px] font-medium text-[#4c504b] mb-1.5">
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
                    className="w-full rounded-md border border-[#173e32]/15 bg-[#faf9f5] px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#4c504b] mb-1.5">
                  Message
                </label>
                <textarea
                  rows={3}
                  placeholder="Number of guests, timings, anything we should know"
                  value={enquiryForm.message}
                  onChange={(e) =>
                    setEnquiryForm({ ...enquiryForm, message: e.target.value })
                  }
                  className="w-full rounded-md border border-[#173e32]/15 bg-[#faf9f5] px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none resize-none"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="rounded-md bg-[#173e32] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#123127] transition-colors cursor-pointer"
                >
                  Submit Enquiry
                </button>
              </div>

              {enquirySubmitted && (
                <p className="rounded-md bg-[#f3efe6] px-3.5 py-2 text-xs text-[#173e32]">
                  Thank you — your enquiry has been noted for our SRIPADA team.
                </p>
              )}
            </form>

            <div className="relative mt-6 h-24 w-full rounded-lg overflow-hidden flex items-center px-4">
              <img
                src={longShotImg}
                alt="Greenery around Sripada Resorts in Kommarapudi, Nellore"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#173e32]/35"
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=Kommarapudi+Nellore+Andhra+Pradesh"
                target="_blank"
                rel="noreferrer"
                className="relative z-10 inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-xs font-medium text-[#173e32] shadow-xs hover:bg-[#f8f6ef] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#173e32]" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 12: FAQ Accordion (Sand Band) */}
      <section className="bg-[#eae2d3] py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
              FAQ
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08] text-[#173e32] mb-4">
              Questions,
              <br />
              answered.
            </h2>
            <p className="text-xs sm:text-sm text-[#4c504b] leading-relaxed mb-7 max-w-xs">
              The things guests ask us most. Can&apos;t find yours? We&apos;re a
              call away.
            </p>

            <div className="rounded-lg bg-white p-5 border-l-2 border-[#b98b70] shadow-2xs max-w-xs">
              <h3 className="font-serif text-xl font-normal text-[#173e32] mb-1">
                Still have a question?
              </h3>
              <p className="text-xs text-[#6c706b] mb-4">
                Talk to our team about outings, stays or events.
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href="tel:+917799910091"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#173e32] px-4 py-2 text-xs font-medium text-white hover:bg-[#123127] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call us</span>
                </a>
                <a
                  href="https://wa.me/917799910091"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#173e32]/25 px-3.5 py-2 text-xs font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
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
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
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
      <section className="relative w-full overflow-hidden flex items-center justify-center text-center px-6 py-24 md:py-32">
        <img
          src={birthdayImg}
          alt="Celebration gathering at Sripada Resorts"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 max-w-2xl mx-auto text-white">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-[56px] font-normal leading-[1.1] mb-4">
            Let&apos;s make your next
            <br />
            moment memorable.
          </h2>

          <p className="text-xs sm:text-sm text-white/85 font-light max-w-md mx-auto leading-relaxed mb-8">
            Whether you&apos;re planning a getaway, a family celebration or a
            day out with friends, SRIPADA welcomes you with open arms.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#enquiry-section"
              className="inline-flex items-center justify-center rounded-sm bg-white px-6 py-2.5 text-xs font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
            >
              Book Now
            </a>

            <a
              href="tel:+917799910091"
              className="inline-flex items-center justify-center rounded-sm border border-white/70 px-6 py-2.5 text-xs font-medium text-white hover:bg-white/10 transition-colors"
            >
              Call Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}