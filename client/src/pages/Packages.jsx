import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  CreditCard,
  MessageCircle,
  Minus,
  Plus,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import lawnGamesImg from '../assets/lawn-games.png';
import roomPremiumImg from '../assets/room-premium.png';
import poolImg from '../assets/pool.png';
import weddingImg from '../assets/wedding.png';
import boardroomImg from '../assets/boardroom.png';
import longShotImg from '../assets/long shot.png';

const PACKAGE_FILTERS = [
  { id: 'all', label: 'All Experiences' },
  { id: 'stay', label: 'Stays' },
  { id: 'day-outing', label: 'Day Outing' },
  { id: 'events', label: 'Events' },
  { id: 'corporate', label: 'Corporate' },
];

const PACKAGE_CARDS = [
  {
    id: 'stay',
    number: '01',
    badge: 'Overnight Stay',
    title: 'Family Getaway',
    subtitle: 'Slow mornings, private cottages & full leisure access',
    price: '₹3,000',
    pricePrefix: 'From',
    priceUnit: 'per night + 12% GST · base 2 adults',
    summary:
      'Designed for couples and families looking for quiet rest near Narasimha Konda—combining well-appointed rooms, complimentary breakfast, and unhurried access to the pool, lawns, and games.',
    overviewLead:
      'Every reservation follows a generous 23-hour stay cycle (11:00 AM check-in to 10:00 AM check-out the following day), with a maximum of 4 guests per family package.',
    overviewBody:
      'Choose from Standard Rooms, Premium Cottages, or AC-only Luxury Cottages. Tariffs listed below are before 12% GST (applicable on room tariffs between ₹1,001 and ₹7,500 per night in India).',
    bestFor: 'Couples, families (up to 4 guests) & weekend escapes',
    duration: 'Check-in 11:00 AM · Check-out 10:00 AM',
    dining: 'Complimentary breakfast (8:00 AM – 10:30 AM)',
    highlights: [
      'Standard, Premium & Luxury tiers',
      'Pool, indoor/outdoor games & rain dance',
      'Complimentary breakfast & daily housekeeping',
      '50% advance to confirm · 50% at check-in',
    ],
    tariffTable: [
      { category: 'Standard Room', option: 'Non-AC / AC', weekday: '₹3,000 / ₹3,500', weekend: '₹3,500 / ₹4,000' },
      { category: 'Premium Cottage', option: 'Non-AC / AC', weekday: '₹4,000 / ₹4,500', weekend: '₹4,500 / ₹5,000' },
      { category: 'Luxury Cottage', option: 'AC Only', weekday: '₹5,500', weekend: '₹6,000' },
    ],
    inclusionsLead:
      'All confirmed overnight stays include core hospitality essentials and scheduled recreational access for every registered guest.',
    inclusionSections: [
      {
        heading: 'Accommodation & Comfort',
        text: 'Standard Room, Premium Cottage, or Luxury Cottage with daily housekeeping, Wi-Fi, hot water, toiletries, and intercom. Luxury Cottages also include a mini fridge and complimentary tea/coffee kit.',
      },
      {
        heading: 'Dining & Morning Hospitality',
        text: 'Complimentary breakfast (8:00 AM – 10:30 AM) for registered overnight guests. Lunch, snacks, and dinner are available separately at our restaurant.',
      },
      {
        heading: 'Recreation & Timings',
        text: 'Swimming pool (7:00 AM – 6:30 PM), indoor & outdoor games, complimentary amphitheater access, and rain dance sessions (2:30 PM – 4:00 PM, subject to crowd & weather).',
      },
    ],
    addOns: [
      { item: 'Extra Mattress (Premium & Luxury only)', price: '₹500 / night' },
      { item: 'Additional Guest — Adult / Child (6–11 yrs)', price: '₹1,000 / ₹500 per night' },
      { item: 'Bonfire Setup (evening)', price: '₹1,500 – ₹2,500 (est.)' },
      { item: 'Special Room Decoration', price: 'From ₹2,000 (est.)' },
      { item: 'Early Check-in / Late Check-out', price: '₹500 / hour (est.)' },
      { item: 'Lost Key / Access Card Fee', price: '₹500 per key/card (est.)' },
    ],
    termsSections: [
      {
        heading: 'Payment & GST',
        text: 'Tariffs are exclusive of 12% GST. 50% advance confirms the booking; remaining 50% is due at check-in. Accepted: UPI, Cards, Cash, Bank Transfer.',
      },
      {
        heading: 'Cancellation & Refunds',
        text: '72+ hrs before check-in: 100% refund of advance. 24–72 hrs: 50%. Under 24 hrs or no-show: no refund. Refunds process in 5–7 business days.',
      },
      {
        heading: 'Rescheduling',
        text: '7+ days: one free date change (tariff difference applies). 3–6 days: ₹500 fee. Under 3 days: not permitted.',
      },
      {
        heading: 'ID Proof & Rules',
        text: 'Valid government photo ID required at check-in (Aadhaar, Passport, Driving License, or Voter ID). Quiet hours: 10:00 PM – 7:00 AM. Designated smoking zone only.',
      },
    ],
    ctaLabel: 'Book A Stay',
    ctaTo: '/booking',
    ctaState: { roomId: 'standard', source: 'packages-family-getaway' },
    secondaryLabel: 'Explore Rooms',
    secondaryTo: '/stay',
    whatsappText:
      'Hi SRIPADA Resorts, I would like to enquire about the Family Getaway (overnight stay) package.',
    image: roomPremiumImg,
  },
  {
    id: 'day-outing',
    number: '02',
    badge: 'Day Experience',
    title: 'Day Outing',
    subtitle: 'Poolside afternoons, lawn games & sunset snacks',
    price: '₹1,000',
    pricePrefix: 'From',
    priceUnit: 'per adult · ₹700 child · ₹3,000 group of 4',
    summary:
      'Spend a full daytime escape from 9:30 AM to 6:30 PM with a welcome drink, pool access, afternoon rain dance, lawn games, and evening snacks—no overnight stay required.',
    overviewLead:
      'Built for families, college crews, and friend reunions who want the complete SRIPADA experience from morning till evening without booking a room.',
    overviewBody:
      'Arrive at 9:30 AM to a welcome drink, enjoy pool time, lawn games, and post-lunch rain dance, unwind with evening snacks, and wrap up by 6:30 PM. Veg and non-veg lunch can be ordered separately at the restaurant.',
    bestFor: 'Families, friend reunions, college crews & school outings',
    duration: '9:30 AM – 6:30 PM (Full-day slot)',
    dining: 'Welcome drink & snacks included (lunch excluded)',
    highlights: [
      '₹1,000 adult · ₹700 child (6–11 yrs)',
      'Special bundle: Group of 4 for ₹3,000',
      'Pool until 6:30 PM & rain dance (2:30–4:00 PM)',
      'Custom quotes for college & school groups',
    ],
    tariffTable: [
      { category: 'Single Adult', option: '12+ yrs', weekday: '₹1,000', weekend: '₹1,000' },
      { category: 'Single Child', option: '6–11 yrs', weekday: '₹700', weekend: '₹700' },
      { category: 'Group of 4 Bundle', option: 'Special Offer', weekday: '₹3,000', weekend: '₹3,000' },
      { category: 'College / Large Groups', option: 'Custom Quote', weekday: 'On enquiry', weekend: 'On enquiry' },
    ],
    inclusionsLead:
      'Covers resort leisure access plus welcome refreshments and evening snacks.',
    inclusionSections: [
      {
        heading: 'Refreshments & Dining',
        text: 'Welcome drink on arrival and evening snacks (menu rotates daily). Veg and non-veg lunch are excluded and billed as ordered.',
      },
      {
        heading: 'Pool & Rain Dance',
        text: 'Swimming pool access until 6:30 PM and afternoon rain dance sessions (2:30 PM – 4:00 PM, subject to crowd & weather).',
      },
      {
        heading: 'Games & Amphitheater',
        text: 'Indoor games, outdoor lawn games, kids zone, and complimentary amphitheater access.',
      },
    ],
    addOns: [
      { item: 'Veg & Non-Veg Lunch (restaurant)', price: 'Pay as ordered' },
      { item: 'Bonfire Setup (evening)', price: '₹1,500 – ₹2,500 (est.)' },
      { item: 'College / School Group Pass', price: 'Custom quote' },
    ],
    termsSections: [
      {
        heading: 'Group & College Discounts',
        text: 'Groups of 4 get a ₹3,000 bundle. College, school, and large group outings are quoted personally by headcount.',
      },
      {
        heading: 'Payment & Safety',
        text: 'UPI, Cards, Cash, and Bank Transfer accepted. Swimwear required in the pool; children must be supervised.',
      },
    ],
    ctaLabel: 'Enquire Now',
    ctaTo: '/contact',
    ctaState: { topic: 'Day Outing', source: 'packages' },
    secondaryLabel: 'Day Outing Page',
    secondaryTo: '/day-outing',
    whatsappText:
      'Hi SRIPADA Resorts, I would like to enquire about the Day Outing package (9:30 AM – 6:30 PM).',
    image: poolImg,
  },
  {
    id: 'events',
    number: '03',
    badge: 'Celebrations',
    title: 'Events & Functions',
    subtitle: 'Open Lawn (500 seated) & Function Hall (100–200 guests)',
    price: 'Custom Quote',
    pricePrefix: 'Tailored',
    priceUnit: 'half-day, full-day or multi-day',
    summary:
      'Host weddings, haldi mornings, birthdays, and family milestones across 2 peaceful acres near Narasimha Konda—with in-house catering and optional cottage blocks.',
    overviewLead:
      'Choose between our expansive Open Lawn (up to 500 seated guests) for grand celebrations and our indoor Function Hall (100–200 guests) for intimate gatherings.',
    overviewBody:
      'Every proposal is tailored to headcount, venue duration, catering spread, and optional cottage blocks—with special room-block discounts whenever you book event venues and overnight cottages together.',
    bestFor: 'Weddings, haldi, birthdays, receptions & family functions',
    duration: 'Half-day, full-day or multi-day',
    dining: 'In-house catering only (custom veg & non-veg)',
    highlights: [
      'Open Lawn: up to 500 seated guests',
      'Function Hall: 100–200 guest capacity',
      'In-house catering with custom menus',
      'Discounted room blocks for event guests',
    ],
    inclusionsLead:
      'Dedicated venue access, smooth guest flow, and in-house hospitality support.',
    inclusionSections: [
      {
        heading: 'Venues & Capacity',
        text: 'Open Lawn (up to 500 seated) and Function Hall (100–200 guests) with parking and on-ground staff.',
      },
      {
        heading: 'In-House Catering',
        text: 'All event catering is in-house (outside caterers are not permitted).',
      },
      {
        heading: 'Decor, DJ & Photo',
        text: 'Decor, DJ, and photography plans are discussed and finalized directly with our events team.',
      },
    ],
    addOns: [
      { item: 'Overnight Cottage Room Block', price: 'Discounted bundle' },
      { item: 'Extended Night Event Slot (past 10 PM)', price: 'Optional on approval' },
      { item: 'Bonfire Gathering', price: '₹1,500 – ₹2,500 (est.)' },
      { item: 'Special Room Decoration', price: 'From ₹2,000 (est.)' },
    ],
    termsSections: [
      {
        heading: 'Quotes & Quiet Hours',
        text: 'Venue rentals are custom-quoted with applicable GST. Quiet hours begin at 10:00 PM unless an extended night event is pre-approved.',
      },
      {
        heading: 'Payment Methods',
        text: 'UPI, Cards, Cash, and Bank Transfer accepted. Advance confirms the date.',
      },
    ],
    ctaLabel: 'Plan Event',
    ctaTo: '/contact',
    ctaState: { topic: 'Events & Celebrations', source: 'packages' },
    secondaryLabel: 'Events Page',
    secondaryTo: '/events',
    whatsappText:
      'Hi SRIPADA Resorts, I would like a custom quote for hosting an event/celebration.',
    image: weddingImg,
  },
  {
    id: 'corporate',
    number: '04',
    badge: 'Business',
    title: 'Corporate Offsites',
    subtitle: 'U-shape / theater boardroom, full AV & team recreation',
    price: 'Custom Quote',
    pricePrefix: 'Per-plate',
    priceUnit: 'day or overnight team retreats',
    summary:
      'Step out of city noise for focused strategy reviews, leadership huddles, and team bonding—with projector, screen, mic, Wi-Fi, welcome drinks, and snacks.',
    overviewLead:
      'A calm offsite setting near Nellore built for leadership reviews, startups, and corporate departments looking to think clearly and recharge together.',
    overviewBody:
      'Includes welcome drinks, tea, and snacks to start, scaling cleanly by per-plate catering and the leisure activities or overnight cottage blocks your team chooses to include.',
    bestFor: 'Team offsites, leadership reviews & annual meetups',
    duration: 'Single-day or overnight retreat',
    dining: 'Welcome drinks, tea/snacks & per-plate meals',
    highlights: [
      'U-shape & theater meeting room setup',
      'Projector, screen, mic, speakers & Wi-Fi',
      'Per-plate catering & custom games add-on',
      'GST invoicing available for companies',
    ],
    inclusionsLead:
      'Full AV readiness, meeting refreshments, and dedicated coordination.',
    inclusionSections: [
      {
        heading: 'Boardroom & AV',
        text: 'U-shape or theater seating with projector, screen, mic, speakers, Wi-Fi, and whiteboard.',
      },
      {
        heading: 'Meals & Breaks',
        text: 'Welcome drinks, tea/snacks, and working lunches quoted per plate.',
      },
      {
        heading: 'Team Recreation',
        text: 'Optional lawn games, indoor activities, pool access, and complimentary amphitheater.',
      },
    ],
    addOns: [
      { item: 'Overnight Cottage Blocks', price: 'Discounted bundle' },
      { item: 'Bonfire Networking Setup', price: '₹1,500 – ₹2,500 (est.)' },
      { item: 'Leisure & Games Package', price: 'Custom per-plate' },
    ],
    termsSections: [
      {
        heading: 'Pricing & GST',
        text: 'Custom per-plate quotes; GST invoicing available (typically 18% GST on bundled conference/event packages).',
      },
      {
        heading: 'Payment Methods',
        text: 'UPI, Cards, Cash, and Bank Transfer accepted.',
      },
    ],
    ctaLabel: 'Corporate Enquiry',
    ctaTo: '/contact',
    ctaState: { topic: 'Corporate Offsite', source: 'packages' },
    secondaryLabel: 'Talk To Team',
    secondaryTo: '/contact',
    whatsappText:
      'Hi SRIPADA Resorts, I would like a custom quote for a Corporate Offsite / meeting.',
    image: boardroomImg,
  },
];

