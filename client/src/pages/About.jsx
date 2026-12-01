import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Image as ImageIcon,
  MapPin,
  Mic,
  Sparkles,
  Trees,
  Utensils,
  Waves,
} from 'lucide-react';
import longShotImg from '../assets/long shot.png';
import poolImg from '../assets/pool.png';
import lawnGamesImg from '../assets/lawn-games.png';
import indoorGamesImg from '../assets/indoor-games.png';
import weddingImg from '../assets/wedding.png';
import diningImg from '../assets/dining.png';
import boardroomImg from '../assets/boardroom.png';

const NEARBY_ATTRACTIONS = [
  {
    name: 'Vedagiri',
    distance: 'Distance to be verified',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Vedagiri+Narasimha+Swamy+Temple+Nellore',
  },
  {
    name: 'Narasimha Konda',
    distance: 'Distance to be verified',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Narasimha+Konda+Nellore',
  },
  {
    name: 'Penchalakona',
    distance: 'Distance to be verified',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Penchalakona+Nellore',
  },
  {
    name: 'Jonnawada',
    distance: 'Distance to be verified',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Jonnawada+Nellore',
  },
];

const AMENITIES = [
  {
    title: 'Water & Leisure',
    items: 'Swimming Pool · Rain Dance',
    image: poolImg,
    Icon: Waves,
  },
  {
    title: 'Indoor Recreation',
    items: 'Chess · Carrom · Foosball · Board Games · PlayStation',
    image: indoorGamesImg,
    Icon: Gamepad2,
  },
  {
    title: 'Outdoor Recreation',
    items: 'Cricket · Badminton · Pickleball · Cycling · Tug of War',
    image: lawnGamesImg,
    Icon: Trees,
  },
  {
    title: 'Family & Gatherings',
    items: 'Kids Zone · Open Lawn · Mini Function Hall',
    image: weddingImg,
    Icon: Sparkles,
  },
  {
    title: 'Dining & Hospitality',
    items: 'Restaurant · Stay Rooms',
    image: diningImg,
    Icon: Utensils,
  },
  {
    title: 'Other Facilities',
    items: 'Office · Podcast Studio · Bonfire',
    image: boardroomImg,
    Icon: Mic,
  },
];

