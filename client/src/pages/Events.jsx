import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  LayoutGrid,
  MessageCircle,
  Mic,
  Minus,
  Plus,
  Sofa,
  Users,
  Utensils,
  Wand2,
} from 'lucide-react';
import weddingImg from '../assets/wedding.png';
import haldiImg from '../assets/haldi.png';
import birthdayImg from '../assets/birthday.png';
import bornfireImg from '../assets/bornfire.png';
import diningImg from '../assets/dining.png';
import poolImg from '../assets/pool.png';
import lawnGamesImg from '../assets/lawn-games.png';
import boardroomImg from '../assets/boardroom.png';
import indoorGamesImg from '../assets/indoor-games.png';

const FILTER_GROUPS = [
  { id: 'all', label: 'All Occasions' },
  { id: 'weddings', label: 'Weddings & Rituals' },
  { id: 'celebrations', label: 'Parties & Family' },
  { id: 'corporate', label: 'Corporate & MICE' },
];

const EVENT_CATEGORIES = [
  {
    id: 'weddings',
    group: 'weddings',
    eyebrow: 'WEDDING & CEREMONIES',
    title: 'Weddings',
    venue: 'Open Lawn · Up to 500 seated',
    setting: 'In-house catering · Optional room blocks',
    description:
      'Open lawns and welcoming spaces designed for intimate ceremonies and grand family celebrations alike—with discounted cottage blocks for staying guests.',
    image: weddingImg,
    reverse: false,
  },
  {
    id: 'haldi',
    group: 'weddings',
    eyebrow: 'PRE-WEDDING RITUAL',
    title: 'Haldi Ceremonies',
    venue: 'Open Lawn or Poolside',
    setting: 'Morning sunlight · Custom decor',
    description:
      'Sunlit outdoor settings filled with colour, florals and joyful rituals surrounded by close family.',
    image: haldiImg,
    reverse: true,
  },
  {
    id: 'sangeet',
    group: 'weddings',
    eyebrow: 'EVENING CELEBRATION',
    title: 'Sangeet & Traditional Functions',
    venue: 'Open Lawn · Function Hall',
    setting: 'Music till 10:00 PM · Traditional feasts',
    description:
      'Evening music, traditional feasts and vibrant gatherings under open skies and warm lighting.',
    image: diningImg,
    reverse: false,
  },
  {
    id: 'receptions',
    group: 'weddings',
    eyebrow: 'EVENING RECEPTION',
    title: 'Receptions',
    venue: 'Open Lawn · Up to 500 seated',
    setting: 'Custom stage & lighting · In-house dining',
    description:
      'Elegant evening setups with spacious seating, warm lighting and seamless guest hospitality.',
    image: weddingImg,
    reverse: true,
  },
  {
    id: 'anniversaries',
    group: 'celebrations',
    eyebrow: 'MILESTONE',
    title: 'Anniversaries',
    venue: 'Function Hall · 100–200 guests',
    setting: 'Personalised decor · Evening dining',
    description:
      'Celebrate milestones together with relaxed dining, scenic backdrops and personalised arrangements.',
    image: poolImg,
    reverse: false,
  },
  {
    id: 'birthdays',
    group: 'celebrations',
    eyebrow: 'FAMILY CELEBRATION',
    title: 'Birthday Parties',
    venue: 'Open Lawn · Function Hall',
    setting: 'Games & kids zone · Custom menu',
    description:
      'Lively celebrations for all ages with open lawns, games, dining and space to enjoy together.',
    image: lawnGamesImg,
    reverse: true,
  },
  {
    id: 'private-parties',
    group: 'celebrations',
    eyebrow: 'SOCIAL GATHERING',
    title: 'Private Parties',
    venue: 'Poolside · Open Lawn',
    setting: 'Optional bonfire · Curated hospitality',
    description:
      'Host friends and close groups with music, poolside leisure, evening bonfire setups and curated hospitality.',
    image: bornfireImg,
    reverse: false,
  },
  {
    id: 'retirement',
    group: 'celebrations',
    eyebrow: 'MILESTONE',
    title: 'Retirement Celebrations',
    venue: 'Function Hall · 100–200 guests',
    setting: 'Unhurried dining · Warm seating',
    description:
      'Honour years of dedication with a warm, unhurried gathering for colleagues, friends and family.',
    image: diningImg,
    reverse: true,
  },
  {
    id: 'family-get-togethers',
    group: 'celebrations',
    eyebrow: 'REUNION',
    title: 'Family Get-Togethers',
    venue: 'Open Lawn · Cottage Blocks',
    setting: 'All-day leisure · Shared meals',
    description:
      'Bring generations together for a full day of conversations, shared meals and outdoor recreation.',
    image: birthdayImg,
    reverse: false,
  },
  {
    id: 'boardroom-meetings',
    group: 'corporate',
    eyebrow: 'CORPORATE',
    title: 'Boardroom Meetings',
    venue: 'Corporate Setup · U-Shape / Theater',
    setting: 'Projector, mic, Wi-Fi & whiteboard',
    description:
      'Focused, quiet meeting spaces away from city distractions—equipped with full AV readiness, welcome drinks, tea and snacks.',
    image: boardroomImg,
    reverse: true,
  },
  {
    id: 'corporate-mice',
    group: 'corporate',
    eyebrow: 'TEAM OFFSITES',
    title: 'Corporate Gatherings & MICE',
    venue: 'Function Hall · Open Lawn',
    setting: 'Per-plate catering · GST invoicing',
    description:
      'Team offsites, conferences and leadership retreats combining productive sessions with resort leisure and games.',
    image: indoorGamesImg,
    reverse: false,
  },
];

