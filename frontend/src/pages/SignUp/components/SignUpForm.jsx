import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { registerUserAccount } from '../../../services/authService.js';

const ETHIOPIAN_TOURISM_REGIONS = [
  'Addis Ababa',
  'Amhara (Lalibela & Gondar)',
  'Tigray (Axum & Gheralta)',
  'Oromia (Bale & Rift Valley)',
  'Sidama (Hawassa)',
  'South Ethiopia (Omo & Arba Minch)',
  'Afar (Danakil & Awash)',
  'Harari (Harar Jugol)',
  'Dire Dawa',
  'Somali',
  'Benishangul-Gumuz',
  'Gambela',
];

const EMPLOYER_CATEGORIES = [
  'Tour Guides',
  'Travel Agencies and Tour Operators',
  'Hotels',
  'Guesthouses and Lodges',
  'Homestay and Rental Providers',
  'Restaurants',
  'Cafes and Coffee Shops',
  'Food and Catering Services',
  'Souvenir Shops',
  'Handicraft Producers',
  'Clothing and Jewelry Shops',
  'Coffee and Agricultural Product Sellers',
  'Photography and Videography Services',
  'Transportation Providers',
  'Tourism Support Services',
];

function createInitialState() {
  return {
    organizationName: '',
    fullName: '',
    email: '',
    phone: '',
    region: ETHIOPIAN_TOURISM_REGIONS[0],
    businessCategory: EMPLOYER_CATEGORIES[0],
    tourismLicenseNo: '',
    password: '',
    confirmPassword: '',
    acceptedTerms: false,
  };
}

