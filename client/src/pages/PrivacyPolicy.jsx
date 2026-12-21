import { Link } from "react-router-dom";

const PRIVACY_SECTIONS = [
  {
    title: "1. Information We Collect",
    content: [
      "When you submit an enquiry, request availability, or contact SRIPADA RESORTS through our website, phone, or WhatsApp, we may collect personal details including your full name, phone number, email address, preferred dates, guest count, and any special event or stay requirements you choose to share.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    content: [
      "We use the information you provide solely to respond to your enquiries, confirm room or event availability, coordinate day outings and dining preferences, share booking confirmations, and improve our guest services.",
      "We do not sell, rent, or trade your personal information to third-party marketers.",
    ],
  },
  {
    title: "3. Communication & Enquiries",
    content: [
      "By submitting a form or reaching out via phone or WhatsApp (+91 77999 10091), you consent to our team contacting you regarding your booking, event quote, or guest stay. You may request us to stop promotional communication at any time by contacting us directly.",
    ],
  },
  {
    title: "4. Cookies & Basic Website Analytics",
    content: [
      "Our website may use standard browser storage or basic analytics tools to remember UI preferences and understand general visitor traffic so we can improve site performance and usability.",
    ],
  },
  {
    title: "5. Data Protection & Retention",
    content: [
      "We take reasonable administrative and technical measures to safeguard the personal details submitted through our website. Guest and enquiry records are retained only for as long as needed to fulfill your visit, comply with applicable legal requirements, or resolve disputes.",
    ],
  },
  {
    title: "6. Third-Party Links",
    content: [
      "Our website includes links to external services such as Google Maps, WhatsApp, Instagram, and Facebook. We are not responsible for the privacy practices or content of those third-party websites.",
    ],
  },
  {
    title: "7. Your Rights & Contact",
    content: [
      "If you would like to update, correct, or request deletion of your personal information shared with us, please contact us using the details below.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#f8f6ef] text-[#173e32] pt-36 pb-24 px-[4.5%] max-[900px]:px-[5%]">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 border-b border-[#173e32]/15 pb-8">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
            LEGAL
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#173e32] mb-3">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-[#6c706b]">
            Last updated: December 2026
          </p>
        </div>

        <div className="space-y-8">
          {PRIVACY_SECTIONS.map((section) => (
            <section
              key={section.title}
              className="rounded-xl bg-white p-6 sm:p-8 border border-[#173e32]/10 shadow-2xs"
            >
              <h2 className="font-serif text-2xl font-normal text-[#173e32] mb-3">
                {section.title}
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-[#4c504b] leading-relaxed">
                {section.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-xl bg-[#173e32] text-[#f8f6ef] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="text-xs sm:text-sm leading-relaxed">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#d4a98c] mb-1.5">
              Contact Us
            </p>
            <p className="text-white/90 font-medium">
              SRIPADA RESORTS, Near Narasimha Konda, Kommarapudi, Nellore, Andhra Pradesh, India.
            </p>
            <p className="text-white/75 mt-1">
              Phone: +91 77999 10091 · Email: hello@sripadaresort.com
            </p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 inline-flex items-center justify-center rounded-sm bg-[#f8f6ef] px-5 py-2.5 text-xs font-semibold text-[#173e32] hover:bg-white transition-colors"
          >
            Contact Team
          </Link>
        </div>
      </div>
    </main>
  );
}