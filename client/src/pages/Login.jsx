import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Mail,
  Phone,
} from 'lucide-react';
import poolImg from '../assets/pool.png';
import longShotImg from '../assets/long shot.png';

const LOGIN_HIGHLIGHTS = [
  'Faster checkout with saved details',
  'View and manage your stays',
  'Booking updates on WhatsApp',
];

const SIGNUP_HIGHLIGHTS = [
  'Save guest details for every booking',
  'Track payments and receipts',
  'Early access to seasonal packages',
];

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [otpMode, setOtpMode] = useState(false);

  // Login state
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(true);
  const [loginForm, setLoginForm] = useState({
    identifier: '',
    password: '',
  });

  // Sign up state
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [signupForm, setSignupForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    agreeTerms: true,
    marketingOptIn: false,
  });

  const [statusMessage, setStatusMessage] = useState('');

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    setOtpMode(false);
    setStatusMessage('');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (otpMode) {
      setStatusMessage(
        `One-time password sent to ${loginForm.identifier || 'your mobile/email'}.`
      );
      return;
    }

    setStatusMessage('Signed in successfully. Redirecting to SRIPADA...');
    setTimeout(() => {
      navigate('/');
    }, 900);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (signupForm.password.length < 8) {
      setStatusMessage('Password must be at least 8 characters long.');
      return;
    }
    if (signupForm.password !== signupForm.confirmPassword) {
      setStatusMessage('Password and confirm password do not match.');
      return;
    }
    if (!signupForm.agreeTerms) {
      setStatusMessage(
        'Please agree to the Terms of Use and Privacy Policy to continue.'
      );
      return;
    }

    setStatusMessage('Account created! Welcome to SRIPADA Resorts.');
    setTimeout(() => {
      navigate('/');
    }, 900);
  };

  const isSignup = mode === 'signup';
  const leftImage = isSignup ? longShotImg : poolImg;
  const highlights = isSignup ? SIGNUP_HIGHLIGHTS : LOGIN_HIGHLIGHTS;

  return (
    <main className="min-h-screen w-full bg-[#173e32] flex flex-col justify-between pt-32 sm:pt-36 pb-10 px-4 sm:px-6 md:px-10">
      {/* Top Context Strip Above Card for Navbar Clearance */}
      <div className="w-full max-w-[1160px] mx-auto mb-6 text-center text-white/85">
        <p className="text-[10px] uppercase tracking-[0.26em] text-[#b98b70] font-medium mb-1">
          GUEST PORTAL
        </p>
        <p className="text-xs text-white/75 font-light">
          Access your SRIPADA Resorts reservations, enquiries and stay preferences.
        </p>
      </div>

      {/* Main Split Auth Card */}
      <div className="w-full max-w-[1160px] mx-auto rounded-2xl bg-white overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 min-h-[660px]">
        {/* Left Visual Column */}
        <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full flex flex-col justify-between p-7 sm:p-9 text-white">
          <img
            src={leftImage}
            alt={
              isSignup
                ? 'Aerial view of Sripada Resorts cottages and swimming pool'
                : 'Poolside palm trees and lounge at Sripada Resorts'
            }
            className="absolute inset-0 h-full w-full object-cover object-center transition-all duration-500"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/25"
          />

          <div className="relative z-10">
            <Link to="/" className="inline-block leading-none">
              <span className="block font-serif text-xl tracking-[0.14em] text-white">
                SRIPADA
              </span>
              <span className="block text-[8px] uppercase tracking-[0.34em] text-white/80 mt-1">
                RESORTS
              </span>
            </Link>
          </div>

          <div className="relative z-10 mt-auto pt-16">
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/80 mb-2">
              {isSignup ? 'JOIN SRIPADA' : 'WELCOME BACK'}
            </p>

            {isSignup ? (
              <>
                <h2 className="font-serif text-3xl sm:text-[34px] font-normal leading-[1.12] mb-3">
                  Your time, your
                  <br />
                  experience.
                </h2>
                <p className="text-xs text-white/85 leading-relaxed mb-6 max-w-xs">
                  Create an account once and plan stays, day outings and
                  celebrations without filling in the same details again.
                </p>
              </>
            ) : (
              <>
                <h2 className="font-serif text-3xl sm:text-[34px] font-normal leading-[1.12] mb-3">
                  Where moments
                  <br />
                  become memories.
                </h2>
                <p className="text-xs text-white/85 leading-relaxed mb-6 max-w-xs">
                  Log in to view your bookings, keep guest details handy and
                  check out in a few steps.
                </p>
              </>
            )}

            <ul className="space-y-2.5 text-xs text-white/95">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-white stroke-[2.5]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7 bg-white px-6 py-9 sm:px-12 md:px-14 sm:py-10 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            {/* Segmented Tab Switcher */}
            <div className="grid grid-cols-2 rounded-lg bg-[#f3efe6] p-1 mb-7">
              <button
                type="button"
                onClick={() => handleModeChange('login')}
                className={`rounded-md py-2 text-xs font-medium transition-all cursor-pointer ${
                  !isSignup
                    ? 'bg-white text-[#173e32] shadow-2xs'
                    : 'text-[#6c706b] hover:text-[#173e32]'
                }`}
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('signup')}
                className={`rounded-md py-2 text-xs font-medium transition-all cursor-pointer ${
                  isSignup
                    ? 'bg-white text-[#173e32] shadow-2xs'
                    : 'text-[#6c706b] hover:text-[#173e32]'
                }`}
              >
                Sign up
              </button>
            </div>

            {!isSignup ? (
              /* LOG IN VIEW */
              <>
                <h1 className="font-serif text-3xl sm:text-[34px] font-normal text-[#173e32] mb-1.5">
                  Log in to your account
                </h1>
                <p className="text-xs text-[#6c706b] mb-6">
                  {otpMode
                    ? 'Enter your mobile number or email to receive a one-time code.'
                    : 'Use your email or mobile number to continue.'}
                </p>

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                      Email or mobile number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="ravi.kumar@email.com"
                        value={loginForm.identifier}
                        onChange={(e) =>
                          setLoginForm({
                            ...loginForm,
                            identifier: e.target.value,
                          })
                        }
                        className="w-full rounded-md border border-[#173e32]/25 bg-white pl-3.5 pr-10 py-2.5 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:border-[#173e32] focus:outline-none"
                      />
                      <Mail className="w-4 h-4 text-[#6c706b] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {!otpMode && (
                    <div>
                      <label className="block text-[11px] font-medium text-[#173e32] mb-1.5">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          type={showLoginPassword ? 'text' : 'password'}
                          required
                          placeholder="••••••••••"
                          value={loginForm.password}
                          onChange={(e) =>
                            setLoginForm({
                              ...loginForm,
                              password: e.target.value,
                            })
                          }
                          className="w-full rounded-md border border-[#173e32]/15 bg-[#faf9f5] pl-3.5 pr-10 py-2.5 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:border-[#173e32] focus:bg-white focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowLoginPassword((prev) => !prev)}
                          aria-label={
                            showLoginPassword ? 'Hide password' : 'Show password'
                          }
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6c706b] hover:text-[#173e32] cursor-pointer"
                        >
                          {showLoginPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {!otpMode && (
                    <div className="flex items-center justify-between text-xs pt-0.5">
                      <label className="inline-flex items-center gap-2 text-[#4c504b] cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={keepLoggedIn}
                          onChange={(e) => setKeepLoggedIn(e.target.checked)}
                          className="w-3.5 h-3.5 rounded-xs accent-[#173e32] cursor-pointer"
                        />
                        <span>Keep me logged in</span>
                      </label>

                      <button
                        type="button"
                        onClick={() =>
                          setStatusMessage(
                            'Enter your email or mobile above and click "Log in with OTP" to reset access.'
                          )
                        }
                        className="font-medium text-[#173e32] underline underline-offset-2 hover:text-[#2b5e4e] cursor-pointer"
                      >
                        Forgot password?
                      </button>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#173e32] px-5 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors group cursor-pointer mt-1"
                  >
                    <span>{otpMode ? 'Send OTP' : 'Log in'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>

                  {statusMessage && (
                    <p className="rounded-md bg-[#f3efe6] px-3.5 py-2 text-xs text-[#173e32]">
                      {statusMessage}
                    </p>
                  )}
                </form>

                {/* Centered Divider */}
                <div className="my-6 flex items-center gap-3">
                  <div className="h-[1px] flex-1 bg-[#173e32]/12" />
                  <span className="text-[11px] text-[#8C7A6B] whitespace-nowrap">
                    or continue with
                  </span>
                  <div className="h-[1px] flex-1 bg-[#173e32]/12" />
                </div>

                {/* Social / OTP Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setStatusMessage(
                        'Google Sign-In will connect once OAuth credentials are configured.'
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#173e32]/20 bg-white px-4 py-2.5 text-xs font-medium text-[#173e32] hover:bg-[#faf9f5] transition-colors cursor-pointer"
                  >
                    <span className="font-serif font-semibold text-sm">G</span>
                    <span>Continue with Google</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOtpMode((prev) => !prev);
                      setStatusMessage('');
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#173e32]/20 bg-white px-4 py-2.5 text-xs font-medium text-[#173e32] hover:bg-[#faf9f5] transition-colors cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#173e32]" />
                    <span>{otpMode ? 'Use Password' : 'Log in with OTP'}</span>
                  </button>
                </div>

                <p className="text-center text-xs text-[#6c706b] mt-6">
                  New to SRIPADA?{' '}
                  <button
                    type="button"
                    onClick={() => handleModeChange('signup')}
                    className="font-medium text-[#173e32] underline underline-offset-2 hover:text-[#2b5e4e] cursor-pointer"
                  >
                    Create an account
                  </button>
                </p>
              </>
            ) : (
              /* SIGN UP VIEW */
              <>
                <h1 className="font-serif text-3xl sm:text-[34px] font-normal text-[#173e32] mb-1">
                  Create your account
                </h1>
                <p className="text-xs text-[#6c706b] mb-5">
                  It takes less than a minute.
                </p>

                <form onSubmit={handleSignupSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-medium text-[#173e32] mb-1">
                        First name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your first name"
                        value={signupForm.firstName}
                        onChange={(e) =>
                          setSignupForm({
                            ...signupForm,
                            firstName: e.target.value,
                          })
                        }
                        className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:border-[#173e32] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-[#173e32] mb-1">
                        Last name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your last name"
                        value={signupForm.lastName}
                        onChange={(e) =>
                          setSignupForm({
                            ...signupForm,
                            lastName: e.target.value,
                          })
                        }
                        className="w-full rounded-md border border-[#173e32]/15 bg-white px-3.5 py-2 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:border-[#173e32] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#173e32] mb-1">
                      Email
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={signupForm.email}
                        onChange={(e) =>
                          setSignupForm({
                            ...signupForm,
                            email: e.target.value,
                          })
                        }
                        className="w-full rounded-md border border-[#173e32]/15 bg-white pl-3.5 pr-10 py-2 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:border-[#173e32] focus:outline-none"
                      />
                      <Mail className="w-4 h-4 text-[#6c706b] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#173e32] mb-1">
                      Mobile number
                    </label>
                    <div className="flex items-center rounded-md border border-[#173e32]/15 bg-white overflow-hidden focus-within:border-[#173e32]">
                      <span className="px-3 py-2 text-xs text-[#6c706b] border-r border-[#173e32]/12 bg-[#faf9f5] select-none">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        placeholder="XXXXX XXXXX"
                        value={signupForm.mobile}
                        onChange={(e) =>
                          setSignupForm({
                            ...signupForm,
                            mobile: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:outline-none"
                      />
                    </div>
                    <p className="text-[10px] text-[#8C7A6B] mt-1">
                      We&apos;ll send booking updates on this number.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-medium text-[#173e32] mb-1">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          type={showSignupPassword ? 'text' : 'password'}
                          required
                          placeholder="Create a password"
                          value={signupForm.password}
                          onChange={(e) =>
                            setSignupForm({
                              ...signupForm,
                              password: e.target.value,
                            })
                          }
                          className="w-full rounded-md border border-[#173e32]/15 bg-white pl-3.5 pr-9 py-2 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:border-[#173e32] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowSignupPassword((prev) => !prev)}
                          aria-label={
                            showSignupPassword
                              ? 'Hide password'
                              : 'Show password'
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6c706b] hover:text-[#173e32] cursor-pointer"
                        >
                          {showSignupPassword ? (
                            <EyeOff className="w-3.5 h-3.5" />
                          ) : (
                            <Eye className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                      <p className="text-[10px] text-[#8C7A6B] mt-1">
                        At least 8 characters
                      </p>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-[#173e32] mb-1">
                        Confirm password
                      </label>
                      <div className="relative">
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          required
                          placeholder="Re-enter password"
                          value={signupForm.confirmPassword}
                          onChange={(e) =>
                            setSignupForm({
                              ...signupForm,
                              confirmPassword: e.target.value,
                            })
                          }
                          className="w-full rounded-md border border-[#173e32]/15 bg-white pl-3.5 pr-9 py-2 text-xs text-[#173e32] placeholder:text-[#8C7A6B]/70 focus:border-[#173e32] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword((prev) => !prev)
                          }
                          aria-label={
                            showConfirmPassword
                              ? 'Hide confirm password'
                              : 'Show confirm password'
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6c706b] hover:text-[#173e32] cursor-pointer"
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="w-3.5 h-3.5" />
                          ) : (
                            <Eye className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-0.5 text-[11px] text-[#4c504b]">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={signupForm.agreeTerms}
                        onChange={(e) =>
                          setSignupForm({
                            ...signupForm,
                            agreeTerms: e.target.checked,
                          })
                        }
                        className="w-3.5 h-3.5 rounded-xs accent-[#173e32] cursor-pointer"
                      />
                      <span>
                        I agree to the{' '}
                        <Link
                          to="/terms"
                          className="underline text-[#173e32] hover:text-[#2b5e4e]"
                        >
                          Terms of Use
                        </Link>{' '}
                        and{' '}
                        <Link
                          to="/privacy"
                          className="underline text-[#173e32] hover:text-[#2b5e4e]"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={signupForm.marketingOptIn}
                        onChange={(e) =>
                          setSignupForm({
                            ...signupForm,
                            marketingOptIn: e.target.checked,
                          })
                        }
                        className="w-3.5 h-3.5 rounded-xs accent-[#173e32] cursor-pointer"
                      />
                      <span>
                        Send me offers and seasonal packages (optional)
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#173e32] px-5 py-3 text-xs font-medium text-white hover:bg-[#123127] transition-colors group cursor-pointer"
                  >
                    <span>Create account</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>

                  {statusMessage && (
                    <p className="rounded-md bg-[#f3efe6] px-3.5 py-2 text-xs text-[#173e32]">
                      {statusMessage}
                    </p>
                  )}
                </form>

                {/* Centered Divider */}
                <div className="my-5 flex items-center gap-3">
                  <div className="h-[1px] flex-1 bg-[#173e32]/12" />
                  <span className="text-[11px] text-[#8C7A6B] whitespace-nowrap">
                    or continue with
                  </span>
                  <div className="h-[1px] flex-1 bg-[#173e32]/12" />
                </div>

                {/* Sign up with Google */}
                <button
                  type="button"
                  onClick={() =>
                    setStatusMessage(
                      'Google Sign-Up will connect once OAuth credentials are configured.'
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-[#173e32]/20 bg-white px-4 py-2.5 text-xs font-medium text-[#173e32] hover:bg-[#faf9f5] transition-colors cursor-pointer"
                >
                  <span className="font-serif font-semibold text-sm">G</span>
                  <span>Sign up with Google</span>
                </button>

                <p className="text-center text-xs text-[#6c706b] mt-5">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => handleModeChange('login')}
                    className="font-medium text-[#173e32] underline underline-offset-2 hover:text-[#2b5e4e] cursor-pointer"
                  >
                    Log in
                  </button>
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="h-4" />
    </main>
  );
}