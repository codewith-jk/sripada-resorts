import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import diningImg from '../assets/dining.png';
import lawnGamesImg from '../assets/lawn-games.png';

const CONTACT_CARDS = [
  {
    title: 'Phone',
    detail: '+91 77999 10091',
    ctaLabel: 'Call Now',
    href: 'tel:+917799910091',
    external: false,
    Icon: Phone,
  },
  {
    title: 'WhatsApp',
    detail: 'Chat with our team',
    ctaLabel: 'Open WhatsApp',
    href: 'https://wa.me/917799910091',
    external: true,
    Icon: MessageCircle,
  },
  {
    title: 'Email',
    detail: 'hello@sripadaresorts.com',
    ctaLabel: 'Send Email',
    href: 'mailto:hello@sripadaresorts.com',
    external: false,
    Icon: Mail,
  },
  {
    title: 'Address',
    detail: 'SRIPADA RESORTS, Kommarapudi, Nellore, Andhra Pradesh',
    ctaLabel: 'Get Directions',
    href: '#location-directions',
    external: false,
    Icon: MapPin,
  },
];

const ENQUIRY_TYPES = [
  'Day Outing',
  'School Outing',
  'College Outing',
  'Family Getaway',
  'Accommodation',
  'Wedding',
  'Birthday / Anniversary',
  'Private Event',
  'Corporate Gathering',
  'General Enquiry',
];

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    enquiryType: '',
    guests: '',
    preferredDate: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="w-full bg-[#f8f6ef] text-[#173e32]">
      {/* Section 1: Contact Hero Banner */}
      <section className="relative min-h-[100svh] w-full overflow-hidden flex items-end">
        <img
          src={diningImg}
          alt="Warm evening dining setting at Sripada Resorts"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15"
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
            <span className="text-white">Contact Us</span>
          </nav>

          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-white/85 mb-2">
            CONTACT
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-[62px] font-normal leading-[1.08] tracking-tight mb-3">
            Get in touch.
          </h1>

          <p className="text-sm sm:text-[15px] text-white/90 max-w-xl font-light">
            We&apos;d be happy to help you plan your visit, stay or celebration.
          </p>
        </div>
      </section>

      {/* Section 2: Contact Information 4-Card Grid */}
      <section className="pt-20 md:pt-24 pb-12 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CONTACT_CARDS.map(({ title, detail, ctaLabel, href, external, Icon }) => (
              <div
                key={title}
                className="rounded-xl bg-white p-7 shadow-2xs border border-[#173e32]/8 flex flex-col justify-between min-h-[240px]"
              >
                <div>
                  <div className="w-11 h-11 rounded-full bg-[#173e32] text-white flex items-center justify-center mb-5">
                    <Icon className="w-4 h-4 stroke-[1.75]" />
                  </div>

                  <h2 className="font-serif text-2xl font-normal text-[#173e32] mb-2">
                    {title}
                  </h2>

                  <p className="text-xs sm:text-[13px] text-[#4c504b] leading-relaxed">
                    {detail}
                  </p>
                </div>

                <div className="pt-6">
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#173e32] hover:text-[#2b5e4e] transition-colors group"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-[#8C7A6B] mt-6">
            Use only verified phone, WhatsApp and email details before launch.
          </p>
        </div>
      </section>

      {/* Section 3: Split Enquiry Form ("Tell us what you're planning") */}
      <section className="py-12 md:py-16 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Vertical Image Card */}
          <div className="lg:col-span-5 relative min-h-[420px] lg:min-h-[560px] rounded-xl overflow-hidden shadow-sm flex items-end">
            <img
              src={lawnGamesImg}
              alt="Guests enjoying outdoor lawn games at Sripada Resorts"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
            />

            <div className="relative z-10 p-7 sm:p-9 text-white">
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/80 mb-2.5">
                DAYS OUT · STAYS · CELEBRATIONS
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal leading-snug max-w-sm">
                Tell us about your plans — we&apos;ll take it from there.
              </h2>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
              ENQUIRY
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal leading-[1.1] text-[#173e32] mb-2.5">
              Tell us what you&apos;re planning
            </h2>
            <p className="text-xs sm:text-sm text-[#4c504b] mb-7">
              Share a few details and our team can help with your enquiry.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:border-[#173e32] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:border-[#173e32] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:border-[#173e32] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                    Enquiry Type
                  </label>
                  <select
                    required
                    value={formData.enquiryType}
                    onChange={(e) =>
                      setFormData({ ...formData, enquiryType: e.target.value })
                    }
                    className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                  >
                    <option value="">Select an option</option>
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                    Number of Guests
                  </label>
                  <input
                    type="number"
                    min={1}
                    placeholder="e.g. 25"
                    value={formData.guests}
                    onChange={(e) =>
                      setFormData({ ...formData, guests: e.target.value })
                    }
                    className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:border-[#173e32] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        preferredDate: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your visit, stay or celebration..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:border-[#173e32] focus:outline-none resize-none"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-6 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors group cursor-pointer"
                >
                  <span>Submit Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              {submitted && (
                <div className="flex items-center gap-2.5 rounded-md bg-[#eae2d3] px-4 py-3 text-xs text-[#173e32]">
                  <CheckCircle2 className="w-4 h-4 text-[#173e32] shrink-0" />
                  <span>
                    Thank you, {formData.fullName}. Your enquiry has been
                    received and our team will reach out shortly.
                  </span>
                </div>
              )}
            </form>

            <p className="text-[10px] text-[#8C7A6B] leading-relaxed mt-5">
              Enquiry types: Day Outing · School Outing · College Outing · Family
              Getaway · Accommodation · Wedding · Birthday / Anniversary ·
              Private Event · Corporate Gathering · General Enquiry
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Location & Directions Band (#eae2d3) */}
      <section
        id="location-directions"
        className="bg-[#eae2d3] py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%] mt-10 scroll-mt-24"
      >
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Map Pin Card */}
          <div className="lg:col-span-7">
            <div className="w-full h-[320px] sm:h-[380px] rounded-xl bg-gradient-to-br from-[#c9d7c5] via-[#d8ddd1] to-[#dcd8ce] border border-[#173e32]/10 flex flex-col items-center justify-center p-6 text-center shadow-2xs">
              <div className="w-12 h-12 rounded-full bg-[#173e32] text-white flex items-center justify-center shadow-md mb-3.5">
                <MapPin className="w-5 h-5" />
              </div>

              <span className="inline-block rounded-full bg-white px-4 py-1.5 text-[11px] font-medium text-[#173e32] shadow-2xs">
                SRIPADA RESORTS{' '}
                <span className="text-[#8C7A6B] font-normal">
                  · pin to be verified
                </span>
              </span>
            </div>
          </div>

          {/* Right Location Copy */}
          <div className="lg:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
              LOCATION
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-normal leading-[1.12] text-[#173e32] mb-3.5">
              Find your way to SRIPADA
            </h2>

            <p className="text-xs sm:text-sm text-[#4c504b] mb-5">
              Visit us at Kommarapudi, near Nellore.
            </p>

            <div className="text-xs sm:text-sm text-[#173e32] leading-relaxed mb-7">
              <p className="font-semibold">SRIPADA RESORTS</p>
              <p className="text-[#4c504b]">Kommarapudi, Nellore</p>
              <p className="text-[#4c504b]">Andhra Pradesh, India</p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Kommarapudi+Nellore+Andhra+Pradesh"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-5 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}