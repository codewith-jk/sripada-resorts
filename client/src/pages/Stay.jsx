import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bath,
  Check,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Flame,
  Info,
  Maximize2,
  Minus,
  Phone,
  Plus,
  Refrigerator,
  Shirt,
  Snowflake,
  Sparkles,
  Star,
  Tv,
  Wifi,
  X,
} from 'lucide-react';
import roomStandardImg from '../assets/room-standard.png';
import roomPremiumImg from '../assets/room-premium.png';
import poolImg from '../assets/pool.png';

const ROOM_TIERS = [
  {
    id: 'Standard',
    area: '≈ 200 sq. ft.',
    options: 'AC & Non-AC',
    eyebrow: 'STANDARD ACCOMMODATION',
    title: 'Comfort In Simplicity.',
    shortDescription:
      'Cozy king-size bed room designed for two adults seeking a quiet, unhurried break.',
    description:
      'Thoughtfully laid out with essential comforts for couples and small families looking to unwind close to nature.',
    ctaLabel: 'Book Standard Stay',
    image: roomStandardImg,
    gallery: [roomStandardImg, poolImg],
    reverse: false,
    amenities: [
      { label: 'King-size bed (double cot)', included: true },
      { label: 'AC & Non-AC options', included: true },
      { label: 'Television', included: true },
      { label: 'Wardrobe & Table/Desk', included: true },
      { label: 'Intercom & Wi-Fi', included: true },
      { label: 'Bathroom toiletries & Hot water', included: true },
      { label: 'Daily housekeeping', included: true },
      { label: 'Electric kettle', included: false },
      { label: 'Mini refrigerator', included: false },
      { label: 'Electronic locker / safe', included: false },
    ],
    inclusions: [
      'Complimentary breakfast for registered overnight guests',
      'Swimming pool access during designated operating hours',
      'Indoor & outdoor games access during operating hours',
      'Complimentary rain dance during scheduled sessions',
      'Daily housekeeping and Wi-Fi access',
    ],
    terms: [
      'Base occupancy: 2 adults. 1 child may share the existing bed (no extra mattress available in Standard Rooms).',
      'Check-in: 11:00 AM · Check-out: 10:00 AM · Quiet hours: 10:00 PM – 7:00 AM.',
      'Tariff: Non-AC ₹3,000 (weekday) / ₹3,500 (weekend) · AC ₹3,500 (weekday) / ₹4,000 (weekend).',
      'Payment: 50% advance to confirm · remaining 50% payable at check-in.',
      'Cancellation: 72h+ before check-in (100% refund) · 24–72h (50%) · <24h or no-show (no refund).',
      'Rescheduling: 7+ days (1 free change) · 3–6 days (₹500 fee) · <3 days (not permitted).',
      'Adult guests must carry a valid government-issued photo ID at check-in.',
    ],
  },
  {
    id: 'Premium',
    area: '≈ 450 sq. ft.',
    options: 'AC & Non-AC',
    eyebrow: 'PREMIUM ACCOMMODATION',
    title: 'A Little More Room To Unwind.',
    shortDescription:
      'Spacious cottage living with extra room to stretch out, available in AC and Non-AC.',
    description:
      'Generously sized for families and weekend escapes, combining peaceful interiors with the option of an extra mattress.',
    ctaLabel: 'Book Premium Stay',
    image: roomPremiumImg,
    gallery: [roomPremiumImg, poolImg],
    reverse: true,
    amenities: [
      { label: 'AC & Non-AC options', included: true },
      { label: 'Television', included: true },
      { label: 'Electric kettle', included: true },
      { label: 'Electronic locker / safe', included: true },
      { label: 'Wardrobe & Table/Desk', included: true },
      { label: 'Intercom & Wi-Fi', included: true },
      { label: 'Bathroom toiletries & Hot water', included: true },
      { label: 'Daily housekeeping', included: true },
      { label: 'Complimentary tea/coffee kit', included: false },
      { label: 'Mini refrigerator', included: false },
    ],
    inclusions: [
      'Complimentary breakfast for registered overnight guests',
      'Swimming pool access during designated operating hours',
      'Indoor & outdoor games access during operating hours',
      'Complimentary rain dance during scheduled sessions',
      'Daily housekeeping and Wi-Fi access',
    ],
    terms: [
      'Base occupancy: 2 adults. Up to 2 children subject to capacity limits; extra mattress ₹500/night (subject to availability).',
      'Extra guests: Infant 0–5 yrs (complimentary) · Child 6–11 yrs (₹500/night) · Adult 12+ yrs (₹1,000/night).',
      'Check-in: 11:00 AM · Check-out: 10:00 AM · Quiet hours: 10:00 PM – 7:00 AM.',
      'Tariff: Non-AC ₹4,000 (weekday) / ₹4,500 (weekend) · AC ₹4,500 (weekday) / ₹5,000 (weekend).',
      'Payment: 50% advance to confirm · remaining 50% payable at check-in.',
      'Cancellation: 72h+ before check-in (100% refund) · 24–72h (50%) · <24h or no-show (no refund).',
      'Rescheduling: 7+ days (1 free change) · 3–6 days (₹500 fee) · <3 days (not permitted).',
    ],
  },
  {
    id: 'Luxury',
    area: '≈ 475 sq. ft.',
    options: 'AC Only',
    eyebrow: 'LUXURY ACCOMMODATION',
    title: 'More Space. More Comfort.',
    shortDescription:
      'Our finest AC-only cottage with added in-room conveniences for an effortless stay.',
    description:
      'Crafted for guests who appreciate extra breathing room, air-conditioned calm, and complete in-room comfort.',
    ctaLabel: 'Book Luxury Stay',
    image: poolImg,
    gallery: [poolImg, roomPremiumImg],
    reverse: false,
    amenities: [
      { label: 'AC only', included: true },
      { label: 'Television', included: true },
      { label: 'Electric kettle', included: true },
      { label: 'Complimentary tea/coffee kit', included: true },
      { label: 'Mini refrigerator', included: true },
      { label: 'Electronic locker / safe', included: true },
      { label: 'Wardrobe & Table/Desk', included: true },
      { label: 'Intercom & Wi-Fi', included: true },
      { label: 'Bathroom toiletries & Hot water', included: true },
      { label: 'Daily housekeeping', included: true },
    ],
    inclusions: [
      'Complimentary breakfast for registered overnight guests',
      'Swimming pool access during designated operating hours',
      'Indoor & outdoor games access during operating hours',
      'Complimentary rain dance during scheduled sessions',
      'Daily housekeeping and Wi-Fi access',
    ],
    terms: [
      'Base occupancy: 2 adults. Up to 2 children subject to capacity limits; extra mattress ₹500/night (subject to availability).',
      'Extra guests: Infant 0–5 yrs (complimentary) · Child 6–11 yrs (₹500/night) · Adult 12+ yrs (₹1,000/night).',
      'Check-in: 11:00 AM · Check-out: 10:00 AM · Quiet hours: 10:00 PM – 7:00 AM.',
      'Tariff: AC Only ₹5,500 (weekday) / ₹6,000 (weekend).',
      'Payment: 50% advance to confirm · remaining 50% payable at check-in.',
      'Cancellation: 72h+ before check-in (100% refund) · 24–72h (50%) · <24h or no-show (no refund).',
      'Rescheduling: 7+ days (1 free change) · 3–6 days (₹500 fee) · <3 days (not permitted).',
    ],
  },
];

