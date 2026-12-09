import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bath,
  Coffee,
  Flame,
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
} from 'lucide-react';
import roomStandardImg from '../assets/room-standard.png';
import roomPremiumImg from '../assets/room-premium.png';
import poolImg from '../assets/pool.png';

const ROOM_TIERS = [
  {
    id: 'Standard',
    area: '≈ 200 sq. ft.',
    eyebrow: 'STANDARD ACCOMMODATION',
    title: 'Comfort in simplicity.',
    description:
      'Designed for a relaxed stay, with the essentials for guests looking to unwind.',
    tags: ['TV', 'AC / Non-AC'],
    amenitiesLine:
      'Toiletries · Intercom · Wi-Fi · Housekeeping · Wardrobe · Table/desk · Geyser (subject to verification)',
    ctaLabel: 'Enquire About Standard Stay',
    image: roomStandardImg,
    reverse: false,
  },
  {
    id: 'Premium',
    area: '≈ 450 sq. ft.',
    eyebrow: 'PREMIUM ACCOMMODATION',
    title: 'A little more room to unwind.',
    description:
      'Additional space and a private balcony for guests who prefer a little more room.',
    tags: ['TV', 'Kettle', 'AC / Non-AC', 'Balcony'],
    amenitiesLine:
      'Toiletries · Intercom · Wi-Fi · Housekeeping · Wardrobe · Table/desk · Geyser (subject to verification)',
    ctaLabel: 'Enquire About Premium Stay',
    image: roomPremiumImg,
    reverse: true,
  },
  {
    id: 'Luxury',
    area: '≈ 475 sq. ft.',
    eyebrow: 'LUXURY ACCOMMODATION',
    title: 'More space. More comfort.',
    description:
      'Thoughtfully arranged with added conveniences for a more spacious stay.',
    tags: ['TV', 'Kettle', 'Mini-fridge', 'AC', 'Balcony'],
    amenitiesLine:
      'Toiletries · Intercom · Wi-Fi · Housekeeping · Wardrobe · Table/desk · Geyser (subject to verification)',
    ctaLabel: 'Enquire About Luxury Stay',
    image: poolImg,
    reverse: false,
  },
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

const STAY_FAQS = [
  {
    question: 'What are the check-in and check-out timings?',
    answer:
      'Every overnight stay follows a 23-hour cycle with check-in at 11:00 AM and check-out at 10:00 AM the following day. Guests arriving later in the afternoon or evening still follow the 10:00 AM check-out schedule. Early check-in or late check-out is subject to availability and additional charges.',
  },
  {
    question: 'What is included with a room stay?',
    answer:
      'Every room booking includes complimentary breakfast along with access to the swimming pool, rain dance, kids zone, and indoor & outdoor games. Lunch, evening snacks, and dinner are available separately at our restaurant.',
  },
  {
    question: 'Are bonfire, amphitheater and private lounge access available?',
    answer:
      'Yes. Evening bonfire setups, amphitheater access for group gatherings, and our designated adult lounge/beverage area are available as chargeable add-ons upon request.',
  },
  {
    question: 'What accommodation categories are available?',
    answer:
      'We offer Standard (≈ 200 sq. ft.), Premium (≈ 450 sq. ft. with balcony & kettle), and Luxury (≈ 475 sq. ft. with balcony & mini-fridge) rooms.',
  },
  {
    question: 'Are AC and Non-AC options available?',
    answer:
      'Standard and Premium rooms offer both AC and Non-AC options, while Luxury rooms come equipped with air conditioning.',
  },
  {
    question: 'Can I request an extra bed?',
    answer:
      'Yes, extra beds can be added during booking at an additional nightly charge, subject to individual room capacity.',
  },
];

export default function Stay() {
  const navigate = useNavigate();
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

  const handleSelectRoomForEnquiry = (roomId) => {
    setStayForm((prev) => ({ ...prev, category: roomId }));
    setStaySubmitted(false);
    const el = document.getElementById('plan-stay-enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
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
            Your stay at SRIPADA.
          </h1>

          <p className="text-sm sm:text-[15px] text-white/90 max-w-xl font-light mb-7">
            A comfortable space to slow down and enjoy your time.
          </p>

          <div>
            <a
              href="#rooms-list"
              className="inline-flex items-center justify-center rounded-sm bg-white px-6 py-3 text-xs font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
            >
              Explore Accommodation
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Three Ways to Stay ("Three ways to stay") */}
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
              Three ways to stay
            </h2>
            <p className="text-xs sm:text-sm text-[#4c504b]">
              Each room category is set up for a relaxed, comfortable stay.
            </p>
          </div>

          <div className="space-y-16 md:space-y-24">
            {ROOM_TIERS.map(
              ({
                id,
                area,
                eyebrow,
                title,
                description,
                tags,
                amenitiesLine,
                ctaLabel,
                image,
                reverse,
              }) => (
                <div
                  key={id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                >
                  {/* Image Column with Area Pill Badge */}
                  <div
                    className={`lg:col-span-6 relative ${
                      reverse ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-xl shadow-sm">
                      <img
                        src={image}
                        alt={`${id} accommodation at Sripada Resorts`}
                        className="w-full aspect-[4/3] object-cover object-center"
                      />
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-[11px] font-medium text-[#173e32] shadow-2xs">
                        <Maximize2 className="w-3 h-3 text-[#b98b70]" />
                        <span>{area}</span>
                      </span>
                    </div>
                  </div>

                  {/* Text & Specs Column */}
                  <div
                    className={`lg:col-span-6 ${
                      reverse ? 'lg:order-1' : ''
                    }`}
                  >
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
                      {eyebrow}
                    </p>

                    <h3 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal leading-[1.12] text-[#173e32] mb-3.5">
                      {title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#4c504b] leading-relaxed mb-5 max-w-lg">
                      {description}
                    </p>

                    {/* Feature Pills */}
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#eae2d3]/80 px-3 py-1 text-[11px] font-medium text-[#173e32]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Amenities Micro-Line */}
                    <p className="text-[11px] text-[#8C7A6B] leading-relaxed mb-6 max-w-lg">
                      {amenitiesLine}
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        to="/booking"
                        state={{ roomId: id.toLowerCase() }}
                        className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-5 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors group"
                      >
                        <span>Book {id} Stay</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleSelectRoomForEnquiry(id)}
                        className="inline-flex items-center gap-2 rounded-sm border border-[#173e32]/25 bg-white px-5 py-3 text-xs font-medium text-[#173e32] hover:bg-[#faf9f5] transition-colors cursor-pointer"
                      >
                        <span>{ctaLabel}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )
            )}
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
            Thoughtful room essentials
          </h2>

          {/* macOS Dock-Inspired Tray */}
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
                Share your preferred dates
              </h2>
            </div>

            <p className="text-xs text-white/75">
              Enquiry only — availability is confirmed by our team.
            </p>
          </div>

          {/* Rounded Cream Form Card */}
          <form
            onSubmit={handleStayEnquirySubmit}
            className="rounded-xl bg-[#f8f6ef] text-[#173e32] p-6 sm:p-9 shadow-lg"
          >
            {/* Row 1: 5 Columns */}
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

            {/* Row 2: Name, Phone, Submit Button */}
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

      {/* Section 5: Guest Reviews ("Stay experiences") */}
      <section className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
                GUEST REVIEWS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal text-[#173e32] mb-2">
                Stay experiences
              </h2>
              <p className="text-xs sm:text-sm text-[#4c504b]">
                Genuine experiences from guests who have stayed with us.
              </p>
            </div>

            <span className="self-start sm:self-end rounded-full bg-[#eae2d3]/80 px-4 py-1.5 text-[11px] font-medium text-[#173e32]">
              Layout only — publish verified reviews
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((card) => (
              <article
                key={card}
                className="rounded-xl bg-white p-7 shadow-2xs border border-[#173e32]/8"
              >
                {/* 5 Terracotta Stars */}
                <div className="flex items-center gap-1 text-[#b98b70] mb-5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-4 h-4 fill-[#b98b70] text-[#b98b70]"
                    />
                  ))}
                </div>

                {/* Skeleton Lines Matching Figma Layout Placeholder */}
                <div className="space-y-2.5 mb-7" aria-hidden="true">
                  <div className="h-2.5 w-full rounded-full bg-[#eae2d3]" />
                  <div className="h-2.5 w-full rounded-full bg-[#eae2d3]" />
                  <div className="h-2.5 w-3/5 rounded-full bg-[#eae2d3]" />
                </div>

                {/* Guest Attribution */}
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#eae2d3] shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-[#173e32]">
                      Verified guest name
                    </p>
                    <p className="text-[11px] text-[#8C7A6B]">
                      Date · Source (e.g. Google)
                    </p>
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
          {/* Left Sticky Header */}
          <div className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
              GOOD TO KNOW
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal leading-[1.12] text-[#173e32] mb-4">
              Frequently asked questions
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

          {/* Right Accordion List */}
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
    </main>
  );
}