import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Play,
  X,
} from 'lucide-react';
import longShotImg from '../assets/long shot.png';
import poolImg from '../assets/pool.png';
import indoorGamesImg from '../assets/indoor-games.png';
import weddingImg from '../assets/wedding.png';
import roomPremiumImg from '../assets/room-premium.png';
import rainDanceImg from '../assets/rain-dance.png';
import haldiImg from '../assets/haldi.png';
import diningImg from '../assets/dining.png';
import lawnGamesImg from '../assets/lawn-games.png';
import roomStandardImg from '../assets/room-standard.png';
import birthdayImg from '../assets/birthday.png';
import bornfireImg from '../assets/bornfire.png';
import kidsPlayImg from '../assets/kids play.png';
import boardroomImg from '../assets/boardroom.png';
import aboutStoryImg from '../assets/about story.png';

const GALLERY_CATEGORIES = [
  'All',
  'Resort',
  'Accommodation',
  'Swimming Pool',
  'Events',
  'Activities',
  'Dining',
  'Outdoor Spaces',
];

const INITIAL_PHOTOS = [
  {
    id: 'aerial-resort',
    title: 'Aerial view of SRIPADA Resorts & cottages',
    category: 'Resort',
    image: longShotImg,
    aspectClass: 'aspect-[4/4.6]',
  },
  {
    id: 'pool-leisure',
    title: 'Swimming pool & poolside lounge',
    category: 'Swimming Pool',
    image: poolImg,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'indoor-games',
    title: 'Indoor recreation — carrom & foosball',
    category: 'Activities',
    image: indoorGamesImg,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'wedding-lawn',
    title: 'Evening wedding & reception lawn setup',
    category: 'Events',
    image: weddingImg,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'premium-suite',
    title: 'Premium room with private balcony',
    category: 'Accommodation',
    image: roomPremiumImg,
    aspectClass: 'aspect-[4/4.6]',
  },
  {
    id: 'rain-dance',
    title: 'Afternoon rain dance & music',
    category: 'Activities',
    image: rainDanceImg,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'haldi-celebration',
    title: 'Sunlit Haldi ceremony gathering',
    category: 'Events',
    image: haldiImg,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'traditional-dining',
    title: 'Traditional dining & open-air restaurant',
    category: 'Dining',
    image: diningImg,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'lawn-cricket-badminton',
    title: 'Open lawn cricket & badminton',
    category: 'Outdoor Spaces',
    image: lawnGamesImg,
    aspectClass: 'aspect-[4/4.6]',
  },
];

const EXTRA_PHOTOS = [
  {
    id: 'standard-room',
    title: 'Standard accommodation room',
    category: 'Accommodation',
    image: roomStandardImg,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'birthday-gathering',
    title: 'Birthday celebrations on the lawn',
    category: 'Events',
    image: birthdayImg,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'evening-bonfire',
    title: 'Evening bonfire under the stars',
    category: 'Outdoor Spaces',
    image: bornfireImg,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'kids-zone',
    title: 'Kids outdoor play area',
    category: 'Activities',
    image: kidsPlayImg,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'boardroom-space',
    title: 'Corporate boardroom & meeting space',
    category: 'Resort',
    image: boardroomImg,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'poolside-gathering',
    title: 'Family get-together by the pool',
    category: 'Swimming Pool',
    image: aboutStoryImg,
    aspectClass: 'aspect-[4/3]',
  },
];

