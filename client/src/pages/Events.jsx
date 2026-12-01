import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  LayoutGrid,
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

const EVENT_CATEGORIES = [
  {
    id: 'weddings',
    eyebrow: 'OCCASION',
    title: 'Weddings',
    description:
      'Open lawns and welcoming spaces designed for intimate ceremonies and grand family celebrations alike.',
    image: weddingImg,
    reverse: false,
  },
  {
    id: 'haldi',
    eyebrow: 'OCCASION',
    title: 'Haldi Ceremonies',
    description:
      'Sunlit outdoor settings filled with colour, florals and joyful rituals surrounded by close family.',
    image: haldiImg,
    reverse: true,
  },
  {
    id: 'sangeet',
    eyebrow: 'OCCASION',
    title: 'Sangeet & Traditional Functions',
    description:
      'Evening music, traditional feasts and vibrant gatherings under open skies and warm lighting.',
    image: diningImg,
    reverse: false,
  },
  {
    id: 'anniversaries',
    eyebrow: 'OCCASION',
    title: 'Anniversaries',
    description:
      'Celebrate milestones together with relaxed dining, scenic backdrops and personalised arrangements.',
    image: poolImg,
    reverse: true,
  },
  {
    id: 'birthdays',
    eyebrow: 'OCCASION',
    title: 'Birthday Parties',
    description:
      'Lively celebrations for all ages with open lawns, games, dining and space to enjoy together.',
    image: lawnGamesImg,
    reverse: false,
  },
  {
    id: 'private-parties',
    eyebrow: 'OCCASION',
    title: 'Private Parties',
    description:
      'Host friends and close groups with music, poolside leisure and curated hospitality.',
    image: birthdayImg,
    reverse: true,
  },
  {
    id: 'receptions',
    eyebrow: 'OCCASION',
    title: 'Receptions',
    description:
      'Elegant evening setups with spacious seating, warm lighting and seamless guest hospitality.',
    image: weddingImg,
    reverse: false,
  },
  {
    id: 'retirement',
    eyebrow: 'OCCASION',
    title: 'Retirement Celebrations',
    description:
      'Honour years of dedication with a warm, unhurried gathering for colleagues, friends and family.',
    image: diningImg,
    reverse: true,
  },
  {
    id: 'family-get-togethers',
    eyebrow: 'OCCASION',
    title: 'Family Get-Togethers',
    description:
      'Bring generations together for a full day of conversations, shared meals and outdoor recreation.',
    image: lawnGamesImg,
    reverse: false,
  },
  {
    id: 'boardroom-meetings',
    eyebrow: 'OCCASION',
    title: 'Boardroom Meetings',
    description:
      'Focused, quiet meeting spaces away from city distractions, supported by attentive hospitality.',
    image: boardroomImg,
    reverse: true,
  },
  {
    id: 'corporate-mice',
    eyebrow: 'OCCASION',
    title: 'Corporate Gatherings & MICE',
    description:
      'Team offsites, conferences and leadership retreats combining productive sessions with resort leisure.',
    image: indoorGamesImg,
    reverse: false,
  },
];

const EVENT_SERVICES = [
  {
    label: 'Catering',
    Icon: Utensils,
  },
  {
    label: 'Event space arrangement',
    Icon: LayoutGrid,
  },
  {
    label: 'Seating arrangements',
    Icon: Sofa,
  },
  {
    label: 'Basic event coordination',
    Icon: Users,
  },
  {
    label: 'Audio & microphone',
    Icon: Mic,
  },
  {
    label: 'Custom event setup',
    Icon: Wand2,
  },
];

