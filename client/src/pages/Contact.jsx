import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import diningImg from '../assets/dining.png';
import lawnGamesImg from '../assets/lawn-games.png';

const MAPS_URL = 'https://maps.app.goo.gl/RrdH58PezHP8RkR87?g_st=aw';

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
    detail: 'Quick replies for bookings & group quotes',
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
    title: 'Location',
    detail: 'SRIPADA RESORTS, Kommarapudi, Near Narasimha Konda, Nellore',
    ctaLabel: 'Open In Maps',
    href: MAPS_URL,
    external: true,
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

  const buildWhatsAppMessage = () => {
    const lines = [
      'Hi SRIPADA Resorts, I would like to make an enquiry:',
      formData.fullName ? `Name: ${formData.fullName}` : null,
      formData.phone ? `Phone: ${formData.phone}` : null,
      formData.enquiryType ? `Enquiry Type: ${formData.enquiryType}` : null,
      formData.guests ? `Guests: ${formData.guests}` : null,
      formData.preferredDate ? `Preferred Date: ${formData.preferredDate}` : null,
      formData.message ? `Message: ${formData.message}` : null,
    ].filter(Boolean);

    return `https://wa.me/917799910091?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <main className="w-full bg-[#f8f6ef] text-[#173e32] isolate">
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
            <Link to="/" className="hover:text-white transition-colors duration-200">
              Home
            </Link>
            <span>/</span>
            <span className="text-white">Contact Us</span>
          </nav>

          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.26em] text-[#e5be9e] mb-2">
            CONTACT
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-[62px] font-normal leading-[1.08] tracking-tight mb-3">
            Get in touch.
          </h1>

          <p className="text-sm sm:text-[15px] text-white/90 max-w-xl font-light">
            We&apos;d be happy to help you plan your visit, stay or celebration near Narasimha Konda.
          </p>
        </div>
      </section>

      {/* Section 2: Contact Information 4-Card Grid */}
      <section className="pt-20 md:pt-24 pb-10 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CONTACT_CARDS.map(({ title, detail, ctaLabel, href, external, Icon }) => (
            <div
              key={title}
              className="rounded-xl bg-white p-7 shadow-2xs border border-[#173e32]/10 flex flex-col justify-between min-h-[225px] hover:border-[#173e32]/25 transition-colors duration-200"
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
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#173e32] hover:text-[#b98b70] transition-colors duration-200 group"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Split Enquiry Form */}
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
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#e5be9e] mb-2.5">
                DAYS OUT · STAYS · CELEBRATIONS
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal leading-snug max-w-sm">
                Tell us about your plans — we&apos;ll take it from there.
              </h2>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-semibold mb-2">
              ENQUIRY
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] font-normal leading-[1.1] text-[#173e32] mb-2.5">
              Tell us what you&apos;re planning
            </h2>
            <p className="text-xs sm:text-sm text-[#4c504b] mb-7">
              Share a few details and our team will respond with availability and pricing.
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

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-6 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors duration-200 group cursor-pointer"
                >
                  <span>Submit Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <a
                  href={buildWhatsAppMessage()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#173e32]/25 bg-white px-5 py-3 text-xs font-medium text-[#173e32] hover:border-[#173e32] transition-colors duration-200"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#b98b70]" />
                  <span>Send via WhatsApp</span>
                </a>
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
          </div>
        </div>
      </section>

      {/* Section 4: Location & Directions Band */}
      <section
        id="location-directions"
        className="bg-[#eae2d3] py-20 md:py-24 px-[4.5%] max-[900px]:px-[5%] mt-10 scroll-mt-24"
      >
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Map Pin Card */}
          <div className="lg:col-span-7">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="group w-full h-[320px] sm:h-[380px] rounded-xl bg-gradient-to-br from-[#c9d7c5] via-[#d8ddd1] to-[#dcd8ce] border border-[#173e32]/12 flex flex-col items-center justify-center p-6 text-center shadow-2xs hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-[#173e32] text-white flex items-center justify-center shadow-md mb-4 group-hover:scale-105 transition-transform duration-200">
                <MapPin className="w-6 h-6" />
              </div>

              <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-medium text-[#173e32] shadow-2xs">
                <span>SRIPADA RESORTS · Kommarapudi</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#b98b70]" />
              </span>
              <span className="text-[11px] text-[#4c504b] mt-3">
                Click to open exact directions in Google Maps
              </span>
            </a>
          </div>

          {/* Right Location Copy */}
          <div className="lg:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-semibold mb-2.5">
              LOCATION
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-normal leading-[1.12] text-[#173e32] mb-3.5">
              Find your way to SRIPADA
            </h2>

            <p className="text-xs sm:text-sm text-[#4c504b] mb-6 leading-relaxed">
              Peacefully located at Kommarapudi, near Narasimha Konda—an easy drive from Nellore city.
            </p>

            <div className="space-y-3 border-y border-[#173e32]/12 py-5 mb-7 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#173e32]">SRIPADA RESORTS</p>
                  <p className="text-[#4c504b]">Kommarapudi, Near Narasimha Konda</p>
                  <p className="text-[#4c504b]">Nellore, Andhra Pradesh, India</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#b98b70] shrink-0 mt-0.5" />
                <div className="text-[#4c504b]">
                  <p className="font-medium text-[#173e32]">Visiting Hours</p>
                  <p>Day Outings: 9:30 AM – 6:30 PM · Stay Check-in: 11:00 AM</p>
                </div>
              </div>
            </div>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[#173e32] px-6 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors duration-200"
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