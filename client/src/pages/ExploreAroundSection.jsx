import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import talpagiriImg from '../assets/talpagiri.webp';
import vedagiriImg from '../assets/vedagiri.jpg';
import jonnavadaImg from '../assets/jonnavada.jpg';
import penchalakonaImg from '../assets/penchalakona.jpg';
import mypaduImg from '../assets/mypadu-beach.jpg';
import mgbMallImg from '../assets/mgb-mall.jpg';
import hospitalImg from '../assets/hospital.jpg';
import highwayImg from '../assets/national-highway.jpg';

const NEARBY_PLACES = [
  {
    id: 'vedagiri',
    name: 'Vedagiri (Narasimha Konda)',
    subtitle: 'Hilltop Temple · Nellore',
    description:
      'Ancient Sri Vedagiri Lakshmi Narasimha Swamy Temple perched atop a scenic hill with stone steps and sweeping views across the Penna plains.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Vedagiri+Narasimha+Swamy+Temple+Nellore',
    image: vedagiriImg,
  },
  {
    id: 'talpagiri',
    name: 'Talpagiri Ranganatha Swamy Temple',
    subtitle: 'Heritage Temple · Penna Riverbank',
    description:
      'One of Nellore’s oldest sacred landmarks along the Penna River, admired for its towering seven-tiered gopuram and classic Dravidian stonework.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Talpagiri+Ranganatha+Swamy+Temple+Nellore',
    image: talpagiriImg,
  },
  {
    id: 'penchalakona',
    name: 'Penchalakona',
    subtitle: 'Forested Valley · Stream & Waterfall',
    description:
      'Nestled at the foot of the Velikonda hills, combining a serene Narasimha Swamy shrine with mountain streams and a seasonal waterfall.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Penchalakona+Nellore',
    image: penchalakonaImg,
  },
  {
    id: 'jonnawada',
    name: 'Jonnawada Kamakshi Tai Temple',
    subtitle: 'Riverside Sanctuary · Penna',
    description:
      'A peaceful temple town on the banks of the Penna River, known for Sri Mallikarjuna Swamy and Kamakshi Tai Temple and its unhurried charm.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Jonnawada+Nellore',
    image: jonnavadaImg,
  },
  {
    id: 'mypadu-beach',
    name: 'Mypadu Beach',
    subtitle: 'Coastal Escape · 35 km',
    description:
      'Golden sands and breezy Bay of Bengal shoreline near Nellore—ideal for a relaxed seaside drive, sunrise walks, and fresh coastal air.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Mypadu+Beach+Nellore',
    image: mypaduImg,
  },
  {
    id: 'mgb-mall',
    name: 'MGB Felicity Mall',
    subtitle: 'Shopping & Dining · 15 km',
    description:
      'Nellore’s premier lifestyle destination offering retail stores, multiplex cinema, family entertainment, and casual dining just a short drive away.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=MGB+Felicity+Mall+Nellore',
    image: mgbMallImg,
  },
  {
    id: 'hospital',
    name: 'Multi-Specialty Hospitals',
    subtitle: 'Medical Care · 12 km',
    description:
      '24/7 emergency and multi-specialty healthcare centers in Nellore within a quick 12 km reach for complete peace of mind during your stay.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Hospitals+near+Kommarapudi+Nellore',
    image: hospitalImg,
  },
  {
    id: 'national-highway',
    name: 'National Highway (NH-16)',
    subtitle: 'Seamless Connectivity · 15 km',
    description:
      'Direct access to the Chennai–Kolkata NH-16 corridor just 15 km from SRIPADA, making highway arrivals and intercity travel effortless.',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=NH+16+Nellore',
    image: highwayImg,
  },
];