const QUICK_TIMINGS = [
  { label: 'Stay Cycle', value: '11:00 AM – 10:00 AM' },
  { label: 'Breakfast', value: '8:00 AM – 10:30 AM' },
  { label: 'Swimming Pool', value: '7:00 AM – 6:30 PM' },
  { label: 'Rain Dance', value: '2:30 PM – 4:00 PM' },
];

const COMPARISON_ROWS = [
  { metric: 'Duration', stay: '11 AM – 10 AM (23-hr)', outing: '9:30 AM – 6:30 PM', events: 'Half / Full day', corporate: 'Day or Overnight' },
  { metric: 'Starting Rate', stay: 'From ₹3,000 + 12% GST', outing: '₹1,000 adult / ₹700 kid', events: 'Custom quote', corporate: 'Custom per-plate' },
  { metric: 'Meals', stay: 'Breakfast (8–10:30 AM)', outing: 'Welcome & snacks', events: 'In-house catering', corporate: 'Welcome, tea & snacks' },
  { metric: 'Capacity / Setup', stay: 'Max 4 guests / family', outing: '₹3,000 for 4 guests', events: 'Lawn 500 · Hall 100–200', corporate: 'U-shape / Theater + AV' },
];

const DRAWER_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'inclusions', label: 'Inclusions & Add-Ons' },
  { id: 'terms', label: 'Booking & Terms' },
];