const EVENT_SERVICES = [
  { label: 'In-House Catering', Icon: Utensils },
  { label: 'Open Lawn (500) & Hall (100–200)', Icon: LayoutGrid },
  { label: 'Seating Arrangements', Icon: Sofa },
  { label: 'Event Coordination', Icon: Users },
  { label: 'Audio, Mic & AV Setup', Icon: Mic },
  { label: 'Decor & Custom Layouts', Icon: Wand2 },
];

const FAQS = [
  {
    question: 'What venues and guest capacities are available at SRIPADA?',
    answer:
      'We have two dedicated spaces: our Open Lawn accommodating up to 500 seated guests for weddings and large celebrations, and our indoor Function Hall accommodating 100–200 guests.',
  },
  {
    question: 'Is catering in-house or are outside caterers allowed?',
    answer:
      'All event catering is handled in-house to ensure consistent quality and smooth service—outside caterers are not permitted.',
  },
  {
    question: 'How are decor, DJ, and photography arranged?',
    answer:
      'Decor, DJ, and photography plans are discussed and finalized directly with our team to match your occasion and schedule.',
  },
  {
    question: 'What are the music and quiet-hour timings?',
    answer:
      'Standard quiet hours begin at 10:00 PM. For major night events, optional extended timings can be discussed and approved in advance with management.',
  },
  {
    question: 'Are accommodation discounts available with events?',
    answer:
      'Yes—we offer special room-block discounts whenever you book event venues and overnight cottages together.',
  },
  {
    question: 'Can corporate meetings and offsites be arranged?',
    answer:
      'Yes. We offer a U-shape/theater meeting setup with projector, screen, microphone, speakers, Wi-Fi and whiteboard, quoted per plate with GST invoicing available.',
  },
  {
    question: 'How do I receive a custom quotation?',
    answer:
      'All event venues and corporate packages are custom-quoted based on date, guest count, venue choice and catering spread. Use Plan Your Event or message us on WhatsApp.',
  },
];

