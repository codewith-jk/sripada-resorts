import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Flame,
  Gamepad2,
  MessageCircle,
  Minus,
  Plus,
  Sparkles,
  Trees,
  Users,
  Utensils,
  Waves,
} from 'lucide-react';
import poolImg from '../assets/pool.png';
import rainDanceImg from '../assets/rain-dance.png';
import indoorGamesImg from '../assets/indoor-games.png';
import lawnGamesImg from '../assets/lawn-games.png';
import kidsPlayImg from '../assets/kids play.png';
import bornfireImg from '../assets/bornfire.png';
import longShotImg from '../assets/long shot.png';

const DAY_TIMELINE = [
  {
    time: '09:30 AM',
    title: 'Arrival & Welcome Drink',
    description:
      'Step off the highway into 2 green acres near Narasimha Konda. Check in at the reception and unwind with a chilled welcome drink on arrival.',
    tag: 'Included',
    image: longShotImg,
  },
  {
    time: '10:30 AM',
    title: 'Pool & Lawn Leisure',
    description:
      'Ease into the day with a morning swim, poolside lounging, or friendly matches of cricket, badminton and pickleball across the open lawn.',
    tag: 'Pool till 6:30 PM',
    image: poolImg,
  },
  {
    time: '01:00 PM',
    title: 'Lunch at the Restaurant',
    description:
      'Recharge over freshly prepared vegetarian and non-vegetarian dishes at our restaurant—includes ₹300 dining bonus per adult pass and ₹200 per child pass (any excess is billed separately).',
    tag: 'Bonus credit',
    image: lawnGamesImg,
  },
  {
    time: '02:30 PM',
    title: 'Rain Dance & Games',
    description:
      'Kick up the energy with scheduled rain dance sessions (2:30–4:00 PM), indoor games, and open access to the kids play zone.',
    tag: 'Scheduled',
    image: rainDanceImg,
  },
  {
    time: '05:00 PM',
    title: 'Evening Snacks & Wrap-Up',
    description:
      'Slow down with freshly prepared evening snacks before departure at 6:30 PM—or extend into the dusk with an optional bonfire setup.',
    tag: 'Snacks included',
    image: bornfireImg,
  },
];

const ACTIVITIES = [
  {
    title: 'Swimming Pool',
    timing: '7:00 AM – 6:30 PM',
    description: 'Unhurried laps, poolside loungers, and palm-shaded calm.',
    image: poolImg,
    Icon: Waves,
    span: 'lg:col-span-7 aspect-[16/10]',
  },
  {
    title: 'Rain Dance',
    timing: '2:30 PM – 4:00 PM',
    description: 'Music, mist, and afternoon energy when crowd conditions align.',
    image: rainDanceImg,
    Icon: Sparkles,
    span: 'lg:col-span-5 aspect-[4/3] lg:aspect-auto',
  },
  {
    title: 'Indoor Games',
    timing: 'All Day',
    description: 'Carrom, chess, foosball, board games and PlayStation.',
    image: indoorGamesImg,
    Icon: Gamepad2,
    span: 'lg:col-span-4 aspect-[4/3.5]',
  },
  {
    title: 'Outdoor Lawn Games',
    timing: 'All Day',
    description: 'Cricket, badminton, pickleball and cycling on open greens.',
    image: lawnGamesImg,
    Icon: Users,
    span: 'lg:col-span-4 aspect-[4/3.5]',
  },
  {
    title: 'Kids Play Zone',
    timing: 'All Day',
    description: 'A safe, cheerful outdoor corner built for younger guests.',
    image: kidsPlayImg,
    Icon: Trees,
    span: 'lg:col-span-4 aspect-[4/3.5]',
  },
  {
    title: 'Evening Bonfire',
    timing: 'Optional Add-On',
    description: 'Gather around a warm fire at dusk for music, stories and photos.',
    image: bornfireImg,
    Icon: Flame,
    span: 'lg:col-span-12 aspect-[16/9] lg:aspect-[21/7]',
  },
];