const FAQS = [
  {
    question: 'Which packages are currently available?',
    answer:
      'Family Getaway (overnight stays with 12% GST), Day Outing (9:30 AM – 6:30 PM), Events (Open Lawn up to 500 & Function Hall 100–200), and Corporate Offsites.',
  },
  {
    question: 'What are the breakfast, pool, and rain dance timings?',
    answer:
      'Breakfast: 8:00 AM – 10:30 AM. Swimming pool: 7:00 AM – 6:30 PM. Rain dance: 2:30 PM – 4:00 PM (subject to crowd & weather).',
  },
  {
    question: 'Are outside caterers allowed for events?',
    answer:
      'No—all event catering is in-house. Decor, DJ, and photography are discussed and planned with our team.',
  },
  {
    question: 'What payment methods and ID proofs are accepted?',
    answer:
      'UPI, Credit/Debit Cards, Cash, and Bank Transfer. Adult guests must present Aadhaar, Passport, Driving License, or Voter ID at check-in.',
  },
  {
    question: 'What is the cancellation and refund timeline?',
    answer:
      '72+ hrs: 100% refund of advance · 24–72 hrs: 50% · <24 hrs or no-show: no refund. Approved refunds process in 5–7 business days.',
  },
  {
    question: 'Do you offer discounts for combined bookings or groups?',
    answer:
      'Yes—₹3,000 bundle for 4 guests on Day Outings, custom quotes for college/school outings, and room-block discounts when booking events and cottages together.',
  },
];

