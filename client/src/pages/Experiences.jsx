import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Gamepad2,
  Minus,
  Plus,
  Sparkles,
  Trees,
  Users,
  Waves,
} from 'lucide-react';
import poolImg from '../assets/pool.png';
import rainDanceImg from '../assets/rain-dance.png';
import indoorGamesImg from '../assets/indoor-games.png';
import lawnGamesImg from '../assets/lawn-games.png';
import longShotImg from '../assets/long shot.png';

const ACTIVITIES = [
  {
    title: 'Swimming Pool',
    description: 'Take a refreshing break and enjoy time in the water.',
    image: poolImg,
    Icon: Waves,
  },
  {
    title: 'Rain Dance',
    description: 'Add a little energy to the day with a lively rain dance.',
    image: rainDanceImg,
    Icon: Sparkles,
  },
  {
    title: 'Indoor Games',
    description: 'Friendly competition with a selection of indoor games.',
    image: indoorGamesImg,
    Icon: Gamepad2,
  },
  {
    title: 'Outdoor Games',
    description: 'Team games and movement in the open air.',
    image: lawnGamesImg,
    Icon: Users,
  },
  {
    title: 'Kids Zone',
    description: 'A space designed for younger visitors to enjoy.',
    image: null,
    placeholderLabel: 'Photo to be supplied',
    Icon: Trees,
  },
  {
    title: 'Open Leisure Spaces',
    description: 'Enjoy the open surroundings at your own pace.',
    image: longShotImg,
    Icon: Trees,
  },
  {
    title: 'Bonfire',
    description: 'End the day together around a warm evening fire.',
    Icon: Trees,
  },
];

const HIGHLIGHTS = [
  {
    eyebrow: 'WATER & LEISURE',
    title: 'Swimming pool',
    description: 'Cool off, float a while and let the afternoon slow down.',
    image: poolImg,
    reverse: false,
  },
  {
    eyebrow: 'PLAY TOGETHER',
    title: 'Indoor & outdoor games',
    description:
      'From carrom and foosball to cricket and badminton — something for every group.',
    image: lawnGamesImg,
    reverse: true,
  },
  {
    eyebrow: 'PURE ENERGY',
    title: 'Rain dance',
    description:
      'Music, water and good company — the moment everyone remembers.',
    image: rainDanceImg,
    reverse: false,
  },
];

const FAQS = [
  {
    question: 'What are the day outing timings?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'What is included in the school outing package?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'What is included in the college outing package?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'Are group bookings available?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'Is advance booking required?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'Are swimming pool facilities included?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
  {
    question: 'Can we arrange a customised group outing?',
    answer: 'Answer to be confirmed by the SRIPADA operations team before launch.',
  },
];

export default function Experiences() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <main className="w-full bg-[#f8f6ef] text-[#173e32]">
      {/* Section 1: Day Outing Hero Banner */}
      <section className="relative min-h-[100svh] w-full overflow-hidden flex items-end">
        <img
          src={poolImg}
          alt="Guests relaxing by the swimming pool at Sripada Resort"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/15"
        />

        <div className="relative z-10 w-full px-[4.5%] max-[900px]:px-[5%] pb-14 md:pb-16 pt-32 text-white">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-white/80 mb-3 flex items-center gap-2 font-light"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white">Day Outing</span>
          </nav>

          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-white/85 mb-2">
            DAY OUTING
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-[62px] font-normal leading-[1.08] tracking-tight mb-3">
            Day outing at SRIPADA
          </h1>

          <p className="text-sm sm:text-[15px] text-white/90 max-w-xl font-light mb-7">
            A day filled with activities, good food and time together.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-white px-6 py-3 text-xs font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
            >
              Enquire Now
            </Link>

            <Link
              to="/packages"
              className="inline-flex items-center justify-center rounded-sm border border-white/75 px-6 py-3 text-xs font-medium text-white hover:bg-white/10 transition-colors"
            >
              View group packages
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Activities 3x2 Grid ("Make the most of your day") */}
      <section className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              ACTIVITIES
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal text-[#173e32] mb-2.5">
              Make the most of your day
            </h2>
            <p className="text-sm text-[#4c504b]">
              Explore activities for different ages and interests.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACTIVITIES.map(
              ({ title, description, image, placeholderLabel, Icon }) => (
                <article
                  key={title}
                  className="group relative aspect-[3/3.3] w-full overflow-hidden rounded-lg bg-[#173e32] shadow-sm"
                >
                  {image ? (
                    <>
                      <img
                        src={image}
                        alt={title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                      />
                    </>
                  ) : (
                    <div className="absolute top-4 left-4">
                      <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[10px] text-white/80">
                        {placeholderLabel}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <Icon className="w-5 h-5 text-white/90 mb-2 stroke-[1.6]" />
                    <h3 className="font-serif text-2xl font-normal mb-1">
                      {title}
                    </h3>
                    <p className="text-xs text-white/80 leading-relaxed">
                      {description}
                    </p>
                  </div>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      {/* Section 3: Highlights Alternating Rows ("A little of everything") */}
      <section className="py-16 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              HIGHLIGHTS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal text-[#173e32]">
              A little of everything
            </h2>
          </div>

          <div className="space-y-16 md:space-y-24">
            {HIGHLIGHTS.map(
              ({ eyebrow, title, description, image, reverse }) => (
                <div
                  key={title}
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
              <span>Plan Your Day Out</span>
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

      {/* Section 5: Bottom CTA Band */}
      <section className="relative w-full overflow-hidden flex items-center justify-center text-center px-6 py-24 md:py-32">
        <img
          src={rainDanceImg}
          alt="Guests enjoying rain dance at Sripada Resorts"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 max-w-2xl mx-auto text-white">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-white/85 mb-3">
            YOUR DAY OUT
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-[56px] font-normal leading-[1.1] mb-4">
            A day worth remembering.
          </h2>

          <p className="text-sm sm:text-[15px] text-white/85 font-light mb-8">
            Bring your family, friends or group — we&apos;ll help you plan it.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-white px-7 py-3 text-xs sm:text-sm font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
            >
              Enquire Now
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