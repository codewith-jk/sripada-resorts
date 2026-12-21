import { Link } from "react-router-dom";

const TERMS_SECTIONS = [
  {
    title: "1. Acceptance Of Terms",
    content: [
      "By accessing or using the SRIPADA RESORTS website, submitting an enquiry, or making a booking for stays, day outings, dining, or events, you agree to be bound by these Terms and Conditions.",
    ],
  },
  {
    title: "2. Enquiries, Bookings & Confirmation",
    content: [
      "Submitting an availability form or enquiry on this website does not constitute a confirmed reservation. Bookings for rooms, day outings, corporate offsites, or celebrations are confirmed only after our team verifies availability and issues confirmation along with applicable payment terms.",
    ],
  },
  {
    title: "3. Check-In, Check-Out & Guest Identification",
    content: [
      "Standard check-in and check-out timings are communicated at the time of booking confirmation. In compliance with local regulations, all adult guests staying overnight must present a valid government-issued photo ID at check-in.",
    ],
  },
  {
    title: "4. Day Outings, Pool & Property Conduct",
    content: [
      "Guests are expected to maintain a respectful, family-friendly environment across the property. Appropriate swimwear is required for the swimming pool, and children must be supervised by an adult at all times near water areas and play zones.",
      "Outside food, prohibited substances, and disruptive behavior that affects other guests are not permitted unless specifically agreed in advance for private events.",
    ],
  },
  {
    title: "5. Events & Celebrations",
    content: [
      "Event setups, lawn bookings, function hall usage, catering, music timings, and decor arrangements must be finalized with SRIPADA management prior to the event date. Any damage to resort property, furnishings, or landscaping caused during a stay or event may be chargeable to the booking party.",
    ],
  },
  {
    title: "6. Cancellations & Rescheduling",
    content: [
      "Cancellation, refund, and date-rescheduling terms vary depending on the booking type (individual stay, group day outing, or private event) and season. Applicable policies will be shared clearly by our reservations team during confirmation.",
    ],
  },
  {
    title: "7. Pricing & Website Content",
    content: [
      "While we strive to keep information, room details, amenities, and images accurate and up to date, SRIPADA RESORTS reserves the right to modify packages, facilities, or policies without prior notice.",
    ],
  },
  {
    title: "8. Governing Law",
    content: [
      "These Terms and Conditions are governed by the laws of India. Any disputes arising in connection with these terms or your visit to SRIPADA RESORTS shall be subject to the jurisdiction of the courts in Nellore, Andhra Pradesh.",
    ],
  },
];

export default function Terms() {
  return (
    <main className="min-h-screen bg-[#f8f6ef] text-[#173e32] pt-36 pb-24 px-[4.5%] max-[900px]:px-[5%]">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 border-b border-[#173e32]/15 pb-8">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2.5">
            LEGAL
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#173e32] mb-3">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs sm:text-sm text-[#6c706b]">
            Last updated: December 2026
          </p>
        </div>

        <div className="space-y-8">
          {TERMS_SECTIONS.map((section) => (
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
              Questions About Our Terms?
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