export default function Packages() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [activePkg, setActivePkg] = useState(null);
  const [drawerTab, setDrawerTab] = useState('overview');

  const visiblePackages =
    selectedFilter === 'all'
      ? PACKAGE_CARDS
      : PACKAGE_CARDS.filter((pkg) => pkg.id === selectedFilter);

  const openPackageModal = (pkg) => {
    setActivePkg(pkg);
    setDrawerTab('overview');
  };

  useEffect(() => {
    if (!activePkg) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActivePkg(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePkg]);

  return (
    <main className="w-full bg-[#f8f6ef] text-[#173e32]">
      {/* Hero Banner */}
      <section className="relative min-h-[100svh] w-full overflow-hidden flex items-end">
        <img
          src={lawnGamesImg}
          alt="Families enjoying lawn games at Sripada Resorts"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/15"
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
            <span className="text-white">Packages</span>
          </nav>

          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-white/85 mb-2">
            PACKAGES
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-[62px] font-normal leading-[1.08] tracking-tight mb-3 max-w-2xl">
            Experiences Designed Around You.
          </h1>

          <p className="text-sm sm:text-[15px] text-white/90 max-w-xl font-light">
            A destination created around stays, day outings, celebrations and offsites.
          </p>
        </div>
      </section>

      {/* Quick Timings Strip */}
      <section className="bg-[#173e32] text-[#f8f6ef] border-y border-white/10">
        <div className="max-w-[1380px] mx-auto px-[4.5%] max-[900px]:px-[5%] py-5 grid grid-cols-2 md:grid-cols-4 gap-5">
          {QUICK_TIMINGS.map((item) => (
            <div key={item.label} className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#d4a98c] shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#d4a98c]">
                  {item.label}
                </p>
                <p className="text-xs sm:text-[13px] font-medium text-white/95 mt-0.5">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2-Column Editorial Package Showcase */}
      <section
        id="package-categories"
        className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%] scroll-mt-24"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#173e32]/12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#b98b70] font-semibold mb-2">
                PACKAGES
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[48px] font-normal text-[#173e32]">
                Find Your Experience
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {PACKAGE_FILTERS.map((f) => {
                const active = selectedFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSelectedFilter(f.id)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#173e32] text-[#f8f6ef]'
                        : 'bg-white border border-[#173e32]/15 text-[#4c504b] hover:border-[#173e32] hover:text-[#173e32]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`grid gap-8 ${
              visiblePackages.length === 1
                ? 'grid-cols-1 max-w-3xl'
                : 'grid-cols-1 lg:grid-cols-2'
            }`}
          >
            {visiblePackages.map((pkg) => (
              <article
                key={pkg.id}
                className="group rounded-2xl bg-white border border-[#173e32]/10 overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => openPackageModal(pkg)}
                    className="relative block w-full aspect-[16/10] overflow-hidden text-left cursor-pointer"
                  >
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-[#173e32]/90 backdrop-blur-xs px-3.5 py-1 text-[10px] uppercase tracking-[0.16em] font-medium text-[#f8f6ef]">
                      {pkg.badge}
                    </span>
                    <span className="absolute top-4 right-4 font-serif text-lg text-white/90">
                      {pkg.number}
                    </span>
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 text-white">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#e5be9e]">
                          {pkg.pricePrefix}
                        </p>
                        <p className="font-serif text-3xl leading-none mt-0.5">
                          {pkg.price}
                        </p>
                      </div>
                      <p className="text-[11px] text-white/85 text-right max-w-[180px]">
                        {pkg.priceUnit}
                      </p>
                    </div>
                  </button>

                  <div className="p-6 sm:p-8">
                    <h3 className="font-serif text-3xl font-normal text-[#173e32] mb-1">
                      {pkg.title}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#b98b70] font-medium mb-4">
                      {pkg.subtitle}
                    </p>
                    <p className="text-sm text-[#4c504b] leading-relaxed mb-6">
                      {pkg.summary}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-5 border-t border-[#173e32]/10">
                      {pkg.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#173e32]/90"
                        >
                          <Check className="w-3.5 h-3.5 text-[#b98b70] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-8 py-4 bg-[#f8f6ef] border-t border-[#173e32]/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Link
                      to={pkg.ctaTo}
                      state={pkg.ctaState}
                      className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-5 py-2.5 text-xs font-medium text-[#f8f6ef] hover:bg-[#123127] transition-colors"
                    >
                      <span>{pkg.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => openPackageModal(pkg)}
                      className="rounded-sm border border-[#173e32]/25 bg-white px-4 py-2.5 text-xs font-medium text-[#173e32] hover:border-[#173e32] transition-colors cursor-pointer"
                    >
                      Full Details
                    </button>
                  </div>

                  <a
                    href={`https://wa.me/917799910091?text=${encodeURIComponent(
                      pkg.whatsappText
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4c504b] hover:text-[#173e32] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#b98b70]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Comparison Matrix */}
          <div className="mt-16 rounded-2xl bg-white border border-[#173e32]/12 overflow-hidden shadow-xs">
            <div className="px-6 sm:px-8 py-6 bg-[#173e32] text-[#f8f6ef] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#d4a98c] mb-1">
                  At A Glance
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal">
                  Compare Experience Formats
                </h3>
              </div>
              <p className="text-xs text-white/75">
                Near Narasimha Konda · Kommarapudi, Nellore
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[660px] text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#173e32]/12 bg-[#f8f6ef] text-[11px] uppercase tracking-[0.14em] text-[#6c706b]">
                    <th className="py-4 px-6 font-medium">Detail</th>
                    <th className="py-4 px-4 font-semibold text-[#173e32]">Family Getaway</th>
                    <th className="py-4 px-4 font-semibold text-[#173e32]">Day Outing</th>
                    <th className="py-4 px-4 font-semibold text-[#173e32]">Events</th>
                    <th className="py-4 px-6 font-semibold text-[#173e32]">Corporate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#173e32]/10 text-[#4c504b]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.metric} className="hover:bg-[#f8f6ef]/70 transition-colors">
                      <td className="py-4 px-6 font-medium text-[#173e32]">{row.metric}</td>
                      <td className="py-4 px-4">{row.stay}</td>
                      <td className="py-4 px-4">{row.outing}</td>
                      <td className="py-4 px-4">{row.events}</td>
                      <td className="py-4 px-6">{row.corporate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-[#eae2d3] py-20 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              GOOD TO KNOW
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#4c504b] mb-6 max-w-xs">
              Need a custom quote for a group or event? Our team is happy to help.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-sm bg-[#173e32] px-6 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors"
            >
              Contact Us
            </Link>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#173e32]/15 border-b border-[#173e32]/15">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question} className="py-4.5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-[15px] font-medium text-[#173e32]">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-xs sm:text-sm text-[#4c504b] leading-relaxed pr-8">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative w-full overflow-hidden flex items-center justify-center text-center px-6 py-24">
        <img
          src={longShotImg}
          alt="Aerial view of Sripada Resorts"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 max-w-2xl mx-auto text-white">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#e5be9e] mb-2.5">
            TAILOR-MADE
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal mb-3">
            Not Sure Which Experience Fits?
          </h2>
          <p className="text-sm text-white/85 font-light mb-7">
            Share your headcount and dates—we&apos;ll help shape the right plan.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/contact"
              className="rounded-sm bg-white px-7 py-3 text-xs sm:text-sm font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
            >
              Talk To Us
            </Link>
            <a
              href="https://wa.me/917799910091"
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-white/75 px-6 py-3 text-xs sm:text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              Chat On WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Centered Editorial Package Details Modal */}
      {activePkg && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActivePkg(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] bg-[#f8f6ef] text-[#173e32] rounded-2xl border border-[#173e32]/15 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 sm:px-9 pt-6 pb-5 bg-white border-b border-[#173e32]/10 flex items-start justify-between gap-6 shrink-0">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#b98b70] font-semibold mb-1.5">
                  {activePkg.number} · {activePkg.badge} Package
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#173e32] leading-tight">
                  {activePkg.title}
                </h3>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="hidden sm:block text-right pr-4 border-r border-[#173e32]/12">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#6c706b]">
                    {activePkg.pricePrefix}
                  </span>
                  <span className="font-serif text-2xl text-[#173e32]">
                    {activePkg.price}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePkg(null)}
                  aria-label="Close package details"
                  className="w-10 h-10 rounded-full border border-[#173e32]/20 flex items-center justify-center text-[#173e32] hover:bg-[#173e32] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="px-6 sm:px-9 bg-white border-b border-[#173e32]/10 flex items-center gap-8 overflow-x-auto shrink-0">
              {DRAWER_TABS.map((tab) => {
                const isActive = drawerTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDrawerTab(tab.id)}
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

            <div className="flex-1 overflow-y-auto px-6 sm:px-9 py-7 sm:py-8">
              {drawerTab === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  <div className="md:col-span-5 space-y-5">
                    <div className="overflow-hidden rounded-xl aspect-[4/3] border border-[#173e32]/10">
                      <img
                        src={activePkg.image}
                        alt={activePkg.title}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    <dl className="divide-y divide-[#173e32]/12 border-y border-[#173e32]/12 text-xs">
                      <div className="py-3 flex items-start gap-3">
                        <Clock className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.18em] text-[#6c706b] mb-0.5">Duration</dt>
                          <dd className="text-[#173e32] font-medium">{activePkg.duration}</dd>
                        </div>
                      </div>
                      <div className="py-3 flex items-start gap-3">
                        <Utensils className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.18em] text-[#6c706b] mb-0.5">Dining</dt>
                          <dd className="text-[#173e32] font-medium">{activePkg.dining}</dd>
                        </div>
                      </div>
                      <div className="py-3 flex items-start gap-3">
                        <Users className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.18em] text-[#6c706b] mb-0.5">Best For</dt>
                          <dd className="text-[#173e32] font-medium">{activePkg.bestFor}</dd>
                        </div>
                      </div>
                      <div className="py-3 flex items-start gap-3">
                        <CreditCard className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.18em] text-[#6c706b] mb-0.5">Payments</dt>
                          <dd className="text-[#173e32] font-medium">UPI, Cards, Cash &amp; Bank Transfer</dd>
                        </div>
                      </div>
                    </dl>
                  </div>

                  <div className="md:col-span-7 space-y-5">
                    <div>
                      <h4 className="font-serif text-2xl font-normal text-[#173e32] mb-2.5">
                        About This Experience
                      </h4>
                      <p className="text-sm text-[#4c504b] leading-[1.75] mb-3">
                        {activePkg.overviewLead}
                      </p>
                      <p className="text-sm text-[#4c504b] leading-[1.75]">
                        {activePkg.overviewBody}
                      </p>
                    </div>

                    {activePkg.tariffTable && (
                      <div className="pt-4 border-t border-[#173e32]/12">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#b98b70] font-semibold mb-3">
                          Tariff Guide (Before Applicable GST)
                        </p>
                        <div className="overflow-x-auto rounded-lg border border-[#173e32]/12 bg-white">
                          <table className="w-full text-left text-xs border-collapse">
                            <thead>
                              <tr className="border-b border-[#173e32]/12 bg-[#f8f6ef] text-[10px] uppercase tracking-[0.14em] text-[#6c706b]">
                                <th className="py-2.5 px-3.5 font-medium">Category</th>
                                <th className="py-2.5 px-3 font-medium">Option</th>
                                <th className="py-2.5 px-3 font-medium">Weekday</th>
                                <th className="py-2.5 px-3.5 font-medium">Weekend</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#173e32]/10 text-[#173e32]">
                              {activePkg.tariffTable.map((row) => (
                                <tr key={row.category}>
                                  <td className="py-2.5 px-3.5 font-medium">{row.category}</td>
                                  <td className="py-2.5 px-3 text-[#4c504b]">{row.option}</td>
                                  <td className="py-2.5 px-3">{row.weekday}</td>
                                  <td className="py-2.5 px-3.5 font-medium">{row.weekend}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {drawerTab === 'inclusions' && (
                <div className="space-y-8 max-w-3xl">
                  <p className="text-sm text-[#4c504b] leading-[1.75]">
                    {activePkg.inclusionsLead}
                  </p>

                  <div className="divide-y divide-[#173e32]/12 border-y border-[#173e32]/12">
                    {activePkg.inclusionSections.map((sec) => (
                      <div key={sec.heading} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                        <h4 className="sm:col-span-4 text-xs uppercase tracking-[0.18em] text-[#173e32] font-semibold pt-0.5">
                          {sec.heading}
                        </h4>
                        <p className="sm:col-span-8 text-sm text-[#4c504b] leading-[1.7]">
                          {sec.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#b98b70] font-semibold mb-3">
                      Optional Add-Ons
                    </h4>
                    <div className="divide-y divide-[#173e32]/12 border-y border-[#173e32]/12 text-sm">
                      {activePkg.addOns.map((addon) => (
                        <div key={addon.item} className="py-3 flex items-center justify-between gap-4">
                          <span className="text-[#4c504b]">{addon.item}</span>
                          <span className="font-medium text-[#173e32] shrink-0">{addon.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {drawerTab === 'terms' && (
                <div className="space-y-6 max-w-3xl">
                  <div className="flex items-center gap-2 text-xs text-[#6c706b]">
                    <Calendar className="w-4 h-4 text-[#b98b70]" />
                    <span>Policies, payment terms &amp; house rules</span>
                  </div>

                  <div className="divide-y divide-[#173e32]/12 border-y border-[#173e32]/12">
                    {activePkg.termsSections.map((sec) => (
                      <div key={sec.heading} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                        <h4 className="sm:col-span-4 text-xs uppercase tracking-[0.18em] text-[#173e32] font-semibold pt-0.5">
                          {sec.heading}
                        </h4>
                        <p className="sm:col-span-8 text-sm text-[#4c504b] leading-[1.7]">
                          {sec.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 sm:px-9 py-4 bg-white border-t border-[#173e32]/10 flex flex-wrap items-center justify-between gap-4 shrink-0">
              <a
                href={`https://wa.me/917799910091?text=${encodeURIComponent(
                  activePkg.whatsappText
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#173e32] hover:text-[#b98b70] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#b98b70]" />
                <span>WhatsApp For {activePkg.title}</span>
              </a>

              <div className="flex items-center gap-3 ml-auto">
                <Link
                  to={activePkg.secondaryTo}
                  onClick={() => setActivePkg(null)}
                  className="rounded-sm border border-[#173e32]/25 px-4 py-2.5 text-xs font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
                >
                  {activePkg.secondaryLabel}
                </Link>
                <Link
                  to={activePkg.ctaTo}
                  state={activePkg.ctaState}
                  onClick={() => setActivePkg(null)}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#123127] transition-colors"
                >
                  <span>{activePkg.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}