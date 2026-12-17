import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ETHIOPIAN_PROVIDER_CATEGORIES } from '../data/providerCategories.js';
import CategoryPhoto from './CategoryPhoto.jsx';
import { getProviderListings } from '../../../services/authService.js';

export default function SubmissionTypeSelector({
  user = null,
  initialSelectedCategory = undefined,
  onContinue = undefined,
  onOpenAccount = undefined,
}) {
  const [selectedValue, setSelectedValue] = useState(
    initialSelectedCategory || user?.businessCategory || ''
  );
  const [selectionError, setSelectionError] = useState('');

  const userListings = user?.id ? getProviderListings(user.id) : [];

  const getCountForCategory = (categoryValue) => {
    return userListings.filter((l) => l.category === categoryValue).length;
  };

  const handleSelectRow = (categoryValue) => {
    setSelectedValue(categoryValue);
    setSelectionError('');
  };

  const handleContinueClick = () => {
    if (!selectedValue) {
      setSelectionError('Please choose one of the 15 submission types to continue.');
      return;
    }
    if (onContinue) {
      onContinue(selectedValue);
    }
  };

  return (
    <div className="w-full max-w-[780px] mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 px-5 py-8 sm:px-10 sm:py-10">
      {/* Header matching Select Submission Type layout */}
      <div className="text-center">
        <div className="mot-display text-lg font-extrabold tracking-tight text-slate-900">
          EthioTourism<span className="text-[#00897b]">Jobs</span>
        </div>

        <h2 className="mot-display mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Select Submission Type
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Choose which of the 15 Ethiopian tourism categories you want to submit a listing for.
        </p>
      </div>

      {selectionError && (
        <div
          role="alert"
          className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-900 text-center"
        >
          {selectionError}
        </div>
      )}

      {/* 15 Vertical Choice Rows */}
      <div
        role="radiogroup"
        aria-label="Tourism Submission Types"
        className="mt-7 space-y-3.5"
      >
        {ETHIOPIAN_PROVIDER_CATEGORIES.map((item) => {
          const isSelected = selectedValue === item.categoryValue;
          const savedCount = getCountForCategory(item.categoryValue);

          return (
            <div
              key={item.id}
              role="radio"
              aria-checked={isSelected}
              tabIndex={0}
              onClick={() => handleSelectRow(item.categoryValue)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleSelectRow(item.categoryValue);
                }
              }}
              className={`rounded-2xl border px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[#00897b] bg-teal-50/70'
                  : 'border-slate-200 bg-slate-50/80 hover:bg-slate-100/80 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                {/* Radio Circle */}
                <span
                  aria-hidden="true"
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'border-[#00897b] bg-[#00897b] text-white'
                      : 'border-slate-400 bg-white'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                </span>

                {/* Circular Ethiopian Photo */}
                <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border border-slate-200 bg-slate-200">
                  <CategoryPhoto item={item} />
                </div>

                {/* Title & Listing Count */}
                <div className="min-w-0">
                  <div className="mot-display text-base sm:text-lg font-bold text-slate-900 truncate">
                    {item.shortTitle}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 tabular-nums">
                    {savedCount} {savedCount === 1 ? 'listing' : 'listings'}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectRow(item.categoryValue);
                }}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold shrink-0 whitespace-nowrap transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#00897b] text-white'
                    : 'bg-[#2c3e55] hover:bg-[#1e2d40] text-white'
                }`}
              >
                {isSelected ? 'Selected' : 'Select'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Bottom Continue Action */}
      <div className="mt-8 pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          type="button"
          onClick={handleContinueClick}
          className="inline-flex items-center justify-center gap-2.5 min-w-[200px] px-8 py-3.5 rounded-xl bg-[#00897b] hover:bg-[#00695c] text-white text-base font-bold shadow-md transition-colors cursor-pointer"
        >
          <span>Continue</span>
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>

        {user && onOpenAccount && (
          <button
            type="button"
            onClick={onOpenAccount}
            className="text-sm font-semibold text-slate-600 hover:text-[#00897b] hover:underline cursor-pointer"
          >
            View My Saved Listings ({userListings.length})
          </button>
        )}
      </div>
    </div>
  );
}
