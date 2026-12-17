import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Clock, Info, Lock, Mail, MessageCircle, Phone, ShieldCheck, User, Plus, Trash2, Calendar, CreditCard, Building2, Wallet, QrCode, Zap } from 'lucide-react';
import roomStandardImg from '../assets/room-standard.png';
import roomPremiumImg from '../assets/room-premium.png';
import poolImg from '../assets/pool.png';
import { getRooms, getRoomAvailability } from '../services/roomService';

const UPI_APPS = ['Google Pay', 'PhonePe', 'Paytm', 'BHIM'];
const TAX_RATE = 0.06; // Provisional rate requested by management; confirm with CA before production.
const EXTRA_CHILD_RATE = 500;
const MATTRESS_RATE = 500;

const makeSelection = (room, uid, checkIn, checkOut) => ({
  uid,
  category: room.id,
  checkIn,
  checkOut,
  acType: room.acOptions.includes('AC') ? 'AC' : (room.acOptions[0] || 'AC'),
  adults: 2,
  children: 1,
  extraMattress: false,
});

const formatCurrency = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`;
const formatDate = (value, fallback = '—') => {
  if (!value) return fallback;
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? fallback : date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
};

function getNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const days = Math.round((end - start) / 86400000);
  return days > 0 ? days : 0;
}

function getRoomPricing(selection, room) {
  const nights = getNights(selection.checkIn, selection.checkOut);
  if (!room || nights <= 0) return { nights: [], roomTotal: 0, extraAdultTotal: 0, extraChildTotal: 0, mattressTotal: 0, subtotal: 0, validTariff: false, extraAdultCount: 0, extraChildCount: 0 };
  const key = selection.acType === 'AC' ? 'ac' : 'nonAc';
  const nightly = Array.from({ length: nights }, (_, index) => {
    const date = new Date(`${selection.checkIn}T00:00:00`);
    date.setDate(date.getDate() + index);
    const day = date.getDay();
    // Friday, Saturday and Sunday are weekend days as confirmed by the client.
    const period = [0, 5, 6].includes(day) ? 'weekend' : 'weekday';
    const price = room.tariffs?.[period]?.[key];
    return { date, period, price: typeof price === 'number' && Number.isFinite(price) ? price : null };
  });
  const validTariff = nightly.length > 0 && nightly.every((night) => night.price !== null);
  const roomTotal = validTariff ? nightly.reduce((sum, night) => sum + night.price, 0) : 0;
  const extraAdultCount = Math.max(0, selection.adults - 2);
  const extraChildCount = Math.max(0, selection.children - 1);
  const extraAdultRate = selection.category === 'luxury' ? 1500 : selection.category === 'premium' ? 1000 : 0;
  const extraAdultTotal = extraAdultCount * extraAdultRate * nights;
  const extraChildTotal = extraChildCount * EXTRA_CHILD_RATE * nights;
  const mattressTotal = selection.extraMattress && ['premium', 'luxury'].includes(selection.category) ? MATTRESS_RATE * nights : 0;
  return { nights: nightly, roomTotal, extraAdultTotal, extraChildTotal, mattressTotal, subtotal: roomTotal + extraAdultTotal + extraChildTotal + mattressTotal, validTariff, extraAdultCount, extraChildCount };
}

function validateOccupancy(selection) {
  const total = selection.adults + selection.children;
  if (selection.adults < 1 || selection.children < 0) return 'At least one adult is required.';
  if (selection.category === 'standard') {
    if (total > 3 || selection.adults > 2 || selection.children > 1) return 'Standard allows up to 2 adults + 1 child (3 guests). No additional guest is permitted.';
    return '';
  }
  if (total > 4) return 'Premium and Luxury allow a maximum of 4 guests.';
  const extraAdults = Math.max(0, selection.adults - 2);
  const extraChildren = Math.max(0, selection.children - 1);
  if (extraAdults > 0 && extraChildren > 0) return 'Choose only one: either 1 additional adult OR 1 additional child.';
  if (extraAdults > 1 || extraChildren > 1) return 'Only one additional adult or one additional child is allowed.';
  return '';
}

export default function Booking() {
  const { state } = useLocation();
  const checkInRef = useRef(null);
  const [step, setStep] = useState(1);
  const [checkIn, setCheckIn] = useState(state?.checkIn || '');
  const [checkOut, setCheckOut] = useState(state?.checkOut || '');
  const [roomOptions, setRoomOptions] = useState([]);
  const [roomsLoading, setRoomsLoading] = useState(true);
  const [roomsError, setRoomsError] = useState('');
  const [selections, setSelections] = useState([]);
  const [guest, setGuest] = useState({ fullName: state?.fullName || '', email: '', mobile: state?.mobile || '', arrivalTime: '', specialRequests: '' });
  const [step1Error, setStep1Error] = useState('');
  const [step2Error, setStep2Error] = useState('');
  const [showFullPriceDetails, setShowFullPriceDetails] = useState(true);
  const [paymentPlan, setPaymentPlan] = useState('advance');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [selectedUpiApp, setSelectedUpiApp] = useState('Google Pay');
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [paymentNotice, setPaymentNotice] = useState('');
  const [addOns, setAddOns] = useState([]);
  const [showBookingInfo, setShowBookingInfo] = useState(false);  const [infoCategory, setInfoCategory] = useState('all');

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        setRoomsLoading(true);
        setRoomsError('');
        const [roomsResponse, availabilityResponse] = await Promise.all([getRooms(), getRoomAvailability()]);
        const availability = new Map((availabilityResponse.availability || []).map((item) => [item.category, item]));
        const images = { standard: roomStandardImg, premium: roomPremiumImg, luxury: poolImg };
        const mapped = (roomsResponse.rooms || []).filter((room) => room.isActive).map((room) => {
          const available = availability.get(room.category);
          return {
            id: room.category,
            databaseId: room._id,
            name: room.name,
            specs: room.areaSqFt ? `Approx. ${room.areaSqFt} sq. ft.` : '',
            amenities: [],
            acOptions: room.airConditioningOptions || [],
            tariffs: room.tariffs || {},
            image: images[room.category] || roomStandardImg,
            vacantRooms: available?.vacantRooms ?? room.vacantCount ?? null,
            totalRooms: room.listedInventoryCount || 0,
            status: room.status,
          };
        });
        if (!active) return;
        setRoomOptions(mapped);
        // Customer adds rooms manually after selecting valid stay dates.
      } catch (error) {
        if (active) setRoomsError(error.response?.data?.message || 'Unable to load room information. Please try again.');
      } finally {
        if (active) setRoomsLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, [state?.roomId]);

  const nightsCount = getNights(checkIn, checkOut);
  const selectedCounts = useMemo(() => selections.reduce((counts, item) => ({ ...counts, [item.category]: (counts[item.category] || 0) + 1 }), {}), [selections]);
  const roomCalculations = useMemo(() => selections.map((selection) => {
    const room = roomOptions.find((item) => item.id === selection.category);
    return { selection, room, pricing: getRoomPricing(selection, room), occupancyError: validateOccupancy(selection) };
  }), [selections, roomOptions, checkIn, nightsCount]);
  const subtotal = roomCalculations.reduce((sum, item) => sum + item.pricing.subtotal, 0);
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + tax;
  const advance = Math.round(total * 0.5);
  const balance = total - advance;
  const payableNow = paymentPlan === 'full' ? total : advance;
  const guestCount = selections.reduce((sum, item) => sum + item.adults + item.children, 0);
  const totalRoomNights = selections.reduce((sum, item) => sum + getNights(item.checkIn, item.checkOut), 0);

  const updateSelection = (uid, changes) => setSelections((previous) => previous.map((item) => {
    if (item.uid !== uid) return item;
    const next = { ...item, ...changes };
    if (next.category === 'standard') {
      next.adults = Math.min(next.adults, 2);
      next.children = Math.min(next.children, 1);
    } else {
      // Premium/Luxury: 3 adults + 1 child OR 2 adults + 2 children.
      if (next.children >= 2) next.adults = Math.min(next.adults, 2);
      if (next.adults >= 3) next.children = Math.min(next.children, 1);
      next.adults = Math.min(next.adults, 3);
      next.children = Math.min(next.children, 2);
    }
    return next;
  }));
  const addRoom = (category) => {
    if (!checkIn || !checkOut || nightsCount <= 0) {
      setStep1Error('Please select check-in and check-out dates before adding a room.');
      document.getElementById('stay-dates')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setStep1Error('');
    const room = roomOptions.find((item) => item.id === category);
    if (!room) return;
    const selected = selectedCounts[category] || 0;
    if (room.status !== 'operational' || room.vacantRooms === null || selected >= room.vacantRooms) return;
    setSelections((previous) => [...previous, makeSelection(room, `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, checkIn, checkOut)]);
  };
  const removeRoom = (uid) => setSelections((previous) => previous.filter((item) => item.uid !== uid));

  const handleContinue = (event) => {
    event.preventDefault();
    setStep1Error('');
    if (!guest.fullName.trim() || !guest.email.trim() || !guest.mobile.trim()) return setStep1Error('Please enter guest name, email and mobile number.');
    if (!selections.length) return setStep1Error('Please select at least one room.');
    for (const item of roomCalculations) {
      if (!item.selection.checkIn || !item.selection.checkOut || getNights(item.selection.checkIn, item.selection.checkOut) <= 0) return setStep1Error(`Please select valid dates for ${item.room?.name || 'your selected room'}.`);
      if (!item.room || item.room.status !== 'operational') return setStep1Error(`${item.room?.name || 'Selected room'} is not currently open for online booking.`);
      if (item.room.vacantRooms === null || (selectedCounts[item.selection.category] || 0) > item.room.vacantRooms) return setStep1Error(`Not enough ${item.room.name} rooms are available for your selection.`);
      if (!item.room.acOptions.includes(item.selection.acType)) return setStep1Error(`Please select a valid AC/Non-AC option for ${item.room.name}.`);
      if (item.occupancyError) return setStep1Error(`${item.room.name}: ${item.occupancyError}`);
      if (!item.pricing.validTariff || item.pricing.subtotal <= 0) return setStep1Error(`Tariff is not configured for all dates for ${item.room.name}. Please contact the resort.`);
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentSubmit = (event) => {
    event.preventDefault();
    if (!agreedTerms) return setStep2Error('Please agree to the booking terms and cancellation policy.');
    setStep2Error('');
    setPaymentNotice('Payment gateway is not connected yet. No payment has been processed and no booking has been confirmed. Please contact the resort to complete your reservation.');
  };

  const roomOptionsForAdd = roomOptions.map((room) => ({ ...room, remaining: room.vacantRooms === null ? 0 : Math.max(0, room.vacantRooms - (selectedCounts[room.id] || 0)) }));

  return (
    <main className="w-full bg-[#f8f6ef] text-[#173e32] pt-28 sm:pt-32">
      <section className="bg-[#f8f6ef] border-b border-[#173e32]/10 py-8 sm:py-10 px-[4.5%]">
        <div className="max-w-[1380px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <nav className="text-xs text-[#6c706b] mb-2.5 flex items-center gap-2"><Link to="/">Home</Link><span>/</span><Link to="/stay">Stay</Link><span>/</span><span>Booking</span></nav>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-[54px] font-normal leading-tight">{step === 1 ? 'Complete your booking' : 'Secure payment'}</h1>
            <p className="text-xs sm:text-sm text-[#4c504b]">{step === 1 ? 'Choose multiple rooms, assign guests and review your stay.' : 'Review the amount and payment preferences.'}</p>
          </div>
          <div className="flex items-center gap-3 text-xs"><span className={`rounded-full px-3 py-2 ${step === 1 ? 'bg-[#173e32] text-white' : 'bg-[#eae2d3]'}`}>1 · Stay & guests</span><span className="text-[#8C7A6B]">—</span><span className={`rounded-full px-3 py-2 ${step === 2 ? 'bg-[#173e32] text-white' : 'bg-[#eae2d3]'}`}>2 · Payment</span></div>
        </div>
      </section>

      {step === 1 && <section className="py-10 md:py-14 px-[4.5%]"><form onSubmit={handleContinue} className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-xl bg-white p-6 sm:p-8 shadow-sm border border-[#173e32]/8">
            <div className="flex items-center justify-between gap-4 mb-5"><h2 className="font-serif text-2xl">Your stay</h2><button type="button" onClick={() => checkInRef.current?.showPicker?.()} className="text-xs underline">Change dates</button></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="text-[11px] text-[#4c504b]">Check-in<input ref={checkInRef} type="date" min={new Date().toISOString().slice(0, 10)} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="mt-1.5 w-full rounded-md border border-[#173e32]/15 px-3.5 py-2.5 text-xs" /></label>
              <label className="text-[11px] text-[#4c504b]">Check-out<input type="date" min={checkIn || new Date().toISOString().slice(0, 10)} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="mt-1.5 w-full rounded-md border border-[#173e32]/15 px-3.5 py-2.5 text-xs" /></label>
            </div>
            <p className="mt-4 text-[11px] text-[#6c706b]">{nightsCount} {nightsCount === 1 ? 'night' : 'nights'} · Check-in 11:00 AM · Check-out 10:00 AM · Friday, Saturday and Sunday are weekend tariff days.</p>
          </div>

          <div className="rounded-xl bg-white p-6 sm:p-8 shadow-sm border border-[#173e32]/8">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8C7A6B]">02 / Accommodation</p>
                <h2 className="font-serif text-2xl mt-1">Choose your rooms</h2>
                <p className="text-[11px] text-[#6c706b] mt-1">Select a category to add it to your room cart. Configure every room separately.</p>
              </div>
            </div>

            {roomsLoading ? <p className="py-6 text-center text-xs text-[#6c706b]">Loading room categories...</p>
              : roomsError ? <p className="rounded-md bg-red-50 p-3 text-xs text-red-700">{roomsError}</p>
              : roomOptions.length === 0 ? <p className="text-xs text-[#6c706b]">No rooms are currently listed.</p>
              : <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {roomOptions.map((room) => {
                  const remaining = room.vacantRooms === null ? 0 : Math.max(0, room.vacantRooms - (selectedCounts[room.id] || 0));
                  const available = room.status === 'operational' && remaining > 0;
                  const weekday = room.tariffs?.weekday || {};
                  const weekend = room.tariffs?.weekend || {};
                  const prices = [weekday.ac, weekday.nonAc, weekend.ac, weekend.nonAc].filter((value) => typeof value === 'number');
                  const lowest = prices.length ? Math.min(...prices) : null;
                  const occupancy = room.id === 'standard'
                    ? 'Maximum 3 guests: 2 adults + 1 child.'
                    : 'Base: 2 adults + 1 child. Maximum 4 guests.';
                  return <article key={room.id} className="h-full min-h-[440px] rounded-2xl border border-[#173e32]/15 bg-gradient-to-b from-[#fffefa] to-[#faf8f1] p-5 sm:p-5 flex flex-col shadow-[0_5px_18px_rgba(23,62,50,0.04)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(23,62,50,0.08)]">
                    <div className="flex items-center justify-between gap-3 min-h-[34px]">
                      <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-medium ${available ? 'bg-[#edf5ef] text-[#286347]' : 'bg-[#f8ece8] text-[#9b4d3c]'}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${available ? 'bg-[#39845d]' : 'bg-[#b45a48]'}`} />
                        {available ? `${remaining} ${remaining === 1 ? 'room' : 'rooms'} available` : 'Currently unavailable'}
                      </span>
                      <button type="button" aria-label={`Information about ${room.name}`} title="Room information" onClick={() => { setInfoCategory(room.id); setShowBookingInfo(true); }} className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#173e32]/20 bg-white text-[#173e32] transition hover:bg-[#eae2d3]"><Info className="h-4 w-4" /></button>
                    </div>
                    <div className="mt-4">
                      <img src={room.image} alt={room.name} className="h-[150px] w-full rounded-xl object-cover shadow-sm" />
                      <div className="mt-3 min-w-0">
                        <h3 className="font-serif text-[24px] leading-tight break-words">{room.name}</h3>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#6c706b]">
                          {room.specs && <span>{room.specs}</span>}
                          <span className="text-[#4c504b]">{room.acOptions.join(' / ')}</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 min-h-[112px] rounded-xl bg-white/90 border border-[#173e32]/10 p-4">
                      <p className="text-[13px] font-semibold text-[#173e32]">Guest capacity</p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#4c504b]">{occupancy}</p>
                      {room.id !== 'standard' && <p className="mt-2 text-[12px] leading-relaxed text-[#6c706b]">Either 1 additional adult OR 1 additional child is allowed.</p>}
                    </div>
                    <div className="mt-auto pt-3">
                      <p className="text-[15px] font-semibold text-[#173e32]">{lowest !== null ? `From ${formatCurrency(lowest)} / night` : 'Tariff not configured'}</p>
                    <button type="button" disabled={!available || !checkIn || !checkOut || nightsCount <= 0} onClick={() => addRoom(room.id)} className="mt-4 w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#173e32] px-4 py-3 text-[12px] font-medium text-white shadow-sm transition hover:bg-[#123127] disabled:cursor-not-allowed disabled:bg-[#a8b2ac]">
                      <Plus className="w-3.5 h-3.5" /> Add {room.name}
                    </button>
                    {(!checkIn || !checkOut || nightsCount <= 0) && <p className="mt-2 text-center text-[10px] text-[#8C7A6B]">Select check-in and check-out dates to add.</p>}
                    </div>
                  </article>;
                })}
              </div>}

            <div className="mt-7 border-t border-[#173e32]/10 pt-5">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div><p className="text-[10px] uppercase tracking-[0.16em] text-[#8C7A6B]">03 / Your selection</p><h3 className="font-serif text-xl mt-1">Room cart</h3></div>
                <span className="rounded-full bg-[#eae2d3] px-3 py-1.5 text-[10px] text-[#173e32]">{selections.length} {selections.length === 1 ? 'room' : 'rooms'} added</span>
              </div>
              {selections.length === 0 ? <div className="rounded-lg border border-dashed border-[#173e32]/20 bg-[#fdfcf9] p-5 text-center">
                <Building2 className="w-6 h-6 mx-auto text-[#8C7A6B]" /><p className="mt-2 text-xs font-medium text-[#173e32]">Your room cart is empty</p><p className="mt-1 text-[10px] text-[#6c706b]">Select dates, then add a room category above.</p>
              </div> : <div className="space-y-3">
                {[...roomCalculations].reverse().map(({ selection, room, pricing, occupancyError }, index) => {
                  const maxAdults = selection.category === 'standard' || selection.children >= 2 ? 2 : 3;
                  const maxChildren = selection.category === 'standard' || selection.adults >= 3 ? 1 : 2;
                  return <article key={selection.uid} className="rounded-xl border border-[#173e32]/15 bg-[#fdfcf9] p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0"><p className="text-[9px] uppercase tracking-[0.16em] text-[#8C7A6B]">Cart item {index + 1}</p><h4 className="font-serif text-lg mt-0.5">{room?.name}</h4><p className="mt-1 text-[10px] text-[#6c706b]">{formatDate(selection.checkIn)} → {formatDate(selection.checkOut)} · {getNights(selection.checkIn, selection.checkOut)} {getNights(selection.checkIn, selection.checkOut) === 1 ? 'night' : 'nights'}</p></div>
                      <button type="button" onClick={() => removeRoom(selection.uid)} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[10px] text-[#9b4d3c] hover:bg-[#f8eae5]"><Trash2 className="w-3.5 h-3.5" /> Remove</button>
                    </div>
                    <div className="mt-3 rounded-lg border border-[#173e32]/10 bg-white p-3">
                      <div className="mb-2 flex items-center justify-between gap-2"><p className="text-[10px] font-semibold text-[#173e32]">Stay dates for this room</p><span className="text-[9px] text-[#8C7A6B]">Edit independently</span></div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <label className="text-[9px] text-[#6c706b]">Check-in<input type="date" min={new Date().toISOString().slice(0, 10)} value={selection.checkIn} onChange={(e) => updateSelection(selection.uid, { checkIn: e.target.value, ...(selection.checkOut && e.target.value >= selection.checkOut ? { checkOut: '' } : {}) })} className="mt-1 w-full rounded-md border border-[#173e32]/15 bg-white px-2.5 py-2 text-[11px] text-[#173e32]" /></label>
                        <label className="text-[9px] text-[#6c706b]">Check-out<input type="date" min={selection.checkIn || new Date().toISOString().slice(0, 10)} value={selection.checkOut} onChange={(e) => updateSelection(selection.uid, { checkOut: e.target.value })} className="mt-1 w-full rounded-md border border-[#173e32]/15 bg-white px-2.5 py-2 text-[11px] text-[#173e32]" /></label>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-[92px_1fr] gap-3">
                      <img src={room?.image || roomStandardImg} alt={room?.name || 'Room'} className="w-full h-24 object-cover rounded-lg" />
                      <div>
                        <p className="text-[10px] font-semibold text-[#173e32]">Room type</p>
                        <div className="mt-2 flex flex-wrap gap-2">{(room?.acOptions || []).map((option) => <label key={option} className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[10px] cursor-pointer ${selection.acType === option ? 'border-[#173e32] bg-[#eae2d3]/70' : 'border-[#173e32]/20 bg-white'}`}><input type="radio" name={`ac-${selection.uid}`} checked={selection.acType === option} onChange={() => updateSelection(selection.uid, { acType: option })} className="accent-[#173e32]" />{option}</label>)}</div>
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="text-[10px] text-[#4c504b]">Adults (12+ years)<select value={selection.adults} onChange={(e) => updateSelection(selection.uid, { adults: Number(e.target.value) })} className="mt-1.5 w-full rounded-md border border-[#173e32]/15 bg-white px-3 py-2.5 text-xs">{Array.from({ length: maxAdults }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} {n === 1 ? 'Adult' : 'Adults'}</option>)}</select></label>
                      <label className="text-[10px] text-[#4c504b]">Children (under 12 years)<select value={selection.children} onChange={(e) => updateSelection(selection.uid, { children: Number(e.target.value) })} className="mt-1.5 w-full rounded-md border border-[#173e32]/15 bg-white px-3 py-2.5 text-xs">{Array.from({ length: maxChildren + 1 }, (_, i) => i).map((n) => <option key={n} value={n}>{n} {n === 1 ? 'Child' : 'Children'}</option>)}</select></label>
                    </div>
                    <div className="mt-3 rounded-lg bg-[#f3efe6]/80 p-4 text-[13px] leading-relaxed text-[#4c504b]">
                      {selection.category === 'standard'
                        ? <><strong>Standard:</strong> Maximum 3 guests per room — 2 adults + 1 child. No additional guest is permitted.</>
                        : <><strong>{room?.name}:</strong> Base tariff includes 2 adults + 1 child. Maximum 4 guests — either 3 adults + 1 child OR 2 adults + 2 children. Only one additional adult OR one additional child is allowed.</>}
                    </div>
                    {occupancyError && <p className="mt-2 text-[12px] text-red-700">{occupancyError}</p>}
                    {['premium', 'luxury'].includes(selection.category) && <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#173e32]/12 bg-white p-3">
                      <div><p className="text-[11px] font-semibold">Extra mattress · ₹500 / night</p><p className="mt-1 text-[9px] text-[#6c706b]">Optional. Does not increase maximum guest capacity.</p></div>
                      <label className="inline-flex items-center gap-2 text-[10px]"><input type="checkbox" checked={selection.extraMattress} onChange={(e) => updateSelection(selection.uid, { extraMattress: e.target.checked })} className="accent-[#173e32]" /> Add mattress</label>
                    </div>}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#173e32]/10 pt-3 text-[11px]"><span className="text-[#6c706b]">{selection.acType} · {selection.adults} adults · {selection.children} children</span><strong className="text-[#173e32]">{pricing.validTariff ? formatCurrency(pricing.subtotal) : 'Select valid dates to calculate price'}</strong></div>
                  </article>;
                })}
              </div>}
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 sm:p-8 shadow-sm border border-[#173e32]/8">
            <h2 className="font-serif text-2xl mb-5">Primary guest details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="text-[11px] text-[#4c504b]">Full name<input required value={guest.fullName} onChange={(e) => setGuest({ ...guest, fullName: e.target.value })} className="mt-1.5 w-full rounded-md border border-[#173e32]/15 px-3.5 py-2.5 text-xs" /></label>
              <label className="text-[11px] text-[#4c504b]">Email<input required type="email" value={guest.email} onChange={(e) => setGuest({ ...guest, email: e.target.value })} className="mt-1.5 w-full rounded-md border border-[#173e32]/15 px-3.5 py-2.5 text-xs" /></label>
              <label className="text-[11px] text-[#4c504b]">Mobile number<input required type="tel" value={guest.mobile} onChange={(e) => setGuest({ ...guest, mobile: e.target.value })} className="mt-1.5 w-full rounded-md border border-[#173e32]/15 px-3.5 py-2.5 text-xs" /></label>
              <label className="text-[11px] text-[#4c504b]">Estimated arrival<select value={guest.arrivalTime} onChange={(e) => setGuest({ ...guest, arrivalTime: e.target.value })} className="mt-1.5 w-full rounded-md border border-[#173e32]/15 px-3.5 py-2.5 text-xs"><option value="">Select arrival window</option><option>11:00 AM (Standard Check-in)</option><option>12:00 PM - 3:00 PM (Afternoon)</option><option>3:00 PM - 7:00 PM (Evening)</option></select></label>
            </div>
            <label className="block mt-4 text-[11px] text-[#4c504b]">Special requests (optional)<textarea rows={3} value={guest.specialRequests} onChange={(e) => setGuest({ ...guest, specialRequests: e.target.value })} className="mt-1.5 w-full rounded-md border border-[#173e32]/15 px-3.5 py-2.5 text-xs resize-none" placeholder="Any requests for your stay..." /></label>
          </div>

          <div className="rounded-xl border border-[#9b4d3c]/25 bg-[#fff8f5] p-5"><h3 className="text-xs font-bold tracking-[0.12em] text-[#8e382c] mb-3">IMPORTANT NOTICE</h3><ul className="list-disc pl-4 space-y-2 text-[11px] leading-relaxed text-[#4c504b]"><li>Unmarried couples are strictly not permitted.</li><li>Entry is restricted to married couples only. Valid proof of marriage may be required at check-in.</li><li>No refund will be issued if entry is denied due to non-compliance with this policy, including unmarried couples or unrelated guests.</li></ul><p className="mt-3 text-[11px] font-semibold text-[#8e382c]">Please ensure you meet the eligibility requirements before making a booking.</p><p className="mt-2 text-[10px] text-[#8C7A6B]">This policy wording should be reviewed and approved by resort management/legal counsel before publication.</p></div>
          {step1Error && <p className="rounded-md bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700">{step1Error}</p>}
        </div>

        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5"><div className="rounded-xl bg-white p-6 shadow-sm border border-[#173e32]/10"><p className="text-[10px] uppercase tracking-[0.22em] text-[#8C7A6B] mb-3">YOUR BOOKING SUMMARY</p><div className="mb-5 grid grid-cols-2 gap-3"><div className="rounded-xl bg-[#f5f3ec] px-4 py-3"><p className="text-[9px] uppercase tracking-[0.14em] text-[#8C7A6B]">Rooms selected</p><p className="mt-1 font-serif text-[25px] leading-tight text-[#173e32]">{selections.length} <span className="text-[15px]">{selections.length === 1 ? 'Room' : 'Rooms'}</span></p></div><div className="rounded-xl bg-[#f5f3ec] px-4 py-3"><p className="text-[9px] uppercase tracking-[0.14em] text-[#8C7A6B]">Total stay</p><p className="mt-1 font-serif text-[25px] leading-tight text-[#173e32]">{totalRoomNights} <span className="text-[15px]">{totalRoomNights === 1 ? 'Night' : 'Nights'}</span></p></div></div><div className="space-y-4 border-y border-[#173e32]/10 py-4">{[...roomCalculations].reverse().map(({ selection, room, pricing }) => <div key={selection.uid} className="text-xs"><div className="flex justify-between gap-3"><strong>{room?.name || selection.category}</strong><strong>{formatCurrency(pricing.subtotal)}</strong></div><p className="text-[11px] text-[#6c706b] mt-1">{formatDate(selection.checkIn)} – {formatDate(selection.checkOut)}</p><p className="text-[11px] text-[#6c706b]">{selection.acType} · {selection.adults} adults, {selection.children} children</p>{pricing.extraAdultTotal > 0 && <p className="text-[10px] text-[#6c706b]">Additional adult: {formatCurrency(pricing.extraAdultTotal)}</p>}{pricing.extraChildTotal > 0 && <p className="text-[10px] text-[#6c706b]">Additional child: {formatCurrency(pricing.extraChildTotal)}</p>}{pricing.mattressTotal > 0 && <p className="text-[10px] text-[#6c706b]">Extra mattress: {formatCurrency(pricing.mattressTotal)}</p>}</div>)}</div><div className="py-4 space-y-2 text-xs"><div className="flex justify-between"><span className="text-[#6c706b]">Room & extras subtotal</span><span>{formatCurrency(subtotal)}</span></div><div className="flex justify-between"><span className="text-[#6c706b]">Tax (6% provisional)</span><span>{formatCurrency(tax)}</span></div></div><div className="border-t border-[#173e32]/10 pt-4 flex justify-between items-baseline"><span className="font-medium text-xs">Total payable</span><strong className="text-2xl font-semibold tracking-tight">{formatCurrency(total)}</strong></div><p className="text-[10px] text-[#8C7A6B] mt-2">50% advance: {formatCurrency(advance)} · Balance at check-in: {formatCurrency(balance)}</p><button type="button" onClick={() => setShowFullPriceDetails((v) => !v)} className="mt-4 inline-flex items-center gap-1.5 text-xs underline">{showFullPriceDetails ? 'Hide' : 'View'} night-wise tariff details <ChevronDown className={`w-3.5 h-3.5 ${showFullPriceDetails ? 'rotate-180' : ''}`} /></button>{showFullPriceDetails && <div className="mt-3 space-y-3">{[...roomCalculations].reverse().map(({ selection, room, pricing }, index) => <div key={selection.uid} className="rounded-lg bg-[#faf9f5] p-3 text-[10px]"><strong>{index + 1}. {room?.name} · {selection.acType}</strong><p className="mt-1 text-[#6c706b]">{formatDate(selection.checkIn)} – {formatDate(selection.checkOut)}</p>{pricing.nights.map((night, i) => <div key={i} className="flex justify-between mt-1"><span>{night.date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })} · {night.period}</span><span>{night.price === null ? 'Rate unavailable' : formatCurrency(night.price)}</span></div>)}</div>)}</div>}<button type="submit" className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#173e32] px-5 py-3 text-xs font-medium text-white">Continue to payment <ArrowRight className="w-3.5 h-3.5" /></button><p className="text-[10px] text-center text-[#8C7A6B] mt-3"><Lock className="inline w-3 h-3 mr-1" />You won't be charged yet</p></div><div className="rounded-xl bg-white p-5 shadow-sm border border-[#173e32]/10"><p className="text-[10px] uppercase tracking-[0.22em] text-[#8C7A6B] mb-2">NEED HELP?</p><p className="text-xs text-[#4c504b] mb-4">Our team can help with room selection.</p><div className="grid grid-cols-2 gap-2"><a href="https://wa.me/917799910091" target="_blank" rel="noreferrer" className="text-center border rounded-md py-2 text-xs"><MessageCircle className="inline w-3.5 h-3.5 mr-1" />WhatsApp</a><a href="tel:+917799910091" className="text-center border rounded-md py-2 text-xs"><Phone className="inline w-3.5 h-3.5 mr-1" />Call us</a></div></div></aside>
      </form></section>}

      {step === 2 && <section className="py-10 md:py-14 px-[4.5%]"><form onSubmit={handlePaymentSubmit} className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"><div className="lg:col-span-8 space-y-6"><div className="rounded-xl bg-white p-6 sm:p-8 border border-[#173e32]/10"><h2 className="font-serif text-2xl mb-5">Payment amount</h2><div className="grid sm:grid-cols-2 gap-4"><button type="button" onClick={() => setPaymentPlan('full')} className={`text-left rounded-xl p-5 border ${paymentPlan === 'full' ? 'border-[#173e32] bg-[#faf9f5]' : 'border-[#173e32]/15'}`}><span className="text-xs font-semibold">Pay full amount</span><p className="font-serif text-xl mt-2">{formatCurrency(total)}</p></button><button type="button" onClick={() => setPaymentPlan('advance')} className={`text-left rounded-xl p-5 border ${paymentPlan === 'advance' ? 'border-[#173e32] bg-[#faf9f5]' : 'border-[#173e32]/15'}`}><span className="text-xs font-semibold">Pay advance (50%)</span><p className="font-serif text-xl mt-2">{formatCurrency(advance)}</p><p className="text-[11px] text-[#6c706b]">Balance {formatCurrency(balance)} payable at check-in</p></button></div></div><div className="rounded-xl bg-white p-6 sm:p-8 border border-[#173e32]/10"><h2 className="font-serif text-2xl mb-5">Payment method</h2><div className="space-y-3">{[['upi', 'UPI', 'Google Pay, PhonePe, Paytm and BHIM'], ['card', 'Credit / Debit card', 'Visa, Mastercard and RuPay'], ['netbanking', 'Net banking', 'All major Indian banks'], ['wallet', 'Wallets', 'Supported digital wallets']].map(([id, title, subtitle]) => <button type="button" key={id} onClick={() => setPaymentMethod(id)} className={`w-full flex items-center justify-between text-left rounded-lg border p-4 ${paymentMethod === id ? 'border-[#173e32] bg-[#faf9f5]' : 'border-[#173e32]/15'}`}><span><strong className="block text-xs">{title}</strong><small className="text-[10px] text-[#6c706b]">{subtitle}</small></span><span className={`w-4 h-4 rounded-full border ${paymentMethod === id ? 'bg-[#173e32] border-[#173e32]' : 'border-[#173e32]/30'}`} /></button>)}</div>{paymentMethod === 'upi' && <div className="mt-4 flex flex-wrap gap-2">{UPI_APPS.map((app) => <button type="button" key={app} onClick={() => setSelectedUpiApp(app)} className={`rounded-md border px-3 py-2 text-xs ${selectedUpiApp === app ? 'border-[#173e32] bg-[#eae2d3]' : 'border-[#173e32]/15'}`}>{app}</button>)}</div>}</div><div className="rounded-xl bg-white p-6 sm:p-8 border border-[#173e32]/10"><h2 className="font-serif text-2xl mb-4">Before you pay</h2><p className="text-xs text-[#6c706b] leading-relaxed mb-4">72+ hours before check-in: 100% advance refund. From 24 to under 72 hours: 50% refund. Under 24 hours or no-show: no refund.</p><label className="flex gap-2 text-xs"><input type="checkbox" checked={agreedTerms} onChange={(e) => setAgreedTerms(e.target.checked)} className="accent-[#173e32]" />I agree to the booking terms and cancellation policy.</label></div><div className="flex justify-between"><button type="button" onClick={() => { setStep(1); setPaymentNotice(''); }} className="text-xs underline">← Back to stay details</button></div>{step2Error && <p className="text-xs text-red-700">{step2Error}</p>}{paymentNotice && <p className="rounded-md bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900">{paymentNotice}</p>}</div><aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-xl bg-white p-6 border border-[#173e32]/10"><h3 className="font-serif text-2xl mb-4">Payment summary</h3><div className="space-y-3 border-y py-4">{[...roomCalculations].reverse().map(({ selection, room, pricing }) => <div key={selection.uid} className="flex justify-between gap-3 text-xs"><span>{room?.name} · {selection.acType}<small className="block mt-1 text-[#6c706b]">{formatDate(selection.checkIn)} – {formatDate(selection.checkOut)}</small></span><strong>{formatCurrency(pricing.subtotal)}</strong></div>)}</div><div className="flex justify-between text-xs py-3"><span>Total including provisional 6% tax</span><strong>{formatCurrency(total)}</strong></div><div className="flex justify-between items-baseline border-t pt-4"><span className="text-xs">Pay now</span><strong className="text-2xl font-semibold tracking-tight">{formatCurrency(payableNow)}</strong></div><p className="text-[10px] text-[#8C7A6B] mt-2">{paymentPlan === 'advance' ? `Balance ${formatCurrency(balance)} at check-in` : 'Full amount selected'}</p><button type="submit" className="mt-5 w-full rounded-md bg-[#173e32] text-white py-3 text-xs">Continue securely</button><p className="mt-3 text-[10px] text-center text-[#8C7A6B]"><ShieldCheck className="inline w-3 h-3 mr-1" />Payment gateway integration pending</p></aside></form></section>}

      {showBookingInfo && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10251f]/60 p-4" role="dialog" aria-modal="true" aria-labelledby="booking-info-title" onClick={() => setShowBookingInfo(false)}>
        <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#fffefa] p-5 sm:p-7 shadow-2xl" onClick={(event) => event.stopPropagation()}>
          <div className="flex items-start justify-between gap-4 border-b border-[#173e32]/10 pb-4"><div><p className="text-[9px] uppercase tracking-[0.2em] text-[#8C7A6B]">Sripada Resort</p><h2 id="booking-info-title" className="mt-1 font-serif text-2xl text-[#173e32]">{infoCategory === 'all' ? 'Booking information' : `${roomOptions.find((room) => room.id === infoCategory)?.name || 'Room'} information`}</h2><p className="mt-1 text-[11px] text-[#6c706b]">Room rules, facilities, payment and cancellation.</p></div><button type="button" onClick={() => setShowBookingInfo(false)} className="rounded-full border border-[#173e32]/15 px-3 py-1.5 text-xs">Close</button></div>
          <div className="mt-5 space-y-5 text-[11px] leading-relaxed text-[#4c504b]">
            {(infoCategory === 'all' || infoCategory === 'standard') && <section><h3 className="text-sm font-semibold text-[#173e32]">Standard Rooms</h3><p className="mt-2">Maximum 3 guests per room: up to 2 adults (12+ years) + 1 child (under 12 years). No additional adult or child is permitted.</p><p className="mt-2">Weekday: AC ₹3,500 · Non-AC ₹3,000. Weekend: AC ₹4,000 · Non-AC ₹3,500.</p></section>}
            {(infoCategory === 'all' || infoCategory === 'premium') && <section><h3 className="text-sm font-semibold text-[#173e32]">Premium Cottages</h3><p className="mt-2">Base tariff includes 2 adults + 1 child. Maximum 4 guests: either 3 adults + 1 child OR 2 adults + 2 children. Only one additional adult OR one additional child is allowed.</p><p className="mt-2">Extra adult: ₹1,000/night · Extra child: ₹500/night · Extra mattress: ₹500/night.</p><p className="mt-2">Weekday: AC ₹4,500 · Non-AC ₹4,000. Weekend: AC ₹5,000 · Non-AC ₹4,500.</p></section>}
            {(infoCategory === 'all' || infoCategory === 'luxury') && <section><h3 className="text-sm font-semibold text-[#173e32]">Luxury Cottages</h3><p className="mt-2">Base tariff includes 2 adults + 1 child. Maximum 4 guests: either 3 adults + 1 child OR 2 adults + 2 children. Only one additional adult OR one additional child is allowed.</p><p className="mt-2">Extra adult: ₹1,500/night · Extra child: ₹500/night · Extra mattress: ₹500/night.</p><p className="mt-2">AC only. Weekday: ₹5,500 · Weekend: ₹6,000.</p></section>}
            <section><h3 className="text-sm font-semibold text-[#173e32]">Included resort facilities</h3><p className="mt-2">Complimentary breakfast, swimming pool, indoor and outdoor games, rain dance, daily housekeeping and Wi-Fi (subject to availability and operating timings).</p></section>
            <section><h3 className="text-sm font-semibold text-[#173e32]">Check-in & payment</h3><p className="mt-2">Check-in 11:00 AM · Check-out 10:00 AM. 50% advance to confirm the reservation; remaining 50% payable at check-in.</p></section>
            <section><h3 className="text-sm font-semibold text-[#173e32]">Cancellation</h3><p className="mt-2">72 hours or more before check-in: 100% advance refund. 24 to under 72 hours: 50% refund. Under 24 hours or no-show: no refund.</p></section>
            <section><h3 className="text-sm font-semibold text-[#173e32]">Rescheduling</h3><p className="mt-2">7+ days before check-in: one free change. 3–6 days: ₹500. Under 3 days: changes are not permitted.</p></section>
            <p className="rounded-lg bg-[#f3efe6] p-3 text-[10px]">Tariff days: Monday–Thursday weekday; Friday–Sunday weekend. Tax estimate is provisional and must be confirmed by the resort/CA.</p>
          </div>
        </div>
      </div>}
    </main>
  );
}
