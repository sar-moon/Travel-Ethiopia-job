import React, { useState, useCallback, useEffect } from 'react';
import { X, Mail, ArrowLeft, ArrowRight } from 'lucide-react';
import './SignUpPage.css';
import PortalHeader from './components/PortalHeader.jsx';
import TourismBackgroundScenery, {
  BACKGROUND_SCENES,
} from './components/TourismBackgroundScenery.jsx';
import TourismSceneIllustration from './components/TourismSceneIllustration.jsx';
import TourismProviderSection from './components/TourismProviderSection.jsx';
import SignUpForm from './components/SignUpForm.jsx';
import LoginForm from './components/LoginForm.jsx';
import SubmissionTypeSelector from './components/SubmissionTypeSelector.jsx';
import ProviderAccountView from './components/ProviderAccountView.jsx';
import {
  initiateGoogleAuth,
  getCurrentUserSession,
  logoutUserSession,
  getSavedDestinationId,
  saveDestinationId,
} from '../../services/authService.js';

export default function SignUpPage({
  onNavigate = undefined,
  onLoginClick = undefined,
}) {
  const [navNotice, setNavNotice] = useState('');
  const [selectedRegion, setSelectedRegion] = useState(undefined);
  const [selectedCategory, setSelectedCategory] = useState(undefined);
  const [submissionCategory, setSubmissionCategory] = useState(undefined);
  const [activeDestinationId, setActiveDestinationId] = useState(
    () => getSavedDestinationId() || 'lalibela'
  );
  const [currentUser, setCurrentUser] = useState(() =>
    getCurrentUserSession()
  );
  const [signUpModalOpen, setSignUpModalOpen] = useState(false);
  const [signUpStep, setSignUpStep] = useState('chooser');
  const [googleNotice, setGoogleNotice] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);

  const activeScene =
    BACKGROUND_SCENES[activeDestinationId] || BACKGROUND_SCENES.lalibela;

  const handleOpenProviderModal = useCallback(
    (categoryValue) => {
      setSelectedCategory(categoryValue || undefined);
      setGoogleNotice('');
      if (currentUser) {
        if (categoryValue) {
          setSubmissionCategory(categoryValue);
          setSignUpStep('account');
        } else {
          setSignUpStep('submission-type');
        }
      } else {
        setSignUpStep('chooser');
      }
      setSignUpModalOpen(true);
    },
    [currentUser]
  );

  const handleOpenAccount = useCallback(() => {
    setSignUpStep('account');
    setGoogleNotice('');
    setSignUpModalOpen(true);
  }, []);

  const handleLogout = useCallback(() => {
    logoutUserSession();
    setCurrentUser(null);
    setSubmissionCategory(undefined);
    setSignUpModalOpen(false);
  }, []);

  // After Sign Up or Login, bring the user to the 15-category Select Submission Type chooser
  const handleAuthSuccess = useCallback((user) => {
    setCurrentUser(user);
    setSignUpStep('submission-type');
  }, []);

  useEffect(() => {
    if (!signUpModalOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSignUpModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [signUpModalOpen]);

  const handleGoogleContinue = async () => {
    setGoogleNotice('');
    setGoogleLoading(true);
    try {
      const res = await initiateGoogleAuth(selectedCategory);
      if (res.ok && res.user) {
        setCurrentUser(res.user);
        setSignUpStep('submission-type');
      } else if (!res.ok) {
        setGoogleNotice(res.message);
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSelectDestination = useCallback((destination, isExplicitClick) => {
    setActiveDestinationId(destination.id);
    if (isExplicitClick) {
      saveDestinationId(destination.id);
      setSelectedRegion(destination.regionValue);
    }
  }, []);

  const handleNav = (routeId) => {
    if (onNavigate) {
      onNavigate(routeId);
      return;
    }
    if (routeId === 'about') {
      const target = document.getElementById('about');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    setNavNotice(
      `Standalone preview: "${routeId}" will connect when portal routes are mounted.`
    );
  };

  const handleLogin = () => {
    if (onLoginClick) {
      onLoginClick();
      return;
    }
    setGoogleNotice('');
    setSignUpStep('login');
    setSignUpModalOpen(true);
  };

  const isLightOverlayStep = signUpStep === 'submission-type';

  return (
    <div className="mot-signup-page">
      <PortalHeader
        onNavigate={handleNav}
        onLoginClick={handleLogin}
        onSignUpClick={() => handleOpenProviderModal(undefined)}
        currentUser={currentUser}
        onAccountClick={handleOpenAccount}
        onLogoutClick={handleLogout}
      />

      {navNotice && (
        <div className="border-b border-teal-200 bg-teal-50 px-6 py-2 text-xs text-teal-900 flex items-center justify-between gap-4">
          <span>{navNotice}</span>
          <button
            type="button"
            onClick={() => setNavNotice('')}
            className="font-semibold text-teal-900 hover:underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      <main className="flex-1 flex flex-col">
        <section className="relative flex flex-col justify-between">
          <TourismBackgroundScenery
            activeDestinationId={activeDestinationId}
            hideCaption
          />

          <div className="relative z-10 w-full max-w-[1040px] mx-auto px-6 pt-3 pb-2 lg:pt-4">
            <div className="mb-1 text-center">
              <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium tracking-[0.06em] text-amber-200 drop-shadow-sm">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0 text-amber-300"
                >
                  <path
                    d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="12" r="2.2" fill="currentColor" />
                </svg>
                <span>Ministry of Ethiopian Tourism</span>
              </div>

              <h1 className="mot-display mot-gateway-title mt-0.5 text-2xl sm:text-3xl lg:text-[2.125rem] font-bold tracking-tight text-white text-balance">
                Official Career Gateway
              </h1>

              <div
                aria-hidden="true"
                className="mx-auto mt-1.5 flex items-center justify-center gap-1.5"
              >
                <span className="h-[2px] w-7 rounded-full bg-teal-400/90" />
                <span className="h-[2px] w-11 rounded-full bg-amber-400/95" />
                <span className="h-[2px] w-7 rounded-full bg-red-400/90" />
              </div>
            </div>

            <TourismSceneIllustration
              onSelectDestination={handleSelectDestination}
              initialDestinationId={activeDestinationId}
            />
          </div>

          {/* Bottom Hero Row: Landmark Caption + Big Visible Become a Provider Button */}
          <div className="relative z-20 w-full max-w-[1040px] mx-auto px-6 pb-5 pt-1 flex flex-wrap items-center justify-between gap-4">
            <div className="rounded-md bg-slate-950/70 backdrop-blur-xs px-3.5 py-2 text-xs sm:text-sm font-medium text-white border border-white/20">
              {activeScene.caption}
            </div>

            <button
              type="button"
              onClick={() => handleOpenProviderModal(undefined)}
              className="inline-flex items-center gap-3 rounded-full bg-[#9BE032] hover:bg-[#8CD224] active:bg-[#7EC418] text-slate-950 font-extrabold text-base sm:text-lg px-7 py-3.5 shadow-[0_10px_28px_rgba(0,0,0,0.45)] ring-2 ring-white/85 transition-transform duration-150 hover:scale-[1.03] cursor-pointer whitespace-nowrap"
            >
              <span>Become a Provider</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </section>

        <TourismProviderSection onRegisterProvider={handleOpenProviderModal} />
      </main>

      <footer className="relative z-10 border-t border-slate-200 bg-white/95">
        <div className="max-w-[1280px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            &copy; {new Date().getFullYear()} Ministry of Ethiopian Tourism Employment Portal
          </span>
          <span>Addis Ababa, Ethiopia · Tourism &amp; Heritage Workforce</span>
        </div>
      </footer>

      {/* Full-Bleed Overlay for Sign Up, Login, 15-Category Select Submission Type, & Provider Account */}
      {signUpModalOpen && (
        <div
          className={`fixed inset-0 z-50 overflow-y-auto ${
            isLightOverlayStep ? 'bg-slate-50' : 'bg-slate-950'
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Ethiopian Tourism Account Portal"
        >
          {/* Gondar Fasil Ghebbi heritage castle background for auth steps */}
          {!isLightOverlayStep && (
            <div className="fixed inset-0 pointer-events-none">
              <img
                src="/src/assets/images/bg_gondar_fasilides_1797014130054.jpg"
                alt="Fasil Ghebbi historic castle in Gondar, Ethiopia"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(8, 15, 24, 0.56) 0%, rgba(8, 15, 24, 0.64) 55%, rgba(8, 15, 24, 0.78) 100%)',
                }}
              />
            </div>
          )}

          {/* Top Bar inside Overlay */}
          <div className="relative z-20 max-w-[1280px] mx-auto px-6 py-5 flex items-center justify-between">
            <span
              className={`mot-display text-lg font-extrabold tracking-tight ${
                isLightOverlayStep ? 'text-slate-900' : 'text-white'
              }`}
            >
              EthioTourism
              <span
                className={
                  isLightOverlayStep ? 'text-[#00897b]' : 'text-[#9BE032]'
                }
              >
                Jobs
              </span>
            </span>
            <button
              type="button"
              onClick={() => setSignUpModalOpen(false)}
              aria-label="Close portal overlay"
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                isLightOverlayStep
                  ? 'bg-white hover:bg-slate-100 border-slate-300 text-slate-800 shadow-xs'
                  : 'bg-white/15 hover:bg-white/25 border-white/30 text-white backdrop-blur-md'
              }`}
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          {/* Centered Content */}
          <div className="relative z-10 min-h-[calc(100vh-88px)] flex items-center justify-center px-6 pb-12">
            {signUpStep === 'chooser' && (
              <div className="w-full max-w-[540px] text-center">
                <p className="mot-display mot-gateway-title text-lg sm:text-[1.375rem] font-medium text-white leading-snug text-balance">
                  Discover Ethiopia, explore its heritage and start your journey.
                </p>

                {selectedCategory && (
                  <p className="mt-2.5 text-sm font-medium text-amber-200 mot-gateway-title">
                    Registering under: {selectedCategory}
                  </p>
                )}

                {googleNotice && (
                  <div
                    role="status"
                    className="mt-5 rounded-xl border border-amber-200/40 bg-slate-950/75 backdrop-blur-md px-4 py-3 text-xs sm:text-sm text-amber-100 text-left"
                  >
                    {googleNotice}
                  </div>
                )}

                <div className="mt-8 space-y-5">
                  <button
                    type="button"
                    onClick={handleGoogleContinue}
                    disabled={googleLoading}
                    className="w-full rounded-full border border-white/65 bg-white/10 hover:bg-white/20 active:bg-white/25 backdrop-blur-md px-6 py-4 flex items-center justify-center gap-3 text-base sm:text-lg font-semibold text-white transition-colors cursor-pointer disabled:opacity-65"
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="shrink-0"
                    >
                      <path
                        fill="#EA4335"
                        d="M12 5.04c1.64 0 3.12.56 4.28 1.67l3.2-3.2C17.54 1.69 14.99.64 12 .64 7.31.64 3.26 3.33 1.29 7.26l3.73 2.9C5.9 7.5 8.7 5.04 12 5.04z"
                      />
                      <path
                        fill="#4285F4"
                        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45c-.28 1.49-1.12 2.75-2.39 3.6l3.7 2.87c2.16-1.99 3.73-4.93 3.73-8.5z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.02 14.84A6.96 6.96 0 0 1 4.65 12c0-.99.17-1.94.37-2.84L1.29 6.26A11.35 11.35 0 0 0 .64 12c0 2.02.49 3.92 1.35 5.6l3.03-2.76z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23.36c3.05 0 5.62-1.01 7.49-2.74l-3.7-2.87c-1.02.68-2.32 1.09-3.79 1.09-3.3 0-6.1-2.46-6.98-5.76l-3.73 2.9C3.26 20.67 7.31 23.36 12 23.36z"
                      />
                    </svg>
                    <span>
                      {googleLoading
                        ? 'Connecting to Google...'
                        : 'Continue with Google'}
                    </span>
                  </button>

                  <div className="flex items-center gap-4 px-1">
                    <div className="h-px flex-1 bg-white/30" />
                    <span className="text-sm font-medium tracking-wider text-white/90">
                      OR
                    </span>
                    <div className="h-px flex-1 bg-white/30" />
                  </div>

                  <button
                    type="button"
                    onClick={() => setSignUpStep('email')}
                    className="w-full rounded-full bg-[#9BE032] hover:bg-[#8CD224] active:bg-[#7EC418] px-6 py-4 flex items-center justify-center gap-3 text-base sm:text-lg font-semibold text-slate-950 transition-colors cursor-pointer shadow-lg"
                  >
                    <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Sign Up with Email</span>
                  </button>
                </div>

                <p className="mt-8 text-sm sm:text-base text-white/95 mot-gateway-title">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setSignUpStep('login')}
                    className="font-semibold text-[#9BE032] hover:underline cursor-pointer"
                  >
                    Log In
                  </button>
                </p>
              </div>
            )}

            {signUpStep === 'email' && (
              <div className="w-full max-w-xl">
                <button
                  type="button"
                  onClick={() => setSignUpStep('chooser')}
                  className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#9BE032] transition-colors cursor-pointer mot-gateway-title"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back to sign-up options</span>
                </button>
                <SignUpForm
                  onNavigateToLogin={() => setSignUpStep('login')}
                  onAuthSuccess={handleAuthSuccess}
                  externalRegion={selectedRegion}
                  externalCategory={selectedCategory}
                />
              </div>
            )}

            {signUpStep === 'login' && (
              <div className="w-full max-w-md">
                <button
                  type="button"
                  onClick={() => setSignUpStep('chooser')}
                  className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#9BE032] transition-colors cursor-pointer mot-gateway-title"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back to sign-up options</span>
                </button>
                <LoginForm
                  onAuthSuccess={handleAuthSuccess}
                  onNavigateToSignUp={() => setSignUpStep('chooser')}
                />
              </div>
            )}

            {signUpStep === 'submission-type' && (
              <SubmissionTypeSelector
                user={currentUser}
                initialSelectedCategory={selectedCategory || submissionCategory}
                onContinue={(chosenCategory) => {
                  setSubmissionCategory(chosenCategory);
                  setSignUpStep('account');
                }}
                onOpenAccount={() => setSignUpStep('account')}
              />
            )}

            {signUpStep === 'account' && (
              <div className="w-full max-w-2xl">
                <ProviderAccountView
                  user={currentUser}
                  activeCategory={submissionCategory || selectedCategory}
                  onBackToSubmissionTypes={() => setSignUpStep('submission-type')}
                  onLogout={handleLogout}
                  onClose={() => setSignUpModalOpen(false)}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
