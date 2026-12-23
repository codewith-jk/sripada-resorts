import { Link } from "react-router-dom";

const announcements = [
  "Pool & college day outings now open for enquiries",
  "Weddings, haldi, birthdays & family functions plan your event with us",
  "Standard, Premium & Luxury stays in Kommarapudi, near Nellore",
];

const AnnouncementBar = () => {
  return (
    <div className="relative z-50 flex h-[35px] w-full items-center overflow-hidden bg-[#173e32] text-[#f8f6ef]">
      <div className="flex h-full w-max animate-marquee items-center whitespace-nowrap hover:[animation-play-state:paused]">
        {[...announcements, ...announcements].map((item, index) => (
          <div
            key={index}
            className="flex shrink-0 items-center gap-5 pr-5"
          >
            <span className="text-[11.5px] tracking-wide">{item}</span>

            <Link
              to="/booking"
              className="flex h-[23px] items-center rounded-[4px] bg-[#e9e4d5] px-4 text-[10.5px] font-semibold text-[#173e32] transition hover:bg-white cursor-pointer"
            >
              Book Now
            </Link>

            <span className="text-[15px] text-[#c9a77b]">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;