import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Copy,
  CreditCard,
  Download,
  FileText,
  Info,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  ShieldCheck,
  User,
  Wallet,
  Zap,
} from 'lucide-react';
import roomStandardImg from '../assets/room-standard.png';
import roomPremiumImg from '../assets/room-premium.png';
import poolImg from '../assets/pool.png';
import { getRooms, getRoomAvailability } from "../services/roomService";

const ADD_ONS = [
  {
    id: 'extraBed',
    title: 'Extra bed',
    subtitle: 'Subject to room capacity (per night)',
    priceText: 'Price on request',
  },
  {
    id: 'bonfire',
    title: 'Evening bonfire',
    subtitle: 'Private group setup after sunset',
    priceText: 'Price on request',
  },
  {
    id: 'decor',
    title: 'Celebration decor',
    subtitle: 'Flowers, balloons and cake table',
    priceText: 'Price on request',
  },
];

const UPI_APPS = ['Google Pay', 'PhonePe', 'Paytm', 'BHIM'];

export default function Booking() {
  const { state } = useLocation();
  const [step, setStep] = useState(1); // 1 | 2 | 3

  // Step 1: Stay & guest details
  const [checkIn, setCheckIn] = useState(state?.checkIn || '2026-12-12');
  const [checkOut, setCheckOut] = useState(state?.checkOut || '2026-12-14');
  const [adults, setAdults] = useState(state?.adults || '2');
  const [children, setChildren] = useState(state?.children || '1');
  const [selectedRoomId, setSelectedRoomId] = useState(
    state?.roomId || 'standard'
  );
  const [selectedAcType, setSelectedAcType] = useState('AC');
  const [extraMattress, setExtraMattress] = useState(false);
  const [showFullPriceDetails, setShowFullPriceDetails] = useState(false);

  // Live room data from the backend
  const [roomOptions, setRoomOptions] = useState([]);
  const [roomsLoading, setRoomsLoading] = useState(true);
  const [roomsError, setRoomsError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchRoomData = async () => {
      try {
        setRoomsLoading(true);
        setRoomsError('');

        const [roomsResponse, availabilityResponse] = await Promise.all([
          getRooms(),
          getRoomAvailability(),
        ]);

        const availabilityData = availabilityResponse.availability || [];
        const availabilityByCategory = new Map(
          availabilityData.map((item) => [item.category, item])
        );

        const imageByCategory = {
          standard: roomStandardImg,
          premium: roomPremiumImg,
          luxury: poolImg,
        };

        console.log("ROOMS API RESPONSE:", roomsResponse);
        console.log("AVAILABILITY API RESPONSE:", availabilityResponse);

        console.log(
          "OPERATIONAL ROOMS:",
          (roomsResponse.rooms || []).filter(
            (room) => room.isActive && room.status === "operational"
          )
        );

        
        const mappedRooms = (roomsResponse.rooms || [])
          .filter((room) => room.isActive)
          .map((room) => {
            const currentAvailability = availabilityByCategory.get(room.category);

            return {
              id: room.category,
              databaseId: room._id,
              name: room.name,
              specs: `≈ ${room.areaSqFt} sq. ft. · ${(room.amenities || []).join(' · ')}`,
              badges: room.amenities || [],
              acOptions: room.airConditioningOptions || [],
              tariffs: room.tariffs || {},
              image: imageByCategory[room.category] || roomStandardImg,
              // AC and Non-AC share the same category inventory.
              vacantRooms: currentAvailability?.vacantRooms ?? room.vacantCount ?? null,
              totalRooms: room.listedInventoryCount,
              status: room.status,
            };
          });


        if (!isMounted) return;
        setRoomOptions(mappedRooms);

        const requestedRoomExists = mappedRooms.some(
          (room) => room.id === state?.roomId
        );
        if (!requestedRoomExists && mappedRooms.length > 0) {
          setSelectedRoomId(mappedRooms[0].id);
        }
      } catch (error) {
        if (!isMounted) return;
        console.error('Room loading error:', error);
        setRoomsError(
          error.response?.data?.message ||
          'Unable to load room information. Please try again.'
        );
      } finally {
        if (isMounted) setRoomsLoading(false);
      }
    };

    fetchRoomData();
    return () => {
      isMounted = false;
    };
  }, [state?.roomId]);

  const [guest, setGuest] = useState({
    fullName: state?.fullName || 'Ravi Kumar',
    email: 'ravi.kumar@email.com',
    mobile: state?.mobile || '+91 XXXXX XXXXX',
    arrivalTime: '',
    specialRequests: '',
  });