export default function SignUpForm({
  onNavigateToLogin = undefined,
  onAuthSuccess = undefined,
  externalRegion = undefined,
  externalCategory = undefined,
}) {
  const [form, setForm] = useState(createInitialState);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  useEffect(() => {
    if (externalRegion && ETHIOPIAN_TOURISM_REGIONS.includes(externalRegion)) {
      setForm((prev) => ({ ...prev, region: externalRegion }));
    }
  }, [externalRegion]);

  useEffect(() => {
    if (externalCategory && EMPLOYER_CATEGORIES.includes(externalCategory)) {
      setForm((prev) => ({ ...prev, businessCategory: externalCategory }));
    }
  }, [externalCategory]);

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.organizationName.trim()) {
      nextErrors.organizationName = 'Organization or business name is required.';
    }
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Contact person full name is required.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid official email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 9) {
      nextErrors.phone =
        'Enter a valid Ethiopian phone number (e.g., +251 91 123 4567).';
    }
    if (form.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!form.acceptedTerms) {
      nextErrors.acceptedTerms =
        'Please accept the Ministry of Ethiopian Tourism Employment Portal guidelines.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitResult(null);
    if (!validate()) return;

    const payload = {
      role: 'employer',
      organizationName: form.organizationName.trim(),
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      region: form.region,
      businessCategory: form.businessCategory,
      tourismLicenseNo: form.tourismLicenseNo.trim() || undefined,
      password: form.password,
    };

    setSubmitting(true);
    try {
      const res = await registerUserAccount(payload);
      if (res.ok) {
        setSubmitResult({
          tone: 'success',
          text: res.message,
        });
        setForm(createInitialState());
        if (onAuthSuccess && res.user) {
          onAuthSuccess(res.user);
        }
      } else if (!res.backendConnected) {
        setSubmitResult({
          tone: 'info',
          text: res.message,
        });
      } else {
        setSubmitResult({
          tone: 'error',
          text: res.message,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mot-form-card p-6 sm:p-8">
      {submitResult && (
        <div
          role={submitResult.tone === 'error' ? 'alert' : 'status'}
          className={`mb-5 rounded-lg border px-4 py-3 text-sm flex items-start gap-2.5 ${
            submitResult.tone === 'success'
              ? 'border-teal-200 bg-teal-50 text-teal-950'
              : submitResult.tone === 'info'
                ? 'border-amber-200 bg-amber-50 text-amber-950'
                : 'border-red-200 bg-red-50 text-red-900'
          }`}
        >
          {submitResult.tone === 'success' ? (
            <CheckCircle2
              className="w-4 h-4 text-[#00897b] shrink-0 mt-0.5"
              aria-hidden="true"
            />
          ) : (
            <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <span>{submitResult.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="signup-org-name" className="mot-label">
            Organization / Business Name *
          </label>
          <input
            id="signup-org-name"
            type="text"
            className="mot-input"
            placeholder="e.g., Lalibela Heritage Eco-Lodge & Tours"
            aria-invalid={Boolean(errors.organizationName)}
            value={form.organizationName}
            onChange={(e) =>
              handleFieldChange('organizationName', e.target.value)
            }
          />
          {errors.organizationName && (
            <div className="mot-error">{errors.organizationName}</div>
          )}
        </div>

        <div>
          <label htmlFor="signup-fullname" className="mot-label">
            Contact Person Full Name *
          </label>
          <input
            id="signup-fullname"
            type="text"
            autoComplete="name"
            className="mot-input"
            placeholder="e.g., Abebe Bikila"
            aria-invalid={Boolean(errors.fullName)}
            value={form.fullName}
            onChange={(e) => handleFieldChange('fullName', e.target.value)}
          />
          {errors.fullName && (
            <div className="mot-error">{errors.fullName}</div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="signup-email" className="mot-label">
              Official Work Email *
            </label>
            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              className="mot-input"
              placeholder="name@tourism.et"
              aria-invalid={Boolean(errors.email)}
              value={form.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
            />
            {errors.email && <div className="mot-error">{errors.email}</div>}
          </div>

          <div>
            <label htmlFor="signup-phone" className="mot-label">
              Phone Number *
            </label>
            <input
              id="signup-phone"
              type="tel"
              autoComplete="tel"
              className="mot-input"
              placeholder="+251 91 123 4567"
              aria-invalid={Boolean(errors.phone)}
              value={form.phone}
              onChange={(e) => handleFieldChange('phone', e.target.value)}
            />
            {errors.phone && <div className="mot-error">{errors.phone}</div>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="signup-region" className="mot-label">
              Tourism Region / Destination Hub *
            </label>
            <select
              id="signup-region"
              className="mot-select"
              value={form.region}
              onChange={(e) => handleFieldChange('region', e.target.value)}
            >
              {ETHIOPIAN_TOURISM_REGIONS.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="signup-category" className="mot-label">
              Business Category *
            </label>
            <select
              id="signup-category"
              className="mot-select"
              value={form.businessCategory}
              onChange={(e) =>
                handleFieldChange('businessCategory', e.target.value)
              }
            >
              {EMPLOYER_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="signup-license" className="mot-label">
            Ministry Tourism License / Registration No. (Optional)
          </label>
          <input
            id="signup-license"
            type="text"
            className="mot-input"
            placeholder="e.g., MOT-ET-2026-0419"
            value={form.tourismLicenseNo}
            onChange={(e) =>
              handleFieldChange('tourismLicenseNo', e.target.value)
            }
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="signup-password" className="mot-label">
              Password *
            </label>
            <div className="relative">
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                className="mot-input pr-10"
                placeholder="Min. 8 characters"
                aria-invalid={Boolean(errors.password)}
                value={form.password}
                onChange={(e) => handleFieldChange('password', e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-800"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {errors.password && (
              <div className="mot-error">{errors.password}</div>
            )}
          </div>

          <div>
            <label htmlFor="signup-confirm-password" className="mot-label">
              Confirm Password *
            </label>
            <div className="relative">
              <input
                id="signup-confirm-password"
                type={showConfirmPassword ? 'text' : 'password'}
                autoComplete="new-password"
                className="mot-input pr-10"
                placeholder="Re-enter password"
                aria-invalid={Boolean(errors.confirmPassword)}
                value={form.confirmPassword}
                onChange={(e) =>
                  handleFieldChange('confirmPassword', e.target.value)
                }
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword
                    ? 'Hide confirm password'
                    : 'Show confirm password'
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-800"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <div className="mot-error">{errors.confirmPassword}</div>
            )}
          </div>
        </div>

        <div className="pt-1">
          <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-600 leading-relaxed">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#00897b] focus:ring-[#00897b]"
              checked={form.acceptedTerms}
              onChange={(e) =>
                handleFieldChange('acceptedTerms', e.target.checked)
              }
            />
            <span>
              I agree to the{' '}
              <a
                href="#terms"
                onClick={(e) => e.preventDefault()}
                className="font-semibold text-[#00897b] hover:underline"
              >
                Ministry of Ethiopian Tourism Portal Terms
              </a>{' '}
              and ethical hospitality &amp; heritage guiding standards.
            </span>
          </label>
          {errors.acceptedTerms && (
            <div className="mot-error">{errors.acceptedTerms}</div>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mot-btn-primary w-full mt-2"
        >
          <span>
            {submitting
              ? 'Submitting Registration...'
              : 'Register Tourism Employer'}
          </span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-slate-200 text-center text-sm text-slate-600">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onNavigateToLogin}
          className="font-semibold text-[#00897b] hover:underline"
        >
          Login to Portal
        </button>
      </div>
    </div>
  );
}