const FAQS = [
  {
    question: 'What are the day outing timings?',
    answer:
      'Day outings run from 9:30 AM to 6:30 PM so your group can enjoy the lawns, pool and evening snacks without booking an overnight stay.',
  },
  {
    question: 'What is included in the day outing pass and restaurant bonus?',
    answer:
      'Your pass includes a welcome drink, evening snacks, and access to the pool, indoor/outdoor games and kids zone. Adult passes (₹1,000) include a ₹300 restaurant bonus and child passes (₹700, 6–11 yrs) include a ₹200 bonus to spend on anything at the restaurant; if your bill exceeds the bonus, you simply pay the extra amount.',
  },
  {
    question: 'What is the pricing for adults, young kids, children and groups?',
    answer:
      'Ages 0–6: Free entry. Single adult (12+ yrs): ₹1,000 (includes ₹300 restaurant bonus; every 4 adults unlock the ₹3,000 bundle). Single child (6–11 yrs): ₹700 (includes ₹200 restaurant bonus). School, college and large group outings receive custom quotes directly from management.',
  },
  {
    question: 'Is advance booking required?',
    answer:
      'Yes—especially for weekends, holidays and group outings. UPI, cards, cash and bank transfer are accepted.',
  },
  {
    question: 'Are swimming pool and rain dance facilities included?',
    answer:
      'Pool access is available during designated daytime hours (proper swimwear required). Rain dance runs in scheduled afternoon sessions (2:30 PM – 4:00 PM) subject to crowd and weather.',
  },
  {
    question: 'Can we add a bonfire or custom group menu?',
    answer:
      'Yes. Evening bonfire setups and custom meal arrangements can be added on request subject to availability.',
  },
];