const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [step1Error, setStep1Error] = useState('');
  const checkInInputRef = useRef(null);

  // Step 2: Payment
  const [holdSeconds, setHoldSeconds] = useState(10 * 60 - 18); // 09:42 left
  const [paymentPlan, setPaymentPlan] = useState('advance'); // 'full' | 'advance'
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' | 'card' | 'netbanking' | 'wallet'
  const [selectedUpiApp, setSelectedUpiApp] = useState('Google Pay');
  const [upiId, setUpiId] = useState('');
  const [upiVerified, setUpiVerified] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    nameOnCard: '',
  });
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [selectedWallet, setSelectedWallet] = useState('Paytm Wallet');
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [step2Error, setStep2Error] = useState('');

  // Step 3: Confirmation
  const [copiedId, setCopiedId] = useState(false);
  const [receiptDownloaded, setReceiptDownloaded] = useState(false);
  const bookingId = 'SRP-2612-0148';

  useEffect(() => {
    if (step !== 2) return;
    const timer = window.setInterval(() => {
      setHoldSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [step]);

  const activeRoom =
    roomOptions.find((room) => room.id === selectedRoomId) ||
    roomOptions[0] || {
      id: '',
      name: 'No room selected',
      specs: 'Room information is currently unavailable',
      badges: [],
      acOptions: [],
      tariffs: {},
      image: roomStandardImg,
      vacantRooms: null,
      totalRooms: 0,
      status: 'not-available',
    };

  const nightsCount = (() => {
    if (!checkIn || !checkOut) return 0;
    const [sy, sm, sd] = checkIn.split('-').map(Number);
    const [ey, em, ed] = checkOut.split('-').map(Number);
    const start = new Date(sy, sm - 1, sd);
    const end = new Date(ey, em - 1, ed);
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  })();

  const selectedTariffKey = selectedAcType === 'AC' ? 'ac' : 'nonAc';
  const nightlyBreakdown = (() => {
    if (!checkIn || !checkOut || nightsCount <= 0) return [];
    const [year, month, day] = checkIn.split('-').map(Number);
    const cursor = new Date(year, month - 1, day);
    return Array.from({ length: nightsCount }, (_, index) => {
      const night = new Date(cursor);
      night.setDate(cursor.getDate() + index);
      const weekday = night.getDay();
      // Client-confirmed tariff calendar: Friday, Saturday and Sunday are weekend.
      const period = [0, 5, 6].includes(weekday) ? 'weekend' : 'weekday';
      const rawPrice = activeRoom.tariffs?.[period]?.[selectedTariffKey];
      return {
        date: night,
        period,
        price: typeof rawPrice === 'number' ? rawPrice : null,
      };
    });
  })();

  const hasCompleteTariff =
    nightlyBreakdown.length > 0 &&
    nightlyBreakdown.every((night) => night.price !== null);
  const selectedNightlyPrice =
    nightlyBreakdown.length > 0 && nightlyBreakdown[0].price !== null
      ? nightlyBreakdown[0].price
      : null;

  const toggleAddOn = (id) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const formatDisplayDate = (isoDate, fallback) => {
    if (!isoDate) return fallback;
    const parsed = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return fallback;
    return parsed.toLocaleDateString('en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const guestsSummaryText = (() => {
    const a = Number(adults) || 0;
    const c = Number(children) || 0;
    const parts = [];
    if (a > 0) parts.push(`${a} ${a === 1 ? 'adult' : 'adults'}`);
    if (c > 0) parts.push(`${c} ${c === 1 ? 'child' : 'children'}`);
    return parts.length > 0 ? parts.join(', ') : '2 adults, 1 child';
  })();

  const activeAddOnTitles = ADD_ONS.filter((a) =>
    selectedAddOns.includes(a.id)
  ).map((a) => a.title);

  // Occupancy: base tariff includes up to 2 adults + 1 child.
  // Maximum occupancy is 4 guests per room.
  const adultCount = Number(adults) || 0;
  const childCount = Number(children) || 0;
  const extraAdults = Math.max(0, adultCount - 2);
  const extraChildren = Math.max(0, childCount - 1);
  const extraAdultRate = activeRoom.id === 'luxury' ? 1500 : activeRoom.id === 'premium' ? 1000 : 0;
  const extraAdultPerNight = extraAdults * extraAdultRate;
  const extraChildPerNight = extraChildren * 500;
  const extraMattressPerNight = extraMattress && ['premium', 'luxury'].includes(activeRoom.id) ? 500 : 0;

  const roomSubtotal = hasCompleteTariff
    ? nightlyBreakdown.reduce((sum, night) => sum + night.price, 0)
    : 0;
  const guestExtrasSubtotal = (extraAdultPerNight + extraChildPerNight) * nightsCount;
  const mattressSubtotal = extraMattressPerNight * nightsCount;
  // Other optional experiences remain quote-on-request until management approves rates.
  const addOnsSubtotal = 0;
  const taxableSubtotal = roomSubtotal + guestExtrasSubtotal + mattressSubtotal + addOnsSubtotal;
  const taxesSubtotal = Math.round(taxableSubtotal * 0.06);
  const totalBookingAmount = taxableSubtotal + taxesSubtotal;
  const advanceAmount = Math.round(totalBookingAmount * 0.5);
  const balanceAmount = totalBookingAmount - advanceAmount;
  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString('en-IN')}`;
  const formatTariff = (amount) =>
    typeof amount === 'number' && Number.isFinite(amount)
      ? formatCurrency(amount)
      : 'Not available';
  const payableNowNumeric =
    paymentPlan === 'full' ? totalBookingAmount : advanceAmount;

  const formattedHoldTimer = `${String(Math.floor(holdSeconds / 60)).padStart(
    2,
    '0'
  )}:${String(holdSeconds % 60).padStart(2, '0')}`;

  const handleContinueToPayment = (e) => {
    e.preventDefault();
    if (!guest.fullName.trim() || !guest.email.trim()) {
      setStep1Error('Please enter guest full name and email to continue.');
      return;
    }
    if (!checkIn || !checkOut || nightsCount <= 0) {
      setStep1Error('Please select a valid check-in and check-out date.');
      return;
    }
    if (!activeRoom.id || activeRoom.status !== 'operational' || activeRoom.vacantRooms < 1) {
      setStep1Error('This accommodation is not currently available for online booking. Please choose an operational room or contact the resort.');
      return;
    }
    if (!activeRoom.acOptions.includes(selectedAcType)) {
      setStep1Error('Please select a valid AC / Non-AC room option.');
      return;
    }
    if (adultCount + childCount > 4) {
      setStep1Error('A maximum of 4 guests is allowed per room.');
      return;
    }
    if (activeRoom.id === 'standard' && adultCount > 2) {
      setStep1Error('Standard Rooms allow a maximum of 2 adults. Please reduce adults or choose Premium / Luxury.');
      return;
    }
    if (!hasCompleteTariff || roomSubtotal <= 0) {
      setStep1Error('The selected room tariff is not configured for all selected dates. Please contact the resort.');
      return;
    }
    setStep1Error('');
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmPayment = (e) => {
    e.preventDefault();
    if (!agreedTerms) {
      setStep2Error(
        'Please agree to the booking terms, cancellation policy and privacy policy.'
      );
      return;
    }
    setStep2Error('Online payment is not connected yet. No payment has been processed and no booking has been confirmed. The booking API and payment gateway must be integrated before enabling confirmation.');
  };

  const handleCopyBookingId = () => {
    navigator.clipboard?.writeText(bookingId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const handleDownloadReceipt = () => {
    const content = [
      `SRIPADA RESORTS - STAY BOOKING RECEIPT`,
      `Booking ID: ${bookingId}`,
      `Status: Confirmed`,
      `Room: ${activeRoom.name} (${selectedAcType}) - ${activeRoom.specs}`,
      `Check-in: ${formatDisplayDate(checkIn, 'Fri, 12 Dec 2026')}`,
      `Check-out: ${formatDisplayDate(checkOut, 'Sun, 14 Dec 2026')}`,
      `Guests: ${guestsSummaryText} · 1 room · ${nightsCount} nights`,
      `Total: ${formatCurrency(totalBookingAmount)} (includes 6% tax)`,
      `Add-ons: ${activeAddOnTitles.length ? activeAddOnTitles.join(', ') : 'None'}`,
      `Booked by: ${guest.fullName} (${guest.email})`,
      `Location: SRIPADA Resorts, Kommarapudi, Nellore, Andhra Pradesh`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${bookingId}-receipt.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setReceiptDownloaded(true);
    setTimeout(() => setReceiptDownloaded(false), 2500);
  };

  const handleAddToCalendar = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Sripada Resorts//Stay Booking//EN',
      'BEGIN:VEVENT',
      `UID:${bookingId}@sripadaresorts.com`,
      `SUMMARY:Stay at SRIPADA Resorts - ${activeRoom.name}`,
      'LOCATION:SRIPADA Resorts, Kommarapudi, Nellore, Andhra Pradesh',
      `DESCRIPTION:Booking ID ${bookingId} for ${guestsSummaryText}.`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], {
      type: 'text/calendar;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${bookingId}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const firstName = (guest.fullName || 'Ravi').trim().split(/\s+/)[0];

  return (
    <main className="w-full bg-[#f8f6ef] text-[#173e32] pt-28 sm:pt-32">
      {/* Top Page Header & 3-Step Progress Bar */}
      <section className="bg-[#f8f6ef] border-b border-[#173e32]/10 py-8 sm:py-10 px-[4.5%] max-[900px]:px-[5%]">
        <div className="max-w-[1380px] mx-auto">
          {step < 3 ? (
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <nav
                  aria-label="Breadcrumb"
                  className="text-xs text-[#6c706b] mb-2.5 flex items-center gap-2"
                >
                  <Link to="/" className="hover:text-[#173e32] transition-colors">
                    Home
                  </Link>
                  <span>/</span>
                  <Link
                    to="/stay"
                    className="hover:text-[#173e32] transition-colors"
                  >
                    Stay
                  </Link>
                  <span>/</span>
                  <span className="text-[#173e32]">
                    {step === 1 ? 'Booking' : 'Booking / Payment'}
                  </span>
                </nav>

                <h1 className="font-serif text-4xl sm:text-5xl md:text-[54px] font-normal text-[#173e32] leading-[1.08] mb-2">
                  {step === 1 ? 'Complete your booking' : 'Secure payment'}
                </h1>

                <p className="text-xs sm:text-sm text-[#4c504b]">
                  {step === 1
                    ? 'Review your stay, choose a room and add guest details.'
                    : "Choose how you'd like to pay. Your payment details are encrypted."}
                </p>
              </div>

              {/* 3-Step Indicator */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#173e32] text-white text-[11px] font-medium flex items-center justify-center">
                    {step > 1 ? <Check className="w-3.5 h-3.5" /> : '1'}
                  </span>
                  <span
                    className={
                      step === 1
                        ? 'font-medium text-[#173e32]'
                        : 'text-[#173e32]'
                    }
                  >
                    Stay &amp; guest details
                  </span>
                </div>

                <span className="w-8 sm:w-12 h-[1px] bg-[#173e32]/20" />

                <div className="flex items-center gap-2">
                  <span
                    className={`w-6 h-6 rounded-full text-[11px] font-medium flex items-center justify-center border ${
                      step >= 2
                        ? 'bg-[#173e32] text-white border-[#173e32]'
                        : 'bg-white text-[#8C7A6B] border-[#173e32]/20'
                    }`}
                  >
                    {step > 2 ? <Check className="w-3.5 h-3.5" /> : '2'}
                  </span>
                  <span
                    className={
                      step >= 2
                        ? 'font-medium text-[#173e32]'
                        : 'text-[#8C7A6B]'
                    }
                  >
                    Payment
                  </span>
                </div>

                <span className="w-8 sm:w-12 h-[1px] bg-[#173e32]/20" />

                <div className="flex items-center gap-2">
                  <span
                    className={`w-6 h-6 rounded-full text-[11px] font-medium flex items-center justify-center border ${
                      step === 3
                        ? 'bg-[#173e32] text-white border-[#173e32]'
                        : 'bg-white text-[#8C7A6B] border-[#173e32]/20'
                    }`}
                  >
                    3
                  </span>
                  <span
                    className={
                      step === 3
                        ? 'font-medium text-[#173e32]'
                        : 'text-[#8C7A6B]'
                    }
                  >
                    Confirmation
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* Step 3 Centered Stepper */
            <div className="flex items-center justify-center gap-3 sm:gap-5 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#173e32] text-white flex items-center justify-center">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span className="font-medium text-[#173e32]">
                  Stay &amp; guest details
                </span>
              </div>

              <span className="w-8 sm:w-14 h-[1px] bg-[#173e32]/30" />

              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#173e32] text-white flex items-center justify-center">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span className="font-medium text-[#173e32]">Payment</span>
              </div>

              <span className="w-8 sm:w-14 h-[1px] bg-[#173e32]/30" />

              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#173e32] text-white flex items-center justify-center">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span className="font-medium text-[#173e32]">
                  Confirmation
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* STEP 1: STAY & GUEST DETAILS */}
      {step === 1 && (
        <section className="py-10 md:py-14 px-[4.5%] max-[900px]:px-[5%]">
          <form
            onSubmit={handleContinueToPayment}
            className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Main Column (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              {/* 1 Your stay */}
              <div className="rounded-xl bg-white p-6 sm:p-8 shadow-2xs border border-[#173e32]/8">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#f3efe6] text-[#173e32] text-xs font-medium flex items-center justify-center">
                      1
                    </span>
                    <h2 className="font-serif text-2xl font-normal text-[#173e32]">
                      Your stay
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => checkInInputRef.current?.showPicker?.()}
                    className="text-xs font-medium text-[#173e32] underline underline-offset-2 hover:text-[#2b5e4e] cursor-pointer"
                  >
                    Change dates
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <label className="block text-[11px] font-medium text-[#4c504b] mb-1.5">
                      Check-in
                    </label>
                    <input
                      ref={checkInInputRef}
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#4c504b] mb-1.5">
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#4c504b] mb-1.5">
                      Adults (12+ years)
                    </label>
                    <select
                      value={adults}
                      onChange={(e) => { const next = Number(e.target.value); if (next + Number(children) <= 4) setAdults(String(next)); }}
                      className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                    >
                      {[1, 2, 3, 4].filter((n) => n + Number(children) <= 4 && (activeRoom.id !== 'standard' || n <= 2)).map((n) => (
                        <option key={n} value={String(n)}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#4c504b] mb-1.5">
                      Children (1–12 years)
                    </label>
                    <select
                      value={children}
                      onChange={(e) => { const next = Number(e.target.value); if (Number(adults) + next <= 4) setChildren(String(next)); }}
                      className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                    >
                      {[0, 1, 2, 3].filter((n) => Number(adults) + n <= 4).map((n) => (
                        <option key={n} value={String(n)}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] text-[#6c706b]">
                  <p className="flex items-center gap-2 font-medium text-[#173e32]">
                    <span className="inline-block w-2 h-2 rounded-full bg-[#2b7a5b]" />
                    <span>
                      {nightsCount} {nightsCount === 1 ? 'night' : 'nights'} · Check-in 11:00 AM · Check-out 10:00 AM
                    </span>
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {['Free breakfast', 'Pool', 'Rain dance', 'Games'].map(
                      (perk) => (
                        <span
                          key={perk}
                          className="rounded-full bg-[#eae2d3]/75 px-2.5 py-0.5 text-[10px] font-medium text-[#173e32]"
                        >
                          {perk}
                        </span>
                      )
                    )}
                  </div>
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-[#6c706b]">Base tariff includes 2 adults and 1 child. Extra child: ₹500 per night. Extra adult: {activeRoom.id === 'luxury' ? '₹1,500' : activeRoom.id === 'premium' ? '₹1,000' : 'not permitted in Standard Room'} per night. Maximum 4 guests per room.</p>
                {['premium', 'luxury'].includes(activeRoom.id) && (
                  <div className="mt-4 rounded-lg border border-[#173e32]/12 p-3.5">
                    <p className="text-[11px] font-medium text-[#173e32] mb-2">Extra mattress · ₹500 per night</p>
                    <div className="flex flex-wrap gap-4 text-xs text-[#4c504b]">
                      <label className="inline-flex items-center gap-2 cursor-pointer"><input type="radio" name="extra-mattress" checked={extraMattress} onChange={() => setExtraMattress(true)} className="accent-[#173e32]" /> Yes, add mattress</label>
                      <label className="inline-flex items-center gap-2 cursor-pointer"><input type="radio" name="extra-mattress" checked={!extraMattress} onChange={() => setExtraMattress(false)} className="accent-[#173e32]" /> No</label>
                    </div>
                    <p className="mt-2 text-[10px] text-[#8C7A6B]">Subject to availability and resort approval.</p>
                  </div>
                )}
              </div>

              {/* 2 Choose your room */}
              <div className="rounded-xl bg-white p-6 sm:p-8 shadow-2xs border border-[#173e32]/8">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#f3efe6] text-[#173e32] text-xs font-medium flex items-center justify-center">
                      2
                    </span>
                    <h2 className="font-serif text-2xl font-normal text-[#173e32]">
                      Choose your room
                    </h2>
                  </div>

                  <span className="text-[11px] text-[#8C7A6B]">
                    Select your preferred room type
                  </span>
                </div>

                <div className="space-y-4">
                  {roomsLoading ? (
                    <p className="py-6 text-center text-xs text-[#6c706b]">
                      Loading available rooms...
                    </p>
                  ) : roomsError ? (
                    <p className="rounded-md bg-red-50 px-4 py-3 text-xs text-red-700">
                      {roomsError}
                    </p>
                  ) : roomOptions.length === 0 ? (
                    <p className="rounded-md bg-[#f3efe6] px-4 py-3 text-xs text-[#6c706b]">
                      No operational rooms are currently available for online selection. Please contact SRIPADA RESORTS.
                    </p>
                  ) : roomOptions.map((room) => {
                    const isSelected = room.id === selectedRoomId;
                    return (
                      <div
                        key={room.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          setSelectedRoomId(room.id);
                          if (!['premium', 'luxury'].includes(room.id)) setExtraMattress(false);
                          setSelectedAcType(room.acOptions.includes('AC') ? 'AC' : (room.acOptions[0] || 'AC'));
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedRoomId(room.id);
                            if (!['premium', 'luxury'].includes(room.id)) setExtraMattress(false);
                            setSelectedAcType(room.acOptions.includes('AC') ? 'AC' : (room.acOptions[0] || 'AC'));
                          }
                        }}
                        className={`rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all cursor-pointer border ${
                          isSelected
                            ? 'border-[#173e32] bg-[#faf9f5] shadow-2xs'
                            : 'border-[#173e32]/12 bg-white hover:border-[#173e32]/35'
                        }`}
                      >
                        <div className="flex items-start sm:items-center gap-4">
                          <img
                            src={room.image}
                            alt={room.name}
                            className="w-24 h-20 rounded-lg object-cover shrink-0"
                          />

                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <h3 className="font-serif text-xl font-normal text-[#173e32]">
                                {room.name}
                              </h3>
                              {isSelected && (
                                <span className="rounded-full bg-[#eae2d3] px-2.5 py-0.5 text-[10px] font-medium text-[#173e32]">
                                  Selected
                                </span>
                              )}
                            </div>

                            <p className="text-xs text-[#6c706b] mb-2.5">
                              {room.specs}
                            </p>
                            <p className={`text-[11px] font-medium mb-2 ${room.vacantRooms > 0 && room.status === 'operational' ? 'text-[#31765c]' : 'text-[#8C7A6B]'}`}>
                              {room.status !== 'operational'
                                ? 'Currently not available for booking'
                                : room.vacantRooms === null
                                  ? 'Availability being updated'
                                  : `${room.vacantRooms} Rooms Available`}
                            </p>
                            {isSelected && room.acOptions.length > 0 && (
                              <div className="mt-3 max-w-[190px]" onClick={(event) => event.stopPropagation()}>
                                <span className="block text-[10px] font-medium text-[#6c706b] mb-2">Choose room type</span>
                                <div className="flex flex-wrap gap-2">
                                  {room.acOptions.map((option) => (
                                    <label key={option} className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs cursor-pointer transition-colors ${selectedAcType === option ? 'border-[#173e32] bg-[#eae2d3]/70 text-[#173e32]' : 'border-[#173e32]/20 bg-white text-[#6c706b]'}`}>
                                      <input type="radio" name={`ac-type-${room.id}`} value={option} checked={selectedAcType === option} onChange={() => setSelectedAcType(option)} className="accent-[#173e32]" />
                                      {option}
                                    </label>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#173e32]/10">
                          <span className="text-[10px] text-[#8C7A6B]">
                            {isSelected ? `${selectedAcType} selected` : 'Select room'}
                          </span>


                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              isSelected
                                ? 'border-[#173e32]'
                                : 'border-[#173e32]/30'
                            }`}
                          >
                            {isSelected && (
                              <span className="w-2 h-2 rounded-full bg-[#173e32]" />
                            )}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3 Guest details */}
              <div className="rounded-xl bg-white p-6 sm:p-8 shadow-2xs border border-[#173e32]/8">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#f3efe6] text-[#173e32] text-xs font-medium flex items-center justify-center">
                      3
                    </span>
                    <h2 className="font-serif text-2xl font-normal text-[#173e32]">
                      Guest details
                    </h2>
                  </div>

                  <span className="text-[11px] text-[#8C7A6B]">
                    Logged in as {guest.fullName || 'Ravi Kumar'}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                        Full name
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={guest.fullName}
                          onChange={(e) =>
                            setGuest({ ...guest, fullName: e.target.value })
                          }
                          className="w-full rounded-md border border-[#173e32]/15 bg-white pl-3.5 pr-9 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                        />
                        <User className="w-4 h-4 text-[#8C7A6B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                        Email
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          required
                          value={guest.email}
                          onChange={(e) =>
                            setGuest({ ...guest, email: e.target.value })
                          }
                          className="w-full rounded-md border border-[#173e32]/15 bg-white pl-3.5 pr-9 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                        />
                        <Mail className="w-4 h-4 text-[#8C7A6B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                        Mobile number
                      </label>
                      <input
                        type="text"
                        required
                        value={guest.mobile}
                        onChange={(e) =>
                          setGuest({ ...guest, mobile: e.target.value })
                        }
                        className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                        Estimated arrival
                      </label>
                      <div className="relative">
                        <select
                          value={guest.arrivalTime}
                          onChange={(e) =>
                            setGuest({ ...guest, arrivalTime: e.target.value })
                          }
                          className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                        >
                          <option value="">Select arrival window</option>
                          <option value="11:00 AM (Standard Check-in)">
                            11:00 AM (Standard Check-in)
                          </option>
                          <option value="12:00 PM - 3:00 PM (Afternoon)">
                            12:00 PM – 3:00 PM (Afternoon)
                          </option>
                          <option value="3:00 PM - 7:00 PM (Evening)">
                            3:00 PM – 7:00 PM (Evening)
                          </option>
                          <option value="Before 11:00 AM (Early Access Request)">
                            Before 11:00 AM (Early Access — extra charges apply)
                          </option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                      Special requests (optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Celebrating an anniversary, early check-in, dietary needs..."
                      value={guest.specialRequests}
                      onChange={(e) =>
                        setGuest({
                          ...guest,
                          specialRequests: e.target.value,
                        })
                      }
                      className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2.5 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:border-[#173e32] focus:outline-none resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* 4 Add-ons */}
              <div className="rounded-xl bg-white p-6 sm:p-8 shadow-2xs border border-[#173e32]/8">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#f3efe6] text-[#173e32] text-xs font-medium flex items-center justify-center">
                      4
                    </span>
                    <h2 className="font-serif text-2xl font-normal text-[#173e32]">
                      Add-ons
                    </h2>
                  </div>

                  <span className="text-[11px] text-[#8C7A6B]">Optional · rates on request</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {ADD_ONS.map((addon) => {
                    const checked = selectedAddOns.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddOn(addon.id)}
                        className={`text-left rounded-xl p-4 border transition-all flex flex-col justify-between gap-3 cursor-pointer ${
                          checked
                            ? 'border-[#173e32] bg-[#faf9f5]'
                            : 'border-[#173e32]/12 bg-white hover:border-[#173e32]/30'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-serif text-base font-normal text-[#173e32]">
                              {addon.title}
                            </p>
                            <p className="text-[11px] text-[#6c706b] mt-0.5">
                              {addon.subtitle}
                            </p>
                          </div>

                          <span
                            className={`w-4 h-4 rounded-xs flex items-center justify-center shrink-0 mt-0.5 ${
                              checked
                                ? 'bg-[#173e32] text-white'
                                : 'border border-[#173e32]/30 bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3 stroke-[2.5]" />}
                          </span>
                        </div>

                        <p className="text-xs font-medium text-[#173e32]">
                          {addon.priceText}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-[#9b4d3c]/25 bg-[#fff8f5] p-5 sm:p-6">
                <h3 className="text-xs font-bold tracking-[0.12em] text-[#8e382c] mb-3">IMPORTANT NOTICE</h3>
                <ul className="list-disc pl-4 space-y-2 text-[11px] leading-relaxed text-[#4c504b]">
                  <li>Unmarried couples are strictly not permitted.</li>
                  <li>Entry is restricted to married couples only. Valid proof of marriage may be required at the time of check-in.</li>
                  <li>No refund will be issued if entry is denied due to non-compliance with this policy, including unmarried couples or unrelated guests.</li>
                </ul>
                <p className="mt-3 text-[11px] font-semibold leading-relaxed text-[#8e382c]">Please ensure you meet the eligibility requirements before making a booking.</p>
              </div>

              {/* Verification Footnote Bar */}
              <div className="rounded-lg bg-[#eae2d3]/80 px-4 py-3 text-[11px] text-[#4c504b] flex items-center gap-2.5">
                <Info className="w-4 h-4 text-[#173e32] shrink-0" />
                <span>
                  Your booking is confirmed once payment is complete. Room
                  availability is verified by the SRIPADA team.
                </span>
              </div>

              {step1Error && (
                <p className="rounded-md bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
                  {step1Error}
                </p>
              )}
            </div>

            {/* Right Sticky Summary Column (4 cols) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <div className="rounded-xl bg-white overflow-hidden shadow-sm border border-[#173e32]/10">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={activeRoom.image}
                    alt={activeRoom.name}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="p-6">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#8C7A6B] mb-1">
                    YOUR BOOKING
                  </p>
                  <h3 className="font-serif text-2xl font-normal text-[#173e32] mb-1">
                    {activeRoom.name}
                  </h3>
                  <p className="text-[11px] text-[#6c706b] pb-4 border-b border-[#173e32]/10">
                    {activeRoom.specs}
                  </p>

                  <dl className="py-4 space-y-2.5 text-xs border-b border-[#173e32]/10">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#6c706b]">Check-in</dt>
                      <dd className="font-medium text-[#173e32]">
                        {formatDisplayDate(checkIn, 'Fri, 12 Dec 2026')}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#6c706b]">Check-out</dt>
                      <dd className="font-medium text-[#173e32]">
                        {formatDisplayDate(checkOut, 'Sun, 14 Dec 2026')}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#6c706b]">Room type</dt>
                      <dd className="font-medium text-[#173e32]">{selectedAcType}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#6c706b]">Guests</dt>
                      <dd className="font-medium text-[#173e32]">
                        {guestsSummaryText}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#6c706b]">Duration</dt>
                      <dd className="font-medium text-[#173e32]">
                        {nightsCount} {nightsCount === 1 ? 'night' : 'nights'}
                      </dd>
                    </div>
                  </dl>

                  <dl className="py-4 space-y-2 text-xs border-b border-[#173e32]/10">
                    <div className="flex items-center justify-between gap-4"><dt className="text-[#6c706b]">Room tariff ({selectedAcType})</dt><dd className="text-[#173e32]">{formatCurrency(roomSubtotal)}</dd></div>
                    {extraAdults > 0 && <div className="flex items-center justify-between gap-4"><dt className="text-[#6c706b]">Extra adults × {extraAdults}</dt><dd className="text-[#173e32]">{formatCurrency(extraAdultPerNight * nightsCount)}</dd></div>}
                    {extraChildren > 0 && <div className="flex items-center justify-between gap-4"><dt className="text-[#6c706b]">Extra children × {extraChildren}</dt><dd className="text-[#173e32]">{formatCurrency(extraChildPerNight * nightsCount)}</dd></div>}
                    {extraMattress && <div className="flex items-center justify-between gap-4"><dt className="text-[#6c706b]">Extra mattress</dt><dd className="text-[#173e32]">{formatCurrency(mattressSubtotal)}</dd></div>}
                    <div className="flex items-center justify-between gap-4"><dt className="text-[#6c706b]">Taxes &amp; fees (6%)</dt><dd className="text-[#173e32]">{formatCurrency(taxesSubtotal)}</dd></div>
                  </dl>
                  <button type="button" onClick={() => setShowFullPriceDetails((v) => !v)} className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#173e32] underline underline-offset-2">{showFullPriceDetails ? 'Hide price details' : 'View full price details'} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showFullPriceDetails ? 'rotate-180' : ''}`} /></button>
                  {showFullPriceDetails && <div className="mt-3 rounded-lg bg-[#faf9f5] p-3 space-y-2 text-[11px] text-[#4c504b]">
                    <p className="font-semibold text-[#173e32]">Night-wise room tariff · {selectedAcType}</p>
                    {nightlyBreakdown.map((night, index) => <div key={`${night.date.toISOString()}-${index}`} className="flex justify-between gap-3"><span>{night.date.toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})} · {night.period === 'weekend' ? 'Weekend' : 'Weekday'}</span><span>{night.price === null ? 'Rate unavailable' : formatCurrency(night.price)}</span></div>)}
                    <div className="border-t border-[#173e32]/10 pt-2"><p>AC rate: {formatTariff(activeRoom.tariffs?.weekday?.ac)} weekday / {formatTariff(activeRoom.tariffs?.weekend?.ac)} weekend</p><p>Non-AC rate: {formatTariff(activeRoom.tariffs?.weekday?.nonAc)} weekday / {formatTariff(activeRoom.tariffs?.weekend?.nonAc)} weekend</p><p>Extra child: ₹500 / child / night</p><p>Extra adult: {activeRoom.id === 'luxury' ? '₹1,500' : activeRoom.id === 'premium' ? '₹1,000' : 'Not permitted'} / adult / night</p><p>Extra mattress: ₹500 / night {['premium','luxury'].includes(activeRoom.id) ? '(if selected)' : '(not available for Standard)'}</p><p>Tax: 6% of room and selected extras</p></div>
                  </div>}

                  <div className="pt-4 pb-5 flex items-baseline justify-between">
                    <span className="text-xs font-medium text-[#173e32]">
                      Total payable
                    </span>
                    <span className="font-serif text-2xl font-normal text-[#173e32]">
                      {formatCurrency(totalBookingAmount)}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#8C7A6B] -mt-3 mb-4">
                    {selectedAcType} · Date-wise tariff · 6% tax applied
                  </p>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#173e32] px-5 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors group cursor-pointer"
                  >
                    <span>Continue to payment</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>

                  <p className="text-[11px] text-[#8C7A6B] text-center mt-3 flex items-center justify-center gap-1.5">
                    <Lock className="w-3 h-3" />
                    <span>You won&apos;t be charged yet</span>
                  </p>
                </div>
              </div>

              {/* Need Help Card */}
              <div className="rounded-xl bg-white p-5 shadow-2xs border border-[#173e32]/10">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#8C7A6B] mb-1">
                  NEED HELP?
                </p>
                <p className="text-xs text-[#4c504b] leading-relaxed mb-4">
                  Our team can help you choose a room or plan a celebration.
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="https://wa.me/917799910091"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#173e32]/20 py-2 text-xs font-medium text-[#173e32] hover:bg-[#faf9f5] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href="tel:+917799910091"
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#173e32]/20 py-2 text-xs font-medium text-[#173e32] hover:bg-[#faf9f5] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call us</span>
                  </a>
                </div>
              </div>
            </aside>
          </form>
        </section>
      )}

      {/* STEP 2: SECURE PAYMENT */}
      {step === 2 && (
        <section className="py-10 md:py-14 px-[4.5%] max-[900px]:px-[5%]">
          <form
            onSubmit={handleConfirmPayment}
            className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Payment Column (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              {/* Hold Banner */}
              <div className="rounded-lg bg-[#eae2d3] px-4 py-3 flex items-center justify-between gap-4 text-xs text-[#173e32]">
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#173e32] shrink-0" />
                  <span>
                    Your {activeRoom.name} is held for you. Complete payment to
                    confirm the booking.
                  </span>
                </span>
                <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-medium text-[#173e32] tabular-nums shrink-0">
                  {formattedHoldTimer} left
                </span>
              </div>

              {/* 1 Payment amount */}
              <div className="rounded-xl bg-white p-6 sm:p-8 shadow-2xs border border-[#173e32]/8">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-6 h-6 rounded-full bg-[#f3efe6] text-[#173e32] text-xs font-medium flex items-center justify-center">
                    1
                  </span>
                  <h2 className="font-serif text-2xl font-normal text-[#173e32]">
                    Payment amount
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentPlan('full')}
                    className={`text-left rounded-xl p-4 sm:p-5 border transition-all cursor-pointer ${
                      paymentPlan === 'full'
                        ? 'border-[#173e32] bg-[#faf9f5]'
                        : 'border-[#173e32]/12 bg-white hover:border-[#173e32]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#173e32]">
                        <span
                          className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                            paymentPlan === 'full'
                              ? 'border-[#173e32]'
                              : 'border-[#173e32]/30'
                          }`}
                        >
                          {paymentPlan === 'full' && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#173e32]" />
                          )}
                        </span>
                        <span>Pay full amount</span>
                      </span>
                      <span className="font-serif text-lg text-[#173e32]">
                        {formatCurrency(totalBookingAmount)}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#6c706b] pl-5">
                      Nothing more to pay at the resort
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentPlan('advance')}
                    className={`text-left rounded-xl p-4 sm:p-5 border transition-all cursor-pointer ${
                      paymentPlan === 'advance'
                        ? 'border-[#173e32] bg-[#faf9f5]'
                        : 'border-[#173e32]/12 bg-white hover:border-[#173e32]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#173e32]">
                        <span
                          className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                            paymentPlan === 'advance'
                              ? 'border-[#173e32]'
                              : 'border-[#173e32]/30'
                          }`}
                        >
                          {paymentPlan === 'advance' && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#173e32]" />
                          )}
                        </span>
                        <span>Pay advance (50%)</span>
                      </span>
                      <span className="font-serif text-lg text-[#173e32]">
                        {formatCurrency(advanceAmount)}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#6c706b] pl-5">
                      Balance {formatCurrency(balanceAmount)} payable at check-in
                    </p>
                  </button>
                </div>
              </div>

              {/* 2 Payment method */}
              <div className="rounded-xl bg-white p-6 sm:p-8 shadow-2xs border border-[#173e32]/8">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-6 h-6 rounded-full bg-[#f3efe6] text-[#173e32] text-xs font-medium flex items-center justify-center">
                    2
                  </span>
                  <h2 className="font-serif text-2xl font-normal text-[#173e32]">
                    Payment method
                  </h2>
                </div>

                <div className="space-y-3.5">
                  {/* UPI Expanded Block */}
                  <div
                    className={`rounded-xl border p-4 sm:p-5 transition-all ${
                      paymentMethod === 'upi'
                        ? 'border-[#173e32] bg-[#faf9f5]'
                        : 'border-[#173e32]/12 bg-white'
                    }`}
                  >
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setPaymentMethod('upi')}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setPaymentMethod('upi');
                        }
                      }}
                      className="flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <span className="w-4 h-4 rounded-full border border-[#173e32] flex items-center justify-center mt-0.5 shrink-0">
                          {paymentMethod === 'upi' && (
                            <span className="w-2 h-2 rounded-full bg-[#173e32]" />
                          )}
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-[#173e32]">
                            UPI
                          </p>
                          <p className="text-[11px] text-[#6c706b]">
                            Google Pay, PhonePe, Paytm, BHIM and more
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-full bg-[#eae2d3] px-2.5 py-0.5 text-[10px] font-medium text-[#173e32]">
                        <Zap className="w-3 h-3 text-[#b98b70]" />
                        <span>Recommended</span>
                      </span>
                    </div>

                    {paymentMethod === 'upi' && (
                      <div className="mt-4 pt-4 border-t border-[#173e32]/10 space-y-4">
                        {/* Quick UPI Apps */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {UPI_APPS.map((app) => (
                            <button
                              key={app}
                              type="button"
                              onClick={() => setSelectedUpiApp(app)}
                              className={`rounded-lg py-2 px-3 text-xs font-medium border transition-colors cursor-pointer ${
                                selectedUpiApp === app
                                  ? 'border-[#173e32] bg-white text-[#173e32]'
                                  : 'border-[#173e32]/12 bg-white/70 text-[#4c504b] hover:border-[#173e32]/30'
                              }`}
                            >
                              {app}
                            </button>
                          ))}
                        </div>

                        {/* UPI ID Input */}
                        <div>
                          <label className="block text-[11px] font-medium text-[#4c504b] mb-1.5">
                            Or pay with UPI ID
                          </label>
                          <div className="flex gap-2.5">
                            <input
                              type="text"
                              placeholder="yourname@okbank"
                              value={upiId}
                              onChange={(e) => {
                                setUpiId(e.target.value);
                                setUpiVerified(false);
                              }}
                              className="flex-1 rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => setUpiVerified(true)}
                              className="rounded-md border border-[#173e32]/20 bg-white px-4 py-2 text-xs font-medium text-[#173e32] hover:bg-[#f3efe6] transition-colors cursor-pointer"
                            >
                              {upiVerified ? 'Verified ✓' : 'Verify'}
                            </button>
                          </div>
                        </div>

                        {/* QR Row */}
                        <div className="rounded-lg bg-white border border-[#173e32]/10 p-3.5 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-md bg-[#f3efe6] flex items-center justify-center text-[#173e32] shrink-0">
                              <QrCode className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="text-xs font-medium text-[#173e32]">
                                Scan &amp; pay with any UPI app
                              </p>
                              <p className="text-[11px] text-[#6c706b]">
                                Show QR code and scan it from your phone.
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => setShowQr((prev) => !prev)}
                            className="text-xs font-medium text-[#173e32] underline underline-offset-2 hover:text-[#2b5e4e] cursor-pointer shrink-0"
                          >
                            {showQr ? 'Hide QR' : 'Show QR'}
                          </button>
                        </div>

                        {showQr && (
                          <div className="rounded-lg bg-white border border-[#173e32]/15 p-4 text-center text-xs text-[#4c504b]">
                            UPI QR for <strong className="text-[#173e32]">SRIPADA RESORTS</strong> ({selectedUpiApp}) ready to scan.
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Credit / Debit Card Accordion */}
                  <div className="rounded-xl border border-[#173e32]/12 bg-white p-4 sm:p-5">
                    <button
                      type="button"
                      onClick={() =>
                        setPaymentMethod(
                          paymentMethod === 'card' ? 'upi' : 'card'
                        )
                      }
                      className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            paymentMethod === 'card'
                              ? 'border-[#173e32]'
                              : 'border-[#173e32]/30'
                          }`}
                        >
                          {paymentMethod === 'card' && (
                            <span className="w-2 h-2 rounded-full bg-[#173e32]" />
                          )}
                        </span>
                        <CreditCard className="w-4 h-4 text-[#6c706b]" />
                        <div>
                          <p className="text-xs font-semibold text-[#173e32]">
                            Credit / Debit card
                          </p>
                          <p className="text-[11px] text-[#6c706b]">
                            Visa, Mastercard, RuPay, Amex
                          </p>
                        </div>
                      </div>
                      <ChevronDown className="w-4 h-4 text-[#6c706b]" />
                    </button>

                    {paymentMethod === 'card' && (
                      <div className="mt-4 pt-4 border-t border-[#173e32]/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Card number"
                          value={cardDetails.number}
                          onChange={(e) =>
                            setCardDetails({
                              ...cardDetails,
                              number: e.target.value,
                            })
                          }
                          className="sm:col-span-2 rounded-md border border-[#173e32]/15 px-3.5 py-2 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                        />
                        <input
                          type="text"
                          placeholder="MM / YY"
                          value={cardDetails.expiry}
                          onChange={(e) =>
                            setCardDetails({
                              ...cardDetails,
                              expiry: e.target.value,
                            })
                          }
                          className="rounded-md border border-[#173e32]/15 px-3.5 py-2 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                        />
                        <input
                          type="text"
                          placeholder="CVV"
                          value={cardDetails.cvv}
                          onChange={(e) =>
                            setCardDetails({
                              ...cardDetails,
                              cvv: e.target.value,
                            })
                          }
                          className="rounded-md border border-[#173e32]/15 px-3.5 py-2 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                        />
                      </div>
                    )}
                  </div>

                  {/* Net Banking Accordion */}
                  <div className="rounded-xl border border-[#173e32]/12 bg-white p-4 sm:p-5">
                    <button
                      type="button"
                      onClick={() =>
                        setPaymentMethod(
                          paymentMethod === 'netbanking' ? 'upi' : 'netbanking'
                        )
                      }
                      className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            paymentMethod === 'netbanking'
                              ? 'border-[#173e32]'
                              : 'border-[#173e32]/30'
                          }`}
                        >
                          {paymentMethod === 'netbanking' && (
                            <span className="w-2 h-2 rounded-full bg-[#173e32]" />
                          )}
                        </span>
                        <Building2 className="w-4 h-4 text-[#6c706b]" />
                        <div>
                          <p className="text-xs font-semibold text-[#173e32]">
                            Net banking
                          </p>
                          <p className="text-[11px] text-[#6c706b]">
                            All major Indian banks
                          </p>
                        </div>
                      </div>
                      <ChevronDown className="w-4 h-4 text-[#6c706b]" />
                    </button>

                    {paymentMethod === 'netbanking' && (
                      <div className="mt-4 pt-4 border-t border-[#173e32]/10">
                        <select
                          value={selectedBank}
                          onChange={(e) => setSelectedBank(e.target.value)}
                          className="w-full rounded-md border border-[#173e32]/15 px-3.5 py-2 text-xs text-[#173e32] focus:border-[#173e32] focus:outline-none"
                        >
                          <option value="HDFC Bank">HDFC Bank</option>
                          <option value="State Bank of India">
                            State Bank of India
                          </option>
                          <option value="ICICI Bank">ICICI Bank</option>
                          <option value="Axis Bank">Axis Bank</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Wallets Accordion */}
                  <div className="rounded-xl border border-[#173e32]/12 bg-white p-4 sm:p-5">
                    <button
                      type="button"
                      onClick={() =>
                        setPaymentMethod(
                          paymentMethod === 'wallet' ? 'upi' : 'wallet'
                        )
                      }
                      className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            paymentMethod === 'wallet'
                              ? 'border-[#173e32]'
                              : 'border-[#173e32]/30'
                          }`}
                        >
                          {paymentMethod === 'wallet' && (
                            <span className="w-2 h-2 rounded-full bg-[#173e32]" />
                          )}
                        </span>
                        <Wallet className="w-4 h-4 text-[#6c706b]" />
                        <div>
                          <p className="text-xs font-semibold text-[#173e32]">
                            Wallets
                          </p>
                          <p className="text-[11px] text-[#6c706b]">
                            Paytm, Amazon Pay, MobiKwik
                          </p>
                        </div>
                      </div>
                      <ChevronDown className="w-4 h-4 text-[#6c706b]" />
                    </button>

                    {paymentMethod === 'wallet' && (
                      <div className="mt-4 pt-4 border-t border-[#173e32]/10 flex flex-wrap gap-2">
                        {['Paytm Wallet', 'Amazon Pay', 'MobiKwik'].map(
                          (wallet) => (
                            <button
                              key={wallet}
                              type="button"
                              onClick={() => setSelectedWallet(wallet)}
                              className={`rounded-md px-3 py-1.5 text-xs border cursor-pointer ${
                                selectedWallet === wallet
                                  ? 'border-[#173e32] bg-[#faf9f5] font-medium'
                                  : 'border-[#173e32]/15'
                              }`}
                            >
                              {wallet}
                            </button>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* 3 Before you pay */}
              <div className="rounded-xl bg-white p-6 sm:p-8 shadow-2xs border border-[#173e32]/8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-6 h-6 rounded-full bg-[#f3efe6] text-[#173e32] text-xs font-medium flex items-center justify-center">
                    3
                  </span>
                  <h2 className="font-serif text-2xl font-normal text-[#173e32]">
                    Before you pay
                  </h2>
                </div>

                <div className="rounded-lg bg-[#faf9f5] p-4 mb-4">
                  <p className="text-xs font-medium text-[#173e32] flex items-center gap-1.5 mb-1">
                    <Info className="w-3.5 h-3.5 text-[#6c706b]" />
                    <span>Cancellation policy</span>
                  </p>
                  <p className="text-[11px] text-[#6c706b] leading-relaxed">
                    72+ hours before check-in: 100% advance refund. From 24 to under 72 hours: 50% refund. Under 24 hours or no-show: no refund.
                  </p>
                </div>

                <label className="flex items-center gap-2.5 text-xs text-[#4c504b] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agreedTerms}
                    onChange={(e) => setAgreedTerms(e.target.checked)}
                    className="w-3.5 h-3.5 rounded-xs accent-[#173e32] cursor-pointer"
                  />
                  <span>
                    I agree to the booking terms, cancellation policy and privacy
                    policy.
                  </span>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-medium text-[#173e32] underline underline-offset-2 hover:text-[#2b5e4e] cursor-pointer"
                >
                  ← Back to stay &amp; guest details
                </button>
              </div>

              {step2Error && (
                <p className="rounded-md bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
                  {step2Error}
                </p>
              )}
            </div>

            {/* Right Sticky Summary + Trust Notes (4 cols) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <div className="rounded-xl bg-white overflow-hidden shadow-sm border border-[#173e32]/10">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={activeRoom.image}
                    alt={activeRoom.name}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="p-6">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#8C7A6B] mb-1">
                    YOUR BOOKING
                  </p>
                  <h3 className="font-serif text-2xl font-normal text-[#173e32] mb-1">
                    {activeRoom.name}
                  </h3>
                  <p className="text-[11px] text-[#6c706b] pb-4 border-b border-[#173e32]/10">
                    {activeRoom.specs}
                  </p>

                  <dl className="py-4 space-y-2.5 text-xs border-b border-[#173e32]/10">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#6c706b]">Check-in</dt>
                      <dd className="font-medium text-[#173e32]">
                        {formatDisplayDate(checkIn, 'Fri, 12 Dec 2026')}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#6c706b]">Check-out</dt>
                      <dd className="font-medium text-[#173e32]">
                        {formatDisplayDate(checkOut, 'Sun, 14 Dec 2026')}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#6c706b]">Room type</dt>
                      <dd className="font-medium text-[#173e32]">{selectedAcType}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#6c706b]">Guests</dt>
                      <dd className="font-medium text-[#173e32]">
                        {guestsSummaryText}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#6c706b]">Duration</dt>
                      <dd className="font-medium text-[#173e32]">
                        {nightsCount} {nightsCount === 1 ? 'night' : 'nights'}
                      </dd>
                    </div>
                  </dl>

                  <dl className="py-4 space-y-2 text-xs border-b border-[#173e32]/10">
                    <div className="flex items-center justify-between gap-4"><dt className="text-[#6c706b]">Room tariff ({selectedAcType})</dt><dd className="text-[#173e32]">{formatCurrency(roomSubtotal)}</dd></div>
                    {extraAdults > 0 && <div className="flex items-center justify-between gap-4"><dt className="text-[#6c706b]">Extra adults × {extraAdults}</dt><dd className="text-[#173e32]">{formatCurrency(extraAdultPerNight * nightsCount)}</dd></div>}
                    {extraChildren > 0 && <div className="flex items-center justify-between gap-4"><dt className="text-[#6c706b]">Extra children × {extraChildren}</dt><dd className="text-[#173e32]">{formatCurrency(extraChildPerNight * nightsCount)}</dd></div>}
                    {extraMattress && <div className="flex items-center justify-between gap-4"><dt className="text-[#6c706b]">Extra mattress</dt><dd className="text-[#173e32]">{formatCurrency(mattressSubtotal)}</dd></div>}
                    <div className="flex items-center justify-between gap-4"><dt className="text-[#6c706b]">Taxes &amp; fees (6%)</dt><dd className="text-[#173e32]">{formatCurrency(taxesSubtotal)}</dd></div>
                  </dl>
                  <button type="button" onClick={() => setShowFullPriceDetails((v) => !v)} className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#173e32] underline underline-offset-2">{showFullPriceDetails ? 'Hide price details' : 'View full price details'} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showFullPriceDetails ? 'rotate-180' : ''}`} /></button>
                  {showFullPriceDetails && <div className="mt-3 rounded-lg bg-[#faf9f5] p-3 space-y-2 text-[11px] text-[#4c504b]">
                    <p className="font-semibold text-[#173e32]">Night-wise room tariff · {selectedAcType}</p>
                    {nightlyBreakdown.map((night, index) => <div key={`${night.date.toISOString()}-${index}`} className="flex justify-between gap-3"><span>{night.date.toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})} · {night.period === 'weekend' ? 'Weekend' : 'Weekday'}</span><span>{night.price === null ? 'Rate unavailable' : formatCurrency(night.price)}</span></div>)}
                    <div className="border-t border-[#173e32]/10 pt-2"><p>AC rate: {formatTariff(activeRoom.tariffs?.weekday?.ac)} weekday / {formatTariff(activeRoom.tariffs?.weekend?.ac)} weekend</p><p>Non-AC rate: {formatTariff(activeRoom.tariffs?.weekday?.nonAc)} weekday / {formatTariff(activeRoom.tariffs?.weekend?.nonAc)} weekend</p><p>Extra child: ₹500 / child / night</p><p>Extra adult: {activeRoom.id === 'luxury' ? '₹1,500' : activeRoom.id === 'premium' ? '₹1,000' : 'Not permitted'} / adult / night</p><p>Extra mattress: ₹500 / night {['premium','luxury'].includes(activeRoom.id) ? '(if selected)' : '(not available for Standard)'}</p><p>Tax: 6% of room and selected extras</p></div>
                  </div>}

                  <div className="pt-4 pb-5 flex items-baseline justify-between">
                    <span className="text-xs font-medium text-[#173e32]">
                      Total payable
                    </span>
                    <span className="font-serif text-2xl font-normal text-[#173e32]">
                      {formatCurrency(totalBookingAmount)}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#8C7A6B] -mt-3 mb-4">
                    50% advance: {formatCurrency(advanceAmount)} · Balance at check-in: {formatCurrency(balanceAmount)}
                  </p>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#173e32] px-5 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Pay {formatCurrency(payableNowNumeric)}</span>
                  </button>

                  <p className="text-[11px] text-[#8C7A6B] text-center mt-3 flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>256-bit SSL secured payment</span>
                  </p>
                </div>
              </div>

              {/* Trust Badges Card */}
              <div className="rounded-xl bg-white p-5 shadow-2xs border border-[#173e32]/10 space-y-3.5 text-xs">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#6c706b] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#173e32]">
                      Secure checkout
                    </p>
                    <p className="text-[11px] text-[#6c706b]">
                      Payments processed by a PCI-DSS compliant gateway
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Zap className="w-4 h-4 text-[#6c706b] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#173e32]">
                      Instant confirmation
                    </p>
                    <p className="text-[11px] text-[#6c706b]">
                      Booking ID on email and WhatsApp
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#6c706b] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#173e32]">Talk to us</p>
                    <p className="text-[11px] text-[#6c706b]">
                      Call or WhatsApp if anything goes wrong
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </form>
        </section>
      )}

      {/* STEP 3: BOOKING CONFIRMED */}
      {step === 3 && (
        <>
          <section className="py-12 md:py-16 px-[4.5%] max-[900px]:px-[5%]">
            <div className="max-w-[1160px] mx-auto text-center">
              {/* Checkmark Badge */}
              <div className="w-20 h-20 rounded-full bg-[#eae2d3]/80 mx-auto flex items-center justify-center mb-6">
                <div className="w-13 h-13 rounded-full bg-[#173e32] text-white flex items-center justify-center">
                  <Check className="w-6 h-6 stroke-[2.5]" />
                </div>
              </div>

              <p className="text-[10px] uppercase tracking-[0.26em] text-[#b98b70] font-medium mb-2">
                BOOKING CONFIRMED
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-[54px] font-normal text-[#173e32] mb-3">
                Your stay is confirmed.
              </h1>

              <p className="text-xs sm:text-sm text-[#4c504b] max-w-xl mx-auto mb-6">
                Thank you, {firstName}. We&apos;ve sent your booking details to{' '}
                <span className="font-medium text-[#173e32]">
                  {guest.email || 'ravi.kumar@email.com'}
                </span>{' '}
                and on WhatsApp.
              </p>

              {/* Copyable Booking ID Pill */}
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#eae2d3] px-5 py-2 text-xs text-[#173e32] mb-12">
                <span className="text-[#6c706b]">Booking ID</span>
                <strong className="font-semibold tracking-wide">
                  {bookingId}
                </strong>
                <button
                  type="button"
                  onClick={handleCopyBookingId}
                  aria-label="Copy Booking ID"
                  className="text-[#173e32] hover:text-[#2b5e4e] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                {copiedId && (
                  <span className="text-[10px] font-medium text-[#173e32]">
                    Copied
                  </span>
                )}
              </div>

              {/* Confirmed Booking Summary Card */}
              <div className="rounded-2xl bg-white overflow-hidden shadow-sm border border-[#173e32]/10 grid grid-cols-1 lg:grid-cols-12 text-left">
                <div className="lg:col-span-4 min-h-[240px] lg:min-h-full">
                  <img
                    src={activeRoom.image}
                    alt={activeRoom.name}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#173e32]/10">
                      <div>
                        <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#173e32]">
                          {activeRoom.name}
                        </h2>
                        <p className="text-xs text-[#6c706b] mt-0.5">
                          SRIPADA Resorts · Kommarapudi, Nellore, Andhra Pradesh
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-full bg-[#173e32] text-white px-3.5 py-1 text-[11px] font-medium">
                        <Check className="w-3 h-3" />
                        <span>Confirmed</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 py-5 border-b border-[#173e32]/10 text-xs">
                      <div>
                        <p className="text-[10px] text-[#8C7A6B] mb-1">
                          Check-in
                        </p>
                        <p className="font-semibold text-[#173e32] text-sm">
                          {formatDisplayDate(checkIn, 'Fri, 12 Dec 2026')}
                        </p>
                        <p className="text-[11px] text-[#6c706b] mt-0.5">
                          From 11:00 AM
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] text-[#8C7A6B] mb-1">
                          Check-out
                        </p>
                        <p className="font-semibold text-[#173e32] text-sm">
                          {formatDisplayDate(checkOut, 'Sun, 14 Dec 2026')}
                        </p>
                        <p className="text-[11px] text-[#6c706b] mt-0.5">
                          By 10:00 AM (23-hr stay)
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] text-[#8C7A6B] mb-1">
                          Guests
                        </p>
                        <p className="font-semibold text-[#173e32] text-sm">
                          {guestsSummaryText}
                        </p>
                        <p className="text-[11px] text-[#6c706b] mt-0.5">
                          1 room · {nightsCount}{' '}
                          {nightsCount === 1 ? 'night' : 'nights'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 py-5 border-b border-[#173e32]/10 text-xs">
                      <div>
                        <p className="text-[10px] text-[#8C7A6B] mb-1">
                          Amount paid
                        </p>
                        <p className="font-semibold text-[#173e32] text-sm">
                          {formatCurrency(payableNowNumeric)}
                        </p>
                        <p className="text-[11px] text-[#6c706b] mt-0.5">
                          {paymentMethod.toUpperCase()} · Payment reference pending
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] text-[#8C7A6B] mb-1">
                          Add-ons
                        </p>
                        <p className="font-semibold text-[#173e32] text-sm">
                          {activeAddOnTitles.length > 0
                            ? activeAddOnTitles.join(', ')
                            : 'None'}
                        </p>
                        <p className="text-[11px] text-[#6c706b] mt-0.5">
                          For all guests
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] text-[#8C7A6B] mb-1">
                          Booked by
                        </p>
                        <p className="font-semibold text-[#173e32] text-sm">
                          {guest.fullName || 'Ravi Kumar'}
                        </p>
                        <p className="text-[11px] text-[#6c706b] mt-0.5">
                          {guest.mobile || '+91 XXXXX XXXXX'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleDownloadReceipt}
                      className="inline-flex items-center gap-2 rounded-md bg-[#173e32] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#123127] transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>
                        {receiptDownloaded
                          ? 'Receipt downloaded'
                          : 'Download receipt'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleAddToCalendar}
                      className="inline-flex items-center gap-2 rounded-md border border-[#173e32]/20 bg-white px-4 py-2.5 text-xs font-medium text-[#173e32] hover:bg-[#faf9f5] transition-colors cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Add to calendar</span>
                    </button>

                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Kommarapudi+Nellore+Andhra+Pradesh"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[#173e32]/20 bg-white px-4 py-2.5 text-xs font-medium text-[#173e32] hover:bg-[#faf9f5] transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Get directions</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Before You Arrive Sand Band */}
          <section className="bg-[#eae2d3] py-20 px-[4.5%] max-[900px]:px-[5%]">
            <div className="max-w-[1160px] mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#b98b70] font-medium mb-2">
                    BEFORE YOU ARRIVE
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#173e32]">
                    A few helpful details
                  </h2>
                </div>

                <Link
                  to="/"
                  className="text-xs font-medium text-[#173e32] underline underline-offset-2 hover:text-[#2b5e4e]"
                >
                  Back to home
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-xl bg-white p-7 shadow-2xs flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-full bg-[#f3efe6] text-[#173e32] flex items-center justify-center mb-5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-2xl font-normal text-[#173e32] mb-2">
                      Getting here
                    </h3>
                    <p className="text-xs text-[#6c706b] leading-relaxed mb-6">
                      SRIPADA is in Kommarapudi, near Nellore. Open the map for
                      turn-by-turn directions.
                    </p>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Kommarapudi+Nellore+Andhra+Pradesh"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#173e32] hover:text-[#2b5e4e] group"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>

                <div className="rounded-xl bg-white p-7 shadow-2xs flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-full bg-[#f3efe6] text-[#173e32] flex items-center justify-center mb-5">
                      <FileText className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-2xl font-normal text-[#173e32] mb-2">
                      Check-in essentials
                    </h3>
                    <p className="text-xs text-[#6c706b] leading-relaxed mb-6">
                      Please carry a valid government photo ID for every adult
                      guest at check-in.
                    </p>
                  </div>
                  <Link
                    to="/stay"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#173e32] hover:text-[#2b5e4e] group"
                  >
                    <span>View stay FAQs</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>

                <div className="rounded-xl bg-white p-7 shadow-2xs flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-full bg-[#f3efe6] text-[#173e32] flex items-center justify-center mb-5">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-2xl font-normal text-[#173e32] mb-2">
                      Need to make a change?
                    </h3>
                    <p className="text-xs text-[#6c706b] leading-relaxed mb-6">
                      Message us on WhatsApp or call our team to update dates,
                      guests or add-ons.
                    </p>
                  </div>
                  <a
                    href="https://wa.me/917799910091"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#173e32] hover:text-[#2b5e4e] group"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </main>
  );
}