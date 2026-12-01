import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Minus, Plus } from 'lucide-react';
import lawnGamesImg from '../assets/lawn-games.png';
import roomPremiumImg from '../assets/room-premium.png';
import poolImg from '../assets/pool.png';
import weddingImg from '../assets/wedding.png';
import boardroomImg from '../assets/boardroom.png';
import longShotImg from '../assets/long shot.png';

const PACKAGE_CARDS = [
  {
    badge: 'Stay',
    title: 'Family Getaway',
    description:
      'Take a break from routine and enjoy time together with a comfortable stay.',
    highlights: ['Accommodation', 'Family time', 'Selected recreation'],
    ctaLabel: 'Explore Family Getaway',
    ctaTo: '/stay',
    image: roomPremiumImg,
  },
  {
    badge: 'Day Outing',
    title: 'Day Outing',
    description:
      'Spend a day enjoying activities, food and recreation with your group.',
    highlights: [
      'Welcome drink & lunch',
      'Evening snacks',
      'Selected activities',
    ],
    ctaLabel: 'Explore Day Outing',
    ctaTo: '/day-outing',
    image: poolImg,
  },
  {
    badge: 'Events',
    title: 'Events',
    description:
      'Find a setting for your next celebration, gathering or special occasion.',
    highlights: ['Event space', 'Function enquiries', 'Catering enquiry'],
    ctaLabel: 'Explore Events',
    ctaTo: '/events',
    image: weddingImg,
  },
  {
    badge: 'Corporate',
    title: 'Corporate',
    description:
      'Bring colleagues together for meetings, group activities and gatherings.',
    highlights: [
      'Meeting enquiries',
      'Group outings',
      'Corporate arrangements',
    ],
    ctaLabel: 'Corporate Enquiry',
    ctaTo: '/contact',
    image: boardroomImg,
  },
];

const FAQS = [
  {
    question: 'Which packages are currently available?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'Can I customise a package?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'Are group bookings available?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'Do packages include meals?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'How can I enquire about package rates?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'Is advance booking required?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
];

export default function Packages() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <main className="w-full bg-[#f8f6ef] text-[#173e32]">
      {/* Section 1: Packages Hero Banner */}
      <section className="relative min-h-[100svh] w-full overflow-hidden flex items-end">
        <img
          src={lawnGamesImg}
          alt="Families playing cricket and badminton on the lawn at Sripada Resorts"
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
            <span className="text-white">Packages</span>
          </nav>

          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-white/85 mb-2">
            PACKAGES
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-[62px] font-normal leading-[1.08] tracking-tight mb-3 max-w-2xl">
            Experiences designed around you.
          </h1>

          <p className="text-sm sm:text-[15px] text-white/90 max-w-xl font-light mb-7">
            Choose an experience that fits your plans.
          </p>

          <div>
            <a
              href="#package-categories"
              className="inline-flex items-center justify-center rounded-sm bg-white px-6 py-3 text-xs font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
            >
              Find your experience
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Package Categories 4-Column Grid ("Find your experience") */}
      <section
        id="package-categories"
        className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%] scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              PACKAGES
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-normal text-[#173e32]">
              Find your experience
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PACKAGE_CARDS.map(
              ({ badge, title, description, highlights, ctaLabel, ctaTo, image }) => (
                <article
                  key={title}
                  className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-xs border border-[#173e32]/8 transition-shadow hover:shadow-md"
                >
                  {/* Card Top Image + Pill Badge */}
                  <div className="relative aspect-[4/3.6] w-full overflow-hidden">
                    <img
                      src={image}
                      alt={title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-black/30 backdrop-blur-xs px-3 py-1 text-[10px] font-medium text-white">
                      {badge}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-serif text-2xl font-normal text-[#173e32] mb-2.5">
                        {title}
                      </h3>

                      <p className="text-xs text-[#4c504b] leading-relaxed mb-5">
                        {description}
                      </p>

                      <ul className="space-y-2 mb-7">
                        {highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-xs text-[#173e32]/90"
                          >
                            <Check className="w-3.5 h-3.5 text-[#b98b70] shrink-0 stroke-[2]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <Link
                        to={ctaTo}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#173e32] hover:text-[#2b5e4e] transition-colors"
                      >
                        <span>{ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            )}
          </div>

          <p className="text-center text-[11px] text-[#8C7A6B] max-w-xl mx-auto mt-10 leading-relaxed">
            Family Getaway rates will be added once the latest rate card is
            approved. Events and Corporate remain enquiry-based.
          </p>
        </div>
      </section>

      {/* Section 3: Frequently Asked Questions Accordion */}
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
              className="inline-flex items-center justify-center rounded-sm bg-[#173e32] px-6 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors"
            >
              Contact Us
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

      {/* Section 4: Bottom CTA Band ("Not sure which experience fits?") */}
      <section className="relative w-full overflow-hidden flex items-center justify-center text-center px-6 py-24 md:py-32">
        <img
          src={longShotImg}
          alt="Aerial view of Sripada Resorts cottages and swimming pool"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 max-w-2xl mx-auto text-white">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-white/85 mb-3">
            TAILOR-MADE
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-[56px] font-normal leading-[1.1] mb-4">
            Not sure which experience fits?
          </h2>

          <p className="text-sm sm:text-[15px] text-white/85 font-light mb-8">
            Tell us what you&apos;re planning and we&apos;ll help shape the
            right experience.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-white px-7 py-3 text-xs sm:text-sm font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
            >
              Talk to Us
            </Link>

            <a
              href="https://wa.me/917799910091"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/75 px-6 py-3 text-xs sm:text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}