const INFO_TABS = [
  { id: 'images', label: 'Images' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'inclusions', label: 'Inclusions' },
  { id: 'terms', label: 'T&C' },
];

const ROOM_ESSENTIAL_ICONS = [
  { label: 'Wi-Fi', Icon: Wifi },
  { label: 'Air Conditioning', Icon: Snowflake },
  { label: 'Television', Icon: Tv },
  { label: 'Electric Kettle', Icon: Coffee },
  { label: 'Mini-fridge', Icon: Refrigerator },
  { label: 'Toiletries & Bath', Icon: Bath },
  { label: 'Wardrobe', Icon: Shirt },
  { label: 'Geyser / Hot Water', Icon: Flame },
  { label: 'Intercom', Icon: Phone },
  { label: 'Housekeeping', Icon: Sparkles },
];

const GUEST_REVIEWS = [
  {
    name: 'Raghavendra Rao',
    meta: 'Family Stay · Google Review',
    quote:
      'We booked the Premium Cottage for a weekend family break and genuinely loved the calm surroundings near Narasimha Konda. The rooms were spotless, the pool was well maintained, and the staff made us feel completely at home.',
  },
  {
    name: 'Ananya Reddy',
    meta: 'Weekend Getaway · Google Review',
    quote:
      'A wonderful escape just a short drive from Nellore. Morning breakfast, evening breeze around the lawn, and the rain dance session kept both kids and elders happy all day long.',
  },
  {
    name: 'Karthik & Priya',
    meta: 'Luxury Cottage Stay · Verified Guest',
    quote:
      'Quiet, green, and thoughtfully designed. Having a clean cottage with great hospitality made our anniversary stay truly memorable. Will definitely return with friends.',
  },
];