export default function Events() {
  const [activeGroup, setActiveGroup] = useState('all');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const visibleEvents =
    activeGroup === 'all'
      ? EVENT_CATEGORIES
      : EVENT_CATEGORIES.filter((item) => item.group === activeGroup);

  return (
    <main className="w-full bg-[#f8f6ef] text-[#173e32]">
      {/* Section 1: Events Hero Banner */}
      <section className="relative min-h-[100svh] w-full overflow-hidden flex items-end">
        <img
          src={weddingImg}
          alt="Outdoor wedding celebration setup at Sripada Resorts"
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
            <span className="text-white">Events</span>
          </nav>

          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-[#e5be9e] mb-2">
            CELEBRATIONS &amp; GATHERINGS
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-[62px] font-normal leading-[1.08] tracking-tight mb-3">
            A Life Beautifully Celebrated.
          </h1>

          <p className="text-sm sm:text-[15px] text-white/90 max-w-xl font-light mb-7">
            Open Lawn for up to 500 seated · Function Hall for 100–200 guests near Narasimha Konda.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              to="/contact"
              state={{ topic: 'Events & Celebrations', source: 'events-hero' }}
              className="inline-flex items-center justify-center rounded-sm bg-white px-6 py-3 text-xs font-semibold text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
            >
              Plan Your Event
            </Link>

            <a
              href="https://wa.me/917799910091?text=Hi%20SRIPADA%20Resorts%2C%20I%20would%20like%20to%20enquire%20about%20hosting%20an%20event."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/75 px-6 py-3 text-xs font-medium text-white hover:bg-white/10 transition-colors"
            >
              <span>Chat On WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Upgraded Editorial Occasions Showcase */}
      <section className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#b98b70] font-semibold mb-2">
              OCCASIONS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal text-[#173e32] mb-2.5">
              Every Occasion Has Its Place
            </h2>
            <p className="text-sm text-[#4c504b]">
              From intimate milestones to grand weddings and corporate offsites—hosted with warmth across 2 serene acres.
            </p>
          </div>

          {/* Clean 4-Tab Filter Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pb-12 mb-12 border-b border-[#173e32]/12">
            {FILTER_GROUPS.map((group) => {
              const isActive = activeGroup === group.id;
              const count =
                group.id === 'all'
                  ? EVENT_CATEGORIES.length
                  : EVENT_CATEGORIES.filter((e) => e.group === group.id).length;

              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroup(group.id)}
                  className={`rounded-full px-5 py-2 text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#173e32] text-[#f8f6ef] shadow-xs'
                      : 'bg-white border border-[#173e32]/15 text-[#4c504b] hover:border-[#173e32] hover:text-[#173e32]'
                  }`}
                >
                  {group.label}
                  <span
                    className={`ml-1.5 text-[10px] tabular-nums ${
                      isActive ? 'text-[#d4a98c]' : 'text-[#8C7A6B]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Upgraded Alternating Editorial Rows */}
          <div className="divide-y divide-[#173e32]/12">
            {visibleEvents.map((item, idx) => {
              const isReversed = idx % 2 === 1;
              const whatsappMsg = `Hi SRIPADA Resorts, I would like a quote for ${item.title} (${item.venue}).`;

              return (
                <article
                  key={item.id}
                  className="py-12 first:pt-2 last:pb-2 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center group"
                >
                  {/* Image Column */}
                  <div
                    className={`md:col-span-6 ${
                      isReversed ? 'md:order-2' : ''
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-2xl aspect-[16/11] bg-[#173e32]/10 shadow-sm border border-[#173e32]/10">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 rounded-full bg-[#173e32]/90 backdrop-blur-xs px-3 py-1 text-[10px] tracking-[0.16em] text-[#f8f6ef] font-medium tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`md:col-span-6 ${
                      isReversed ? 'md:order-1 md:pr-4' : 'md:pl-4'
                    }`}
                  >
                    <p className="text-[10px] uppercase tracking-[0.26em] text-[#b98b70] font-semibold mb-2">
                      {item.eyebrow}
                    </p>

                    <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#173e32] leading-tight mb-3">
                      {item.title}
                    </h3>

                    {/* Venue & Setting Meta Line */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-[#173e32]/85 pb-4 mb-4 border-b border-[#173e32]/12">
                      <span>{item.venue}</span>
                      <span className="text-[#b98b70]">·</span>
                      <span className="text-[#6c706b] font-normal">
                        {item.setting}
                      </span>
                    </div>

                    <p className="text-sm text-[#4c504b] leading-[1.75] mb-6 max-w-lg">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        to="/contact"
                        state={{
                          topic: item.title,
                          source: 'events-occasions',
                        }}
                        className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#123127] transition-colors"
                      >
                        <span>Enquire Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <a
                        href={`https://wa.me/917799910091?text=${encodeURIComponent(
                          whatsappMsg
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4c504b] hover:text-[#173e32] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#b98b70]" />
                        <span>WhatsApp Quote</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Event Services Dark Green Band */}
      <section className="bg-[#173e32] text-white py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#d4a98c] font-semibold mb-2.5">
            EVENT SERVICES
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-normal mb-2.5">
            The Details That Bring It Together
          </h2>
          <p className="text-sm text-white/80 font-light mb-12">
            Every venue setup is shaped around your guest count and schedule.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {EVENT_SERVICES.map(({ label, Icon }) => (
              <div
                key={label}
                className="rounded-xl border border-white/15 bg-white/[0.03] px-4 py-8 flex flex-col items-center justify-center text-center transition-colors hover:border-[#d4a98c]/70 hover:bg-white/[0.07]"
              >
                <Icon className="w-6 h-6 text-[#d4a98c] stroke-[1.5] mb-3.5" />
                <p className="text-xs font-medium text-white/95 leading-snug">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Frequently Asked Questions Accordion */}
      <section className="bg-[#eae2d3] py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
              GOOD TO KNOW
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal leading-[1.12] text-[#173e32] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#4c504b] leading-relaxed mb-6 max-w-xs">
              Can&apos;t find what you need? Our events team is happy to help.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-5 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors group"
            >
              <span>Plan Your Event</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#173e32]/15 border-b border-[#173e32]/15">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question} className="py-5">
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

      {/* Section 5: Bottom CTA Band */}
      <section className="relative w-full overflow-hidden flex items-center justify-center text-center px-6 py-24 md:py-32">
        <img
          src={haldiImg}
          alt="Haldi celebration at Sripada Resorts"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 max-w-2xl mx-auto text-white">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#e5be9e] mb-3">
            LET&apos;S PLAN IT TOGETHER
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-[56px] font-normal leading-[1.1] mb-4">
            Your Celebration, Your Way.
          </h2>

          <p className="text-sm sm:text-[15px] text-white/85 font-light mb-8">
            Share your date and guest count — our team will help you shape the occasion.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-white px-7 py-3 text-xs sm:text-sm font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
            >
              Plan Your Event
            </Link>

            <a
              href="tel:+917799910091"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/75 px-6 py-3 text-xs sm:text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              <span>Call Us</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}