const FAQS = [
  {
    question: 'What types of events can be hosted at SRIPADA?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'Is advance booking required?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'Can I visit the venue before booking?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'Is catering available?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'Can the event setup be customised?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'Are accommodation options available for guests?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'Can corporate meetings be arranged?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'How can I receive a quotation?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
];

export default function Events() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? -1 : index));
  };

  const visibleEvents =
    activeFilter === 'all'
      ? EVENT_CATEGORIES
      : EVENT_CATEGORIES.filter((item) => item.id === activeFilter);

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

          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-white/85 mb-2">
            CELEBRATIONS &amp; GATHERINGS
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-[62px] font-normal leading-[1.08] tracking-tight mb-3">
            A life beautifully celebrated.
          </h1>

          <p className="text-sm sm:text-[15px] text-white/90 max-w-xl font-light mb-7">
            Bring your people together for occasions worth remembering.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-white px-6 py-3 text-xs font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
            >
              Plan Your Event
            </Link>

            <a
              href="https://wa.me/917799910091"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/75 px-6 py-3 text-xs font-medium text-white hover:bg-white/10 transition-colors"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Event Categories ("Every occasion has its place") */}
      <section className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              OCCASIONS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-normal text-[#173e32] mb-2.5">
              Every occasion has its place
            </h2>
            <p className="text-sm text-[#4c504b]">
              From intimate milestones to corporate gatherings — hosted with warmth and care.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`rounded-full px-3.5 py-1.5 text-[11px] transition-colors cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-[#173e32] text-white font-medium'
                  : 'border border-[#173e32]/20 text-[#4c504b] hover:border-[#173e32] hover:text-[#173e32]'
              }`}
            >
              All Occasions
            </button>

            {EVENT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveFilter(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-[11px] transition-colors cursor-pointer ${
                  activeFilter === cat.id
                    ? 'bg-[#173e32] text-white font-medium'
                    : 'border border-[#173e32]/20 text-[#4c504b] hover:border-[#173e32] hover:text-[#173e32]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Alternating Rows */}
          <div className="space-y-16 md:space-y-24">
            {visibleEvents.map(
              ({ id, eyebrow, title, description, image, reverse }) => (
                <div
                  key={id}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-center"
                >
                  {/* Image Column */}
                  <div className={reverse ? 'md:order-2' : ''}>
                    <img
                      src={image}
                      alt={title}
                      className="w-full aspect-[4/3] object-cover rounded-lg shadow-sm"
                    />
                  </div>

                  {/* Text Column */}
                  <div className={reverse ? 'md:order-1' : ''}>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
                      {eyebrow}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#173e32] mb-3">
                      {title}
                    </h3>
                    <p className="text-sm text-[#4c504b] leading-relaxed mb-5 max-w-md">
                      {description}
                    </p>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#173e32] hover:text-[#2b5e4e] transition-colors group"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Section 3: Event Services Dark Green Band ("The details that bring it together") */}
      <section className="bg-[#173e32] text-white py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
            EVENT SERVICES
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-normal mb-2.5">
            The details that bring it together
          </h2>
          <p className="text-sm text-white/80 font-light mb-12">
            Services are confirmed with you during your enquiry.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
            {EVENT_SERVICES.map(({ label, Icon }) => (
              <div
                key={label}
                className="rounded-lg border border-white/15 bg-white/[0.02] px-4 py-8 flex flex-col items-center justify-center text-center transition-colors hover:border-[#b98b70]/60 hover:bg-white/[0.05]"
              >
                <Icon className="w-6 h-6 text-[#b98b70] stroke-[1.5] mb-3.5" />
                <p className="text-xs font-medium text-white/95 leading-snug">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-white/60">
            Shown only where confirmed by the property team.
          </p>
        </div>
      </section>

      {/* Section 4: Frequently Asked Questions Accordion */}
      <section className="bg-[#eae2d3] py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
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
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-5 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors group"
            >
              <span>Plan Your Event</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-8 divide-y divide-[#173e32]/15 border-b border-[#173e32]/15">
            {FAQS.map((faq, index) => {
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

      {/* Section 5: Bottom CTA Band ("Your celebration, your way.") */}
      <section className="relative w-full overflow-hidden flex items-center justify-center text-center px-6 py-24 md:py-32">
        <img
          src={haldiImg}
          alt="Haldi celebration at Sripada Resorts"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 max-w-2xl mx-auto text-white">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-white/85 mb-3">
            LET&apos;S PLAN IT TOGETHER
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-[56px] font-normal leading-[1.1] mb-4">
            Your celebration, your way.
          </h2>

          <p className="text-sm sm:text-[15px] text-white/85 font-light mb-8">
            Share your date and guest count — our team will help you shape the
            occasion.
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
              <span>Call us</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}