const STAY_FAQS = [
  {
    question: 'What are the check-in and check-out timings?',
    answer:
      'Check-in is at 11:00 AM and check-out is at 10:00 AM the following day. Early check-in or late check-out is subject to room availability and additional charges.',
  },
  {
    question: 'What is included with a room stay?',
    answer:
      'Every confirmed room booking includes complimentary breakfast along with access to the swimming pool, indoor & outdoor games, and scheduled rain dance sessions, plus daily housekeeping and Wi-Fi.',
  },
  {
    question: 'What accommodation categories are available?',
    answer:
      'We offer Standard Room (AC & Non-AC), Premium Cottage (AC & Non-AC), and Luxury Cottage (AC only).',
  },
  {
    question: 'Can I request an extra mattress?',
    answer:
      'An extra mattress is available in Premium and Luxury Cottages at ₹500 per night, subject to availability and approval. It is not available in Standard Rooms.',
  },
  {
    question: 'What is the payment and cancellation policy?',
    answer:
      'A 50% advance payment confirms your reservation, with the remaining 50% payable at check-in. Cancellations 72+ hours before check-in receive a 100% refund of the advance; 24–72 hours receive 50%; less than 24 hours or no-show are non-refundable.',
  },
  {
    question: 'Is smoking or outside food allowed?',
    answer:
      'Smoking is strictly prohibited inside guest rooms and indoor areas—a designated smoking area is available. Outside food and beverages are not permitted in the restaurant or common dining areas.',
  },
];