export default function ExploreAroundSection() {
  const totalNearby = NEARBY_PLACES.length;
  const [nearbyTrackIndex, setNearbyTrackIndex] = useState(1);
  const [isTrackAnimating, setIsTrackAnimating] = useState(true);
  const [isNearbyHovered, setIsNearbyHovered] = useState(false);

  const activeNearbyIndex =
    (nearbyTrackIndex - 1 + totalNearby) % totalNearby;

  const slideNearbyTo = (nextTrackIdx) => {
    setIsTrackAnimating(true);
    setNearbyTrackIndex(nextTrackIdx);
  };

  useEffect(() => {
    if (isNearbyHovered) return;
    const timer = window.setInterval(() => {
      setIsTrackAnimating(true);
      setNearbyTrackIndex((prev) => prev + 1);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isNearbyHovered]);

  const extendedPlaces = [
    NEARBY_PLACES[totalNearby - 1],
    ...NEARBY_PLACES,
    NEARBY_PLACES[0],
  ];

  const handleTrackTransitionEnd = () => {
    if (nearbyTrackIndex === 0) {
      setIsTrackAnimating(false);
      setNearbyTrackIndex(totalNearby);
    } else if (nearbyTrackIndex === totalNearby + 1) {
      setIsTrackAnimating(false);
      setNearbyTrackIndex(1);
    }
  };

  return (
    <section className="bg-[#eae2d3] py-20 md:py-24 overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-[4.5%] max-[900px]:px-[5%]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              AROUND SRIPADA
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal text-[#173e32] mb-2">
              Explore Around SRIPADA.
            </h2>
            <p className="text-xs sm:text-sm text-[#4c504b] max-w-lg leading-relaxed">
              Sacred hilltop temples, riverbanks and forested hills around
              Nellore within easy reach of your stay.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="text-xs tracking-widest text-[#173e32]/70 mr-1 tabular-nums">
              {String(activeNearbyIndex + 1).padStart(2, '0')} /{' '}
              {String(totalNearby).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => slideNearbyTo(nearbyTrackIndex - 1)}
              aria-label="Previous nearby place"
              className="w-10 h-10 rounded-full bg-white text-[#173e32] border border-[#173e32]/15 flex items-center justify-center hover:bg-[#173e32] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => slideNearbyTo(nearbyTrackIndex + 1)}
              aria-label="Next nearby place"
              className="w-10 h-10 rounded-full bg-white text-[#173e32] border border-[#173e32]/15 flex items-center justify-center hover:bg-[#173e32] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        onMouseEnter={() => setIsNearbyHovered(true)}
        onMouseLeave={() => setIsNearbyHovered(false)}
        className="relative w-full"
      >
        {/* Desktop Carousel */}
        <div className="hidden lg:block overflow-hidden py-4">
          <div
            onTransitionEnd={handleTrackTransitionEnd}
            style={{
              transform: `translate3d(-${(nearbyTrackIndex - 1) * (100 / 3)}%, 0, 0)`,
            }}
            className={`flex items-stretch ${
              isTrackAnimating
                ? 'transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
                : ''
            }`}
          >
            {extendedPlaces.map((place, trackIdx) => {
              const isCenter = trackIdx === nearbyTrackIndex;
              return (
                <div
                  key={`${place.id}-${trackIdx}`}
                  className="w-1/3 shrink-0 px-3.5"
                >
                  <article
                    onClick={() => !isCenter && slideNearbyTo(trackIdx)}
                    className={`group h-full rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isCenter
                        ? 'bg-[#faf9f5] shadow-[0_24px_60px_rgba(23,62,50,0.14)] border border-[#173e32]/15 scale-100 opacity-100'
                        : 'bg-white/75 border border-[#173e32]/10 scale-[0.92] opacity-70 hover:opacity-95 cursor-pointer'
                    }`}
                  >
                    <div className="relative w-full h-[270px] overflow-hidden bg-[#173e32]/10">
                      <img
                        src={place.image}
                        alt={place.name}
                        className="w-full h-full object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                      />
                      <span className="absolute top-3.5 left-3.5 rounded-full bg-white/90 backdrop-blur-xs px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#173e32] font-medium">
                        {place.subtitle}
                      </span>
                    </div>

                    <div className="flex-1 p-7 flex flex-col justify-between text-center">
                      <div>
                        <h3 className="font-serif text-2xl xl:text-[27px] font-normal text-[#173e32] leading-snug mb-2.5">
                          {place.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4c504b] leading-relaxed max-w-sm mx-auto mb-6">
                          {place.description}
                        </p>
                      </div>

                      <div>
                        <a
                          href={place.mapUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`inline-flex items-center justify-center gap-1.5 text-xs font-medium transition-all duration-500 ${
                            isCenter
                              ? 'rounded-sm bg-[#173e32] text-white px-5 py-2.5 hover:bg-[#123127]'
                              : 'text-[#173e32] border-b border-[#173e32]/40 pb-0.5'
                          }`}
                        >
                          <MapPin
                            className={`w-3.5 h-3.5 ${
                              isCenter ? 'text-[#b98b70]' : 'text-[#173e32]'
                            }`}
                          />
                          <span>Open in Google Maps</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Card */}
        <div className="lg:hidden px-[5%]">
          {(() => {
            const mobilePlace = NEARBY_PLACES[activeNearbyIndex];
            return (
              <article className="rounded-2xl bg-[#faf9f5] overflow-hidden shadow-md border border-[#173e32]/15">
                <div className="relative w-full h-[250px] overflow-hidden">
                  <img
                    src={mobilePlace.image}
                    alt={mobilePlace.name}
                    className="w-full h-full object-cover object-center"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-white/90 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#173e32] font-medium">
                    {mobilePlace.subtitle}
                  </span>
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-serif text-2xl font-normal text-[#173e32] mb-2">
                    {mobilePlace.name}
                  </h3>
                  <p className="text-xs text-[#4c504b] leading-relaxed mb-5">
                    {mobilePlace.description}
                  </p>
                  <a
                    href={mobilePlace.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm bg-[#173e32] text-white px-5 py-2.5 text-xs font-medium"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#b98b70]" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </article>
            );
          })()}
        </div>

        {/* Pagination Dots */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {NEARBY_PLACES.map((place, index) => {
            const isActive = index === activeNearbyIndex;
            return (
              <button
                key={place.id}
                type="button"
                aria-label={`Show ${place.name}`}
                onClick={() => slideNearbyTo(index + 1)}
                className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                  isActive
                    ? 'w-7 bg-[#173e32]'
                    : 'w-1.5 bg-[#173e32]/25 hover:bg-[#173e32]/50'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}