const VIDEO_ITEMS = [
  {
    id: 'property-walkthrough',
    title: 'Property walkthrough',
    subtitle: 'An aerial and ground tour of the 2-acre destination in Kommarapudi.',
    thumbnail: longShotImg,
  },
  {
    id: 'accommodation-walkthrough',
    title: 'Accommodation walkthrough',
    subtitle: 'Inside our Standard, Premium and Luxury stay categories.',
    thumbnail: roomPremiumImg,
  },
  {
    id: 'pool-recreation',
    title: 'Swimming pool & recreation',
    subtitle: 'Poolside afternoons, rain dance, indoor games and lawn sports.',
    thumbnail: poolImg,
  },
  {
    id: 'events-celebrations',
    title: 'Events & celebrations',
    subtitle: 'Weddings, haldi ceremonies, receptions and milestone gatherings.',
    thumbnail: weddingImg,
  },
  {
    id: 'day-outing-experiences',
    title: 'Day outing experiences',
    subtitle: 'A full day of fun, food and relaxation for families and groups.',
    thumbnail: rainDanceImg,
  },
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeVideoModal, setActiveVideoModal] = useState(null);

  const allAvailablePhotos = showAllPhotos
    ? [...INITIAL_PHOTOS, ...EXTRA_PHOTOS]
    : INITIAL_PHOTOS;

  const filteredPhotos =
    selectedCategory === 'All'
      ? allAvailablePhotos
      : [...INITIAL_PHOTOS, ...EXTRA_PHOTOS].filter(
          (item) => item.category === selectedCategory
        );

  // Split into 3 balanced columns for the staggered masonry layout on desktop
  const columns = [[], [], []];
  filteredPhotos.forEach((photo, idx) => {
    columns[idx % 3].push({ ...photo, flatIndex: idx });
  });

  const handlePrevLightbox = () => {
    setLightboxIndex((prev) =>
      prev === 0 ? filteredPhotos.length - 1 : prev - 1
    );
  };

  const handleNextLightbox = () => {
    setLightboxIndex((prev) =>
      prev === filteredPhotos.length - 1 ? 0 : prev + 1
    );
  };

  const featuredVideo = VIDEO_ITEMS[0];
  const secondaryVideos = VIDEO_ITEMS.slice(1);

  return (
    <main className="w-full bg-[#f8f6ef] text-[#173e32]">
      {/* Section 1: Gallery Hero Banner */}
      <section className="relative min-h-[100svh] w-full overflow-hidden flex items-end">
        <img
          src={longShotImg}
          alt="Aerial view of Sripada Resorts cottages, lawns and swimming pool"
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
            <span className="text-white">Gallery</span>
          </nav>

          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-white/85 mb-2">
            GALLERY
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-[62px] font-normal leading-[1.08] tracking-tight mb-3">
            A glimpse of SRIPADA.
          </h1>

          <p className="text-sm sm:text-[15px] text-white/90 max-w-md font-light leading-relaxed">
            Explore the spaces, experiences and moments that make every visit
            different.
          </p>
        </div>
      </section>

      {/* Section 2: Photo Gallery ("Explore our spaces") */}
      <section className="py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              PHOTO GALLERY
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal text-[#173e32]">
              Explore our spaces
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-[11px] transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#173e32] text-white font-medium'
                      : 'border border-[#173e32]/20 bg-white/60 text-[#4c504b] hover:border-[#173e32] hover:text-[#173e32]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* 3-Column Staggered Masonry Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
            {columns.map((colItems, colIdx) => (
              <div key={colIdx} className="space-y-5">
                {colItems.map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(photo.flatIndex)}
                    className={`group relative w-full overflow-hidden rounded-lg shadow-2xs block text-left cursor-pointer ${
                      selectedCategory === 'All'
                        ? photo.aspectClass
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={photo.image}
                      alt={photo.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300"
                    />

                    {/* Center Expand Icon Badge on Hover */}
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 text-[#173e32] flex items-center justify-center shadow-md">
                      <Maximize2 className="w-4 h-4" />
                    </span>

                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/75 to-transparent text-white">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/75">
                        {photo.category}
                      </p>
                      <p className="text-xs font-medium mt-0.5">{photo.title}</p>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>

          {/* Load More Button (shown on "All" when extra photos aren't expanded yet) */}
          {selectedCategory === 'All' && !showAllPhotos && (
            <div className="text-center mt-12">
              <button
                type="button"
                onClick={() => setShowAllPhotos(true)}
                className="inline-flex items-center justify-center rounded-sm border border-[#173e32]/30 bg-white/70 px-7 py-2.5 text-xs font-medium text-[#173e32] hover:bg-white transition-colors cursor-pointer"
              >
                Load more
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Section 3: Video Gallery Band (#173e32) */}
      <section className="bg-[#173e32] text-white py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              VIDEOS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal mb-2">
              See SRIPADA in motion
            </h2>
            <p className="text-xs sm:text-sm text-white/75 font-light">
              A closer look at the destination and its experiences.
            </p>
          </div>

          {/* Featured Main Video Card */}
          <button
            type="button"
            onClick={() => setActiveVideoModal(featuredVideo)}
            className="group relative w-full h-[320px] sm:h-[440px] lg:h-[520px] rounded-xl overflow-hidden block text-center mb-6 cursor-pointer"
          >
            <img
              src={featuredVideo.thumbnail}
              alt={featuredVideo.title}
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-black/35 group-hover:bg-black/45 transition-colors"
            />

            <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
              <span className="w-16 h-16 rounded-full bg-white text-[#173e32] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 mb-4">
                <Play className="w-6 h-6 fill-[#173e32] ml-0.5" />
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white">
                {featuredVideo.title}
              </h3>
            </div>
          </button>

          {/* 4 Secondary Video Thumbnail Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {secondaryVideos.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideoModal(video)}
                className="group text-left cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden mb-2.5">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors"
                  />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 text-[#173e32] flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-4 h-4 fill-[#173e32] ml-0.5" />
                  </span>
                </div>
                <p className="text-xs font-medium text-white/90 group-hover:text-white transition-colors">
                  {video.title}
                </p>
              </button>
            ))}
          </div>

          <p className="text-center text-[11px] text-white/55">
            Only approved videos are published. Sound never autoplays.
          </p>
        </div>
      </section>

      {/* Section 4: Bottom CTA Band ("See it for yourself.") */}
      <section className="relative w-full overflow-hidden flex items-center justify-center text-center px-6 py-24 md:py-32">
        <img
          src={diningImg}
          alt="Traditional dining table overlooking lush greenery at Sripada Resorts"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 max-w-2xl mx-auto text-white">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-white/85 mb-3">
            VISIT US
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-[56px] font-normal leading-[1.1] mb-4">
            See it for yourself.
          </h2>

          <p className="text-sm sm:text-[15px] text-white/85 font-light mb-8">
            The best way to experience SRIPADA is in person.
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

      {/* Photo Lightbox Modal */}
      {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo preview"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrevLightbox();
            }}
            aria-label="Previous photo"
            className="absolute left-4 sm:left-8 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="max-w-4xl w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredPhotos[lightboxIndex].image}
              alt={filteredPhotos[lightboxIndex].title}
              className="max-h-[75vh] w-auto mx-auto rounded-lg object-contain shadow-2xl"
            />
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#b98b70] mt-4">
              {filteredPhotos[lightboxIndex].category}
            </p>
            <p className="font-serif text-lg text-white mt-1">
              {filteredPhotos[lightboxIndex].title}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNextLightbox();
            }}
            aria-label="Next photo"
            className="absolute right-4 sm:right-8 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Video Walkthrough Preview Modal */}
      {activeVideoModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveVideoModal(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-xl bg-[#173e32] text-white overflow-hidden shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveVideoModal(null)}
              aria-label="Close video preview"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/75 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-video w-full bg-black">
              <img
                src={activeVideoModal.thumbnail}
                alt={activeVideoModal.title}
                className="h-full w-full object-cover opacity-75"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-black/35">
                <span className="w-14 h-14 rounded-full bg-white text-[#173e32] flex items-center justify-center mb-3">
                  <Play className="w-5 h-5 fill-[#173e32] ml-0.5" />
                </span>
                <p className="font-serif text-2xl font-normal">
                  {activeVideoModal.title}
                </p>
                <p className="text-xs text-white/80 max-w-md mt-1.5">
                  {activeVideoModal.subtitle} — approved walkthrough video will
                  stream here upon media upload.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}