export default function Stay() {
  const navigate = useNavigate();
  const [infoRoom, setInfoRoom] = useState(null);
  const [activeInfoTab, setActiveInfoTab] = useState('images');
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const [stayForm, setStayForm] = useState({
    checkIn: '',
    checkOut: '',
    adults: '2',
    children: '0',
    category: '',
    name: '',
    phone: '',
  });
  const [staySubmitted, setStaySubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const openRoomInfo = (room, initialTab = 'images') => {
    setInfoRoom(room);
    setActiveInfoTab(initialTab);
    setGalleryIndex(0);
  };

  const handleStayEnquirySubmit = (e) => {
    e.preventDefault();
    navigate('/booking', {
      state: {
        roomId: (stayForm.category || 'premium').toLowerCase(),
        checkIn: stayForm.checkIn,
        checkOut: stayForm.checkOut,
        adults: stayForm.adults,
        children: stayForm.children,
        fullName: stayForm.name,
        mobile: stayForm.phone,
      },
    });
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <main className="w-full bg-[#f8f6ef] text-[#173e32]">
      {/* Section 1: Stay Hero Banner */}
      <section className="relative min-h-[100svh] w-full overflow-hidden flex items-end">
        <img
          src={roomPremiumImg}
          alt="Luxury bedroom with private balcony overlooking greenery at Sripada Resorts"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/15"
        />

        <div className="relative z-10 w-full px-[4.5%] max-[900px]:px-[5%] pb-14 md:pb-16 pt-40 text-white">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-white/80 mb-3 flex items-center gap-2 font-light"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white">Stay</span>
          </nav>

          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-white/85 mb-2">
            ACCOMMODATION
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-[62px] font-normal leading-[1.08] tracking-tight mb-3">
            Your Stay At SRIPADA.
          </h1>

          <p className="text-sm sm:text-[15px] text-white/90 max-w-xl font-light mb-7">
            A comfortable space to slow down and enjoy your time.
          </p>

          <a
            href="#rooms-list"
            className="inline-flex items-center justify-center rounded-sm bg-white px-6 py-3 text-xs font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
          >
            Explore Accommodation
          </a>
        </div>
      </section>

      {/* Section 2: Three Ways To Stay */}
      <section
        id="rooms-list"
        className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%] scroll-mt-24"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="mb-14">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              ROOMS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal text-[#173e32] mb-2">
              Three Ways To Stay
            </h2>
            <p className="text-xs sm:text-sm text-[#4c504b]">
              Each room category is set up for a relaxed, comfortable stay.
            </p>
          </div>

          <div className="space-y-16 md:space-y-24">
            {ROOM_TIERS.map((room) => {
              const {
                id,
                area,
                eyebrow,
                title,
                shortDescription,
                description,
                ctaLabel,
                image,
                reverse,
              } = room;

              return (
                <div
                  key={id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                >
                  {/* Image Column with Area Pill & Single Info Icon */}
                  <div
                    className={`lg:col-span-6 relative ${
                      reverse ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-xl shadow-sm border border-[#173e32]/10">
                      <img
                        src={image}
                        alt={`${id} accommodation at Sripada Resorts`}
                        className="w-full aspect-[4/3] object-cover object-center"
                      />
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-[11px] font-medium text-[#173e32] shadow-2xs">
                        <Maximize2 className="w-3 h-3 text-[#b98b70]" />
                        <span>{area}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => openRoomInfo(room, 'images')}
                        aria-label={`View images, amenities, inclusions and terms for ${id}`}
                        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#173e32]/90 text-white border border-white/25 flex items-center justify-center hover:bg-[#173e32] transition-colors cursor-pointer shadow-sm"
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Clean Text & Single Primary CTA */}
                  <div
                    className={`lg:col-span-6 ${
                      reverse ? 'lg:order-1' : ''
                    }`}
                  >
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
                      {eyebrow}
                    </p>

                    <h3 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal leading-[1.12] text-[#173e32] mb-2">
                      {title}
                    </h3>

                    <p className="text-xs sm:text-sm font-medium text-[#173e32]/75 mb-3">
                      {shortDescription}
                    </p>

                    <p className="text-xs sm:text-sm text-[#4c504b] leading-relaxed mb-8 max-w-lg">
                      {description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        to="/booking"
                        state={{ roomId: id.toLowerCase() }}
                        className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-6 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors group"
                      >
                        <span>{ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Thoughtful Room Essentials (Sand Band) */}
      <section className="bg-[#eae2d3] py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
            ROOM ESSENTIALS
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-normal text-[#173e32] mb-10">
            Thoughtful Room Essentials
          </h2>

          <div className="rounded-2xl bg-[#f8f6ef]/85 backdrop-blur-md border border-[#173e32]/10 shadow-sm px-5 py-7 sm:px-8">
            <div className="flex flex-wrap items-start justify-center gap-6 sm:gap-8">
              {ROOM_ESSENTIAL_ICONS.map(({ label, Icon }) => (
                <button
                  key={label}
                  type="button"
                  className="group flex flex-col items-center gap-2.5 cursor-pointer focus:outline-none"
                >
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-white text-[#173e32] flex items-center justify-center shadow-2xs border border-[#173e32]/12 transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-105 group-hover:bg-[#173e32] group-hover:text-[#f8f6ef] group-hover:shadow-md">
                    <Icon className="w-5 h-5 stroke-[1.6] transition-transform duration-300 ease-out group-hover:scale-105" />
                  </div>
                  <span className="text-xs font-medium text-[#173e32]/85 group-hover:text-[#173e32] transition-colors leading-tight max-w-[92px]">
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Plan Your Stay Enquiry Band (#173e32) */}
      <section
        id="plan-stay-enquiry"
        className="bg-[#173e32] text-white py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%] scroll-mt-24"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
                PLAN YOUR STAY
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal">
                Share Your Preferred Dates
              </h2>
            </div>

            <p className="text-xs text-white/75">
              Enquiry only — availability is confirmed by our team.
            </p>
          </div>

          <form
            onSubmit={handleStayEnquirySubmit}
            className="rounded-xl bg-[#f8f6ef] text-[#173e32] p-6 sm:p-9 shadow-lg"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-5">
              <div>
                <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                  Check-in
                </label>
                <input
                  type="date"
                  value={stayForm.checkIn}
                  onChange={(e) =>
                    setStayForm({ ...stayForm, checkIn: e.target.value })
                  }
                  className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                  Check-out
                </label>
                <input
                  type="date"
                  value={stayForm.checkOut}
                  onChange={(e) =>
                    setStayForm({ ...stayForm, checkOut: e.target.value })
                  }
                  className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                  Adults
                </label>
                <select
                  value={stayForm.adults}
                  onChange={(e) =>
                    setStayForm({ ...stayForm, adults: e.target.value })
                  }
                  className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={String(n)}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                  Children
                </label>
                <select
                  value={stayForm.children}
                  onChange={(e) =>
                    setStayForm({ ...stayForm, children: e.target.value })
                  }
                  className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                >
                  {[0, 1, 2, 3, 4].map((n) => (
                    <option key={n} value={String(n)}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                  Accommodation
                </label>
                <select
                  value={stayForm.category}
                  onChange={(e) =>
                    setStayForm({ ...stayForm, category: e.target.value })
                  }
                  className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                >
                  <option value="">Select category</option>
                  <option value="Standard">Standard (≈ 200 sq. ft.)</option>
                  <option value="Premium">Premium (≈ 450 sq. ft.)</option>
                  <option value="Luxury">Luxury (≈ 475 sq. ft.)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
              <div className="lg:col-span-5">
                <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={stayForm.name}
                  onChange={(e) =>
                    setStayForm({ ...stayForm, name: e.target.value })
                  }
                  className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                />
              </div>

              <div className="lg:col-span-5">
                <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                  Phone
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91"
                  value={stayForm.phone}
                  onChange={(e) =>
                    setStayForm({ ...stayForm, phone: e.target.value })
                  }
                  className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                />
              </div>

              <div className="lg:col-span-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#173e32] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#123127] transition-colors group cursor-pointer"
                >
                  <span>Check Availability</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {staySubmitted && (
              <p className="mt-4 rounded-md bg-[#eae2d3] px-4 py-2.5 text-xs text-[#173e32]">
                Thank you, {stayForm.name} — your stay enquiry has been received.
                Our reservations team will confirm availability shortly.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Section 5: Guest Reviews */}
      <section className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto">
          <div className="mb-12">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              GUEST REVIEWS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal text-[#173e32] mb-2">
              Stay Experiences
            </h2>
            <p className="text-xs sm:text-sm text-[#4c504b]">
              Genuine experiences from guests who have stayed with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GUEST_REVIEWS.map((review) => (
              <article
                key={review.name}
                className="rounded-xl bg-white p-7 shadow-2xs border border-[#173e32]/8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#b98b70] mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 fill-[#b98b70] text-[#b98b70]"
                      />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-[#4c504b] leading-relaxed mb-6">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-[#173e32]/10">
                  <div className="w-9 h-9 rounded-full bg-[#173e32] text-[#f8f6ef] flex items-center justify-center text-xs font-semibold shrink-0">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#173e32]">
                      {review.name}
                    </p>
                    <p className="text-[11px] text-[#8C7A6B]">{review.meta}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Frequently Asked Questions Accordion (Sand Band) */}
      <section className="bg-[#eae2d3] py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
              GOOD TO KNOW
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal leading-[1.12] text-[#173e32] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#4c504b] leading-relaxed mb-6 max-w-xs">
              Can&apos;t find what you need? Our team is happy to help.
            </p>
            <a
              href="#plan-stay-enquiry"
              className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-5 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors group"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#173e32]/15 border-b border-[#173e32]/15">
            {STAY_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-[15px] font-medium text-[#173e32]">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#173e32] shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#173e32] shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <p className="mt-3 text-xs sm:text-sm text-[#4c504b] leading-relaxed pr-8">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Editorial Modal (Images | Amenities | Inclusions | T&C) */}
      {infoRoom && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => {
            setInfoRoom(null);
            setLightboxSrc(null);
          }}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl bg-[#f8f6ef] text-[#173e32] border border-[#173e32]/15 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 sm:px-8 pt-6 pb-4 flex items-start justify-between gap-4 border-b border-[#173e32]/10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-semibold mb-1">
                  {infoRoom.area} · {infoRoom.options}
                </p>
                <h3 className="font-serif text-3xl font-normal text-[#173e32]">
                  {infoRoom.id} Room Details
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setInfoRoom(null);
                  setLightboxSrc(null);
                }}
                aria-label="Close room details"
                className="w-9 h-9 rounded-full border border-[#173e32]/20 flex items-center justify-center hover:bg-[#173e32] hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 4 Underline Tabs */}
            <div className="px-6 sm:px-8 border-b border-[#173e32]/10 flex items-center gap-7 overflow-x-auto">
              {INFO_TABS.map((tab) => {
                const isActive = activeInfoTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveInfoTab(tab.id)}
                    className={`py-3.5 text-xs font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#173e32] text-[#173e32]'
                        : 'border-transparent text-[#6c706b] hover:text-[#173e32]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1">
              {activeInfoTab === 'images' && (
                <div className="space-y-4">
                  <div className="relative overflow-hidden rounded-xl bg-[#173e32]/10 aspect-[16/10]">
                    <img
                      src={infoRoom.gallery[galleryIndex]}
                      alt={`${infoRoom.id} view ${galleryIndex + 1}`}
                      onClick={() => setLightboxSrc(infoRoom.gallery[galleryIndex])}
                      className="w-full h-full object-cover object-center cursor-zoom-in transition-transform duration-500 hover:scale-[1.02]"
                    />

                    {infoRoom.gallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setGalleryIndex((prev) =>
                              prev === 0 ? infoRoom.gallery.length - 1 : prev - 1
                            )
                          }
                          aria-label="Previous room photo"
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center hover:bg-black/70 transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setGalleryIndex((prev) =>
                              prev === infoRoom.gallery.length - 1 ? 0 : prev + 1
                            )
                          }
                          aria-label="Next room photo"
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center hover:bg-black/70 transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => setLightboxSrc(infoRoom.gallery[galleryIndex])}
                      aria-label="Expand image"
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-[11px] text-white hover:bg-black/75 transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Expand</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                      {infoRoom.gallery.map((img, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setGalleryIndex(idx)}
                          className={`h-14 w-20 rounded-md overflow-hidden border transition-all cursor-pointer shrink-0 ${
                            galleryIndex === idx
                              ? 'border-[#173e32] ring-2 ring-[#173e32]/25'
                              : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={img}
                            alt={`Thumbnail ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                    <span className="text-xs text-[#6c706b] tabular-nums shrink-0">
                      {galleryIndex + 1} / {infoRoom.gallery.length}
                    </span>
                  </div>
                </div>
              )}

              {activeInfoTab === 'amenities' && (
                <ul className="divide-y divide-[#173e32]/12 border-y border-[#173e32]/12">
                  {infoRoom.amenities.map((item) => (
                    <li
                      key={item.label}
                      className="py-3 flex items-center justify-between gap-4 text-sm"
                    >
                      <span
                        className={
                          item.included
                            ? 'text-[#173e32]'
                            : 'line-through text-[#6c706b]/70'
                        }
                      >
                        {item.label}
                      </span>
                      {item.included ? (
                        <Check className="w-4 h-4 text-[#b98b70] shrink-0" />
                      ) : (
                        <span className="text-[11px] uppercase tracking-wider text-[#6c706b]/70 shrink-0">
                          Not included
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {activeInfoTab === 'inclusions' && (
                <ul className="divide-y divide-[#173e32]/12 border-y border-[#173e32]/12">
                  {infoRoom.inclusions.map((inc) => (
                    <li
                      key={inc}
                      className="py-3.5 flex items-start gap-3 text-sm text-[#4c504b]"
                    >
                      <Check className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeInfoTab === 'terms' && (
                <ol className="divide-y divide-[#173e32]/12 border-y border-[#173e32]/12 list-decimal list-inside">
                  {infoRoom.terms.map((term) => (
                    <li
                      key={term}
                      className="py-3.5 text-sm text-[#4c504b] leading-relaxed"
                    >
                      {term}
                    </li>
                  ))}
                </ol>
              )}
            </div>

            {/* Footer Action */}
            <div className="px-6 sm:px-8 py-4 border-t border-[#173e32]/10 flex items-center justify-end">
              <Link
                to="/booking"
                state={{ roomId: infoRoom.id.toLowerCase() }}
                className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#123127] transition-colors"
              >
                <span>Proceed To Book {infoRoom.id}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Full-Size Image Lightbox */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            aria-label="Close full-size image"
            className="absolute top-5 right-5 w-10 h-10 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-[#173e32] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <img
            src={lightboxSrc}
            alt="Expanded room view"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-lg object-contain shadow-2xl"
          />
        </div>
      )}
    </main>
  );
}