export default function About() {
  const carouselRef = useRef(null);

  const handleScrollAttractions = (direction) => {
    if (!carouselRef.current) return;
    const scrollAmount = 340;
    carouselRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <main className="w-full bg-[#f8f6ef] text-[#173e32]">
      {/* Section 1: About Hero Banner */}
      <section className="relative min-h-[100svh] w-full overflow-hidden flex items-end">
        <img
          src={longShotImg}
          alt="Aerial view of Sripada Resort surrounded by greenery"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/15"
        />

        <div className="relative z-10 w-full px-[4.5%] max-[900px]:px-[5%] pb-14 md:pb-16 pt-32 text-white">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-white/75 mb-3 flex items-center gap-2 font-light"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white">About Us</span>
          </nav>

          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-white/80 mb-2">
            ABOUT SRIPADA
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-[62px] font-normal leading-[1.08] tracking-tight mb-3">
            About SRIPADA
          </h1>

          <p className="text-sm sm:text-[15px] text-white/90 max-w-xl font-light">
            A destination created around leisure, celebrations and togetherness.
          </p>
        </div>
      </section>

      {/* Section 2: Our Story ("A place to come together.") */}
      <section className="py-20 md:py-28 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Image */}
          <div className="w-full">
            <img
              src={poolImg}
              alt="Guests enjoying the swimming pool at Sripada Resort near Nellore"
              className="w-full aspect-[4/3] object-cover rounded-lg shadow-sm"
            />
          </div>

          {/* Right Content */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-3">
              OUR STORY
            </p>

            <h2 className="font-serif text-4xl sm:text-[44px] md:text-[48px] font-normal leading-[1.1] text-[#173e32] mb-6">
              A place to come together.
            </h2>

            <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#4c504b] font-normal mb-8">
              <p>
                Set in the surroundings of Kommarapudi, near Nellore, SRIPADA
                brings together family outings, recreation, celebrations, dining
                and comfortable stays in one welcoming destination.
              </p>
              <p>
                Whether you are planning a day with friends, a family gathering
                or a special occasion, SRIPADA offers a setting to enjoy time
                together.
              </p>
            </div>

            {/* Key Highlights Row */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-2 pb-7 border-b border-[#173e32]/15">
              <div>
                <p className="font-serif text-xl sm:text-2xl font-normal text-[#173e32]">
                  ≈ 2 acres
                </p>
                <p className="text-xs text-[#8C7A6B] mt-0.5">Property area</p>
              </div>

              <div>
                <p className="font-serif text-xl sm:text-2xl font-normal text-[#173e32]">
                  Stay · Dine
                </p>
                <p className="text-xs text-[#8C7A6B] mt-0.5">
                  Celebrate · Play
                </p>
              </div>

              <div>
                <p className="font-serif text-xl sm:text-2xl font-normal text-[#173e32]">
                  Near Nellore
                </p>
                <p className="text-xs text-[#8C7A6B] mt-0.5">Andhra Pradesh</p>
              </div>
            </div>

            {/* Explore Link */}
            <div className="mt-6">
              <Link
                to="/day-outing"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#173e32] hover:text-[#2b5e4e] transition-colors group"
              >
                <span>Explore experiences</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Brand Line Full-Width Banner */}
      <section className="relative h-[340px] sm:h-[400px] md:h-[450px] w-full overflow-hidden flex items-center justify-center text-center px-6">
        <img
          src={lawnGamesImg}
          alt="Families playing badminton and cricket on the lawn at Sripada Resorts"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div aria-hidden="true" className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 max-w-3xl mx-auto text-white">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-white/90 mb-3">
            SRIPADA RESORTS
          </p>
          <h2 className="font-serif italic text-3xl sm:text-4xl md:text-[52px] font-normal tracking-tight">
            Your time, your experience.
          </h2>
        </div>
      </section>

      {/* Section 4: Explore Around SRIPADA (Nearby Attractions) */}
      <section className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%] overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
                AROUND SRIPADA
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal text-[#173e32] mb-2">
                Explore around SRIPADA
              </h2>
              <p className="text-sm text-[#4c504b]">
                Discover places of interest around Nellore during your visit.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-end">
              <button
                type="button"
                onClick={() => handleScrollAttractions('left')}
                aria-label="Scroll attractions left"
                className="h-10 w-10 rounded-full border border-[#173e32]/25 flex items-center justify-center text-[#173e32] hover:border-[#173e32] hover:bg-[#173e32]/5 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollAttractions('right')}
                aria-label="Scroll attractions right"
                className="h-10 w-10 rounded-full bg-[#173e32] text-white flex items-center justify-center hover:bg-[#123127] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {NEARBY_ATTRACTIONS.map((place) => (
              <article
                key={place.name}
                className="w-[270px] sm:w-[310px] shrink-0 group"
              >
                <div className="w-full aspect-[4/3] rounded-md bg-[#173e32] flex flex-col items-center justify-center text-white/75 mb-4 px-4 text-center">
                  <ImageIcon className="w-7 h-7 stroke-[1.5] mb-2 text-white/70" />
                  <span className="text-xs tracking-wide">
                    Photo — {place.name}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-normal text-[#173e32] mb-1.5">
                  {place.name}
                </h3>

                <p className="flex items-center gap-1.5 text-xs text-[#8C7A6B] mb-3">
                  <MapPin className="w-3.5 h-3.5 text-[#b98b70] shrink-0" />
                  <span>{place.distance}</span>
                </p>

                <a
                  href={place.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#173e32] hover:text-[#2b5e4e] transition-colors"
                >
                  <span>View location</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Amenities Grid ("Everything for a well-spent day") */}
      <section className="bg-[#eae2d3] py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              AMENITIES
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal text-[#173e32] mb-3">
              Everything for a well-spent day
            </h2>
            <p className="text-sm text-[#4c504b]">
              Explore the facilities and experiences available at SRIPADA.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AMENITIES.map(({ title, items, image, Icon }) => (
              <article
                key={title}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-sm"
              >
                <img
                  src={image}
                  alt={title}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <Icon className="w-5 h-5 text-white/90 mb-2 stroke-[1.75]" />
                  <h3 className="font-serif text-2xl font-normal mb-1">
                    {title}
                  </h3>
                  <p className="text-xs text-white/80 leading-relaxed">
                    {items}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Bottom CTA Band ("Come spend a day with us.") */}
      <section className="relative w-full overflow-hidden flex items-center justify-center text-center px-6 py-24 md:py-32">
        <img
          src={diningImg}
          alt="Traditional dining table setting at Sripada Resorts"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 max-w-2xl mx-auto text-white">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-white/85 mb-3">
            PLAN YOUR VISIT
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-[56px] font-normal leading-[1.1] mb-4">
            Come spend a day with us.
          </h2>

          <p className="text-sm sm:text-[15px] text-white/85 font-light mb-8">
            Day outings, celebrations, dining and stays — all in one welcoming
            place.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-white px-7 py-3 text-xs sm:text-sm font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors"
            >
              Book Now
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