export default function Experiences() {
  const [activeStep, setActiveStep] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [visitDate, setVisitDate] = useState('');
  const [adults, setAdults] = useState(4);
  const [children, setChildren] = useState(0);
  const [freeKids, setFreeKids] = useState(0);
  const [whatsappMode, setWhatsappMode] = useState('booking'); // 'booking' | 'enquiry'

  // Apply ₹3,000 bundle for every 4 adults automatically; children remain ₹700 each; ages 0–6 free
  const bundlesOf4 = Math.floor(adults / 4);
  const remainingAdults = adults % 4;
  const estimatedTotal =
    bundlesOf4 * 3000 + remainingAdults * 1000 + children * 700;

  const adultBonusTotal = adults * 300;
  const childBonusTotal = children * 200;
  const totalDiningBonus = adultBonusTotal + childBonusTotal;

  const whatsappEstimateMsg =
    whatsappMode === 'enquiry'
      ? `Hi SRIPADA Resorts, I have an enquiry about Day Outing (9:30 AM – 6:30 PM)${
          visitDate ? ` for ${visitDate}` : ''
        } (${adults} adult(s), ${children} child(ren) 6–11 yrs, ${freeKids} age 0–6). Could you share availability & custom group/school/college details?`
      : `Hi SRIPADA Resorts, I'd like to book a Day Outing (9:30 AM – 6:30 PM)${
          visitDate ? ` on ${visitDate}` : ''
        } for ${adults} adult(s), ${children} child(ren) (6–11 yrs)${
          freeKids > 0 ? `, and ${freeKids} kid(s) aged 0–6 (free)` : ''
        }. Estimated pass total: ₹${estimatedTotal.toLocaleString('en-IN')} (includes ₹${totalDiningBonus.toLocaleString('en-IN')} restaurant bonus).`;

  const currentTimeline = DAY_TIMELINE[activeStep];

  return (
    <main className="w-full bg-[#f8f6ef] text-[#173e32]">
      {/* Section 1: Full-Bleed Editorial Hero */}
      <section className="relative min-h-[100svh] w-full overflow-hidden flex items-end">
        <img
          src={poolImg}
          alt="Guests relaxing by the swimming pool at Sripada Resort"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/15"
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

          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.26em] text-[#e5be9e] mb-2">
            DAY OUTING · 9:30 AM – 6:30 PM
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-[64px] font-normal leading-[1.06] tracking-tight mb-3 max-w-2xl">
            Day Outing At SRIPADA
          </h1>
          <p className="text-sm sm:text-[15px] text-white/90 max-w-xl font-light mb-7">
            A full day of pool time, lawn games, welcome refreshments and evening snacks—with restaurant dining bonus included.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#estimate-pass"
              className="inline-flex items-center justify-center rounded-sm bg-white px-6 py-3 text-xs font-semibold text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
            >
              Estimate Your Pass
            </a>
            <Link
              to="/packages"
              className="inline-flex items-center justify-center rounded-sm border border-white/75 px-6 py-3 text-xs font-medium text-white hover:bg-white/10 transition-colors"
            >
              View All Packages
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Day Rhythm Timeline */}
      <section className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#b98b70] font-semibold mb-2">
                HOW YOUR DAY UNFOLDS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal text-[#173e32]">
                From Morning Calm To Dusk
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#4c504b] max-w-sm">
              Select any moment below to see how a typical 9:30 AM – 6:30 PM day flows at SRIPADA.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Vertical Timeline Selector */}
            <div className="lg:col-span-5 divide-y divide-[#173e32]/12 border-y border-[#173e32]/12">
              {DAY_TIMELINE.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={step.time}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full py-4.5 px-4 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#173e32] text-[#f8f6ef]'
                        : 'hover:bg-white/70 text-[#173e32]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`text-[11px] font-medium tabular-nums shrink-0 ${
                          isActive ? 'text-[#e5be9e]' : 'text-[#b98b70]'
                        }`}
                      >
                        {step.time}
                      </span>
                      <span className="font-serif text-lg sm:text-xl font-normal">
                        {step.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive ? 'text-[#e5be9e] translate-x-0.5' : 'text-[#173e32]/35'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Moment Showcase */}
            <div className="lg:col-span-7 relative rounded-2xl overflow-hidden min-h-[340px] sm:min-h-[390px] flex items-end shadow-md">
              <img
                src={currentTimeline.image}
                alt={currentTimeline.title}
                className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
              />
              <div className="relative z-10 p-7 sm:p-9 text-white max-w-xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-xs border border-white/20 px-3 py-1 text-[10px] uppercase tracking-[0.16em]">
                    <Clock className="w-3 h-3 text-[#e5be9e]" />
                    {currentTimeline.time}
                  </span>
                  <span className="text-[11px] text-[#e5be9e] font-medium">
                    {currentTimeline.tag}
                  </span>
                </div>
                <h3 className="font-serif text-3xl font-normal mb-2">
                  {currentTimeline.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {currentTimeline.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Asymmetric Bento Activities Grid */}
      <section className="pt-4 pb-20 md:pb-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-5 border-b border-[#173e32]/12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#b98b70] font-semibold mb-1.5">
                HIGHLIGHTS &amp; ACTIVITIES
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-normal text-[#173e32]">
                A Little Of Everything
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#4c504b]">
              Poolside calm, active lawn games, dedicated kids play and dusk bonfires.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {ACTIVITIES.map(({ title, timing, description, image, Icon, span }) => (
              <article
                key={title}
                className={`group relative overflow-hidden rounded-2xl bg-[#173e32] shadow-2xs ${span}`}
              >
                <img
                  src={image}
                  alt={title}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10"
                />

                <span className="absolute top-4 right-4 rounded-full bg-black/45 backdrop-blur-xs border border-white/15 px-3 py-1 text-[10px] tracking-wide text-white/90">
                  {timing}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <Icon className="w-5 h-5 text-[#e5be9e] mb-2 stroke-[1.6]" />
                  <h3 className="font-serif text-2xl sm:text-[26px] font-normal mb-1">
                    {title}
                  </h3>
                  <p className="text-xs text-white/85 leading-relaxed max-w-md">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Interactive Pass Estimator Strip */}
      <section
        id="estimate-pass"
        className="bg-[#173e32] text-[#f8f6ef] py-16 md:py-20 px-[4.5%] max-[900px]:px-[5%] scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Rates & Rules Ledger */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#d4a98c] font-semibold mb-2">
                PASS ESTIMATOR
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal mb-2">
                Plan Your Group Total
              </h2>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                Welcome drink &amp; snacks included. Restaurant bonus applies to food ordered on site; any excess is billed extra.
              </p>
            </div>

            <dl className="divide-y divide-white/12 border-y border-white/12 text-xs">
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-white/85">Adults (12+ yrs) · 4 for ₹3,000</dt>
                <dd className="font-medium text-[#e5be9e] shrink-0">₹1,000 · ₹300 bonus</dd>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-white/85">Children (6–11 yrs)</dt>
                <dd className="font-medium text-[#e5be9e] shrink-0">₹700 · ₹200 bonus</dd>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-white/85">Ages 0–6</dt>
                <dd className="font-medium text-white shrink-0">Free</dd>
              </div>
            </dl>

            <p className="text-[11px] text-white/65 leading-relaxed">
              School &amp; college outings: custom quote from management.
            </p>
          </div>

          {/* Right: Calculator Card */}
          <div className="lg:col-span-7 rounded-2xl bg-white/8 border border-white/15 backdrop-blur-md p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/15">
              <label
                htmlFor="day-outing-date"
                className="text-[10px] uppercase tracking-[0.2em] text-[#d4a98c]"
              >
                Preferred Date
              </label>
              <input
                id="day-outing-date"
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="w-full sm:w-56 rounded-md border border-white/15 bg-white/10 px-3.5 py-2 text-xs text-white [color-scheme:dark] focus:border-[#d4a98c] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  label: 'Adults (12+)',
                  value: adults,
                  min: 1,
                  onDec: () => setAdults((a) => Math.max(1, a - 1)),
                  onInc: () => setAdults((a) => Math.min(50, a + 1)),
                },
                {
                  label: 'Kids (6–11)',
                  value: children,
                  min: 0,
                  onDec: () => setChildren((c) => Math.max(0, c - 1)),
                  onInc: () => setChildren((c) => Math.min(50, c + 1)),
                },
                {
                  label: 'Ages 0–6 (Free)',
                  value: freeKids,
                  min: 0,
                  onDec: () => setFreeKids((k) => Math.max(0, k - 1)),
                  onInc: () => setFreeKids((k) => Math.min(50, k + 1)),
                },
              ].map(({ label, value, min, onDec, onInc }) => (
                <div key={label} className="rounded-xl bg-white/6 border border-white/10 p-3.5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#d4a98c] mb-2.5">
                    {label}
                  </p>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={onDec}
                      disabled={value <= min}
                      aria-label={`Decrease ${label}`}
                      className="w-8 h-8 rounded-full bg-white/12 flex items-center justify-center hover:bg-white/22 disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-serif text-2xl tabular-nums">{value}</span>
                    <button
                      type="button"
                      onClick={onInc}
                      aria-label={`Increase ${label}`}
                      className="w-8 h-8 rounded-full bg-white/12 flex items-center justify-center hover:bg-white/22 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/60 mb-1">
                  Estimated Total
                </p>
                <p className="font-serif text-4xl text-white tabular-nums leading-none">
                  ₹{estimatedTotal.toLocaleString('en-IN')}
                </p>
                <p className="text-[11px] text-[#e5be9e] mt-2">
                  ₹{totalDiningBonus.toLocaleString('en-IN')} dining bonus
                  {bundlesOf4 > 0
                    ? ` · ${bundlesOf4}× 4-adult bundle (saves ₹${(bundlesOf4 * 1000).toLocaleString('en-IN')})`
                    : ''}
                </p>
              </div>

              <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
                <div
                  role="group"
                  aria-label="WhatsApp message type"
                  className="inline-flex rounded-md border border-white/15 bg-white/8 p-0.5"
                >
                  {[
                    { id: 'booking', label: 'Book on WhatsApp' },
                    { id: 'enquiry', label: 'Enquire First' },
                  ].map((opt) => {
                    const active = whatsappMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setWhatsappMode(opt.id)}
                        className={`rounded-sm px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#d4a98c] text-[#173e32]'
                            : 'text-white/75 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <a
                  href={`https://wa.me/917799910091?text=${encodeURIComponent(
                    whatsappEstimateMsg
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#f8f6ef] px-6 py-3 text-xs font-semibold text-[#173e32] hover:bg-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {whatsappMode === 'enquiry'
                      ? 'Send Enquiry on WhatsApp'
                      : 'Request Booking on WhatsApp'}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: FAQ Accordion */}
      <section className="bg-[#eae2d3] py-16 md:py-20 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
              GOOD TO KNOW
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal leading-[1.12] text-[#173e32] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#4c504b] leading-relaxed mb-6 max-w-xs">
              Planning a school, college, or large family outing? Speak with management for a custom quote and pricing details.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-5 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors group"
            >
              <span>Plan Your Day Out</span>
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

      {/* Section 6: Bottom CTA Band */}
      <section className="relative w-full overflow-hidden flex items-center justify-center text-center px-6 py-24 md:py-28">
        <img
          src={longShotImg}
          alt="Aerial view of Sripada Resorts"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 max-w-2xl mx-auto text-white">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#e5be9e] mb-3">
            YOUR DAY OUT
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-[56px] font-normal leading-[1.1] mb-4">
            A Day Worth Remembering.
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
              <span>Chat On WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}