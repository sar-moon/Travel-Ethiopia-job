import React, { useState, useEffect } from 'react';
import { Plus, Trash2, LogOut, MapPin, Building2, Mail, Phone } from 'lucide-react';
import {
  getProviderListings,
  addProviderListing,
  deleteProviderListing,
} from '../../../services/authService.js';

export default function ProviderAccountView({
  user = null,
  activeCategory = undefined,
  onBackToSubmissionTypes = undefined,
  onLogout = undefined,
  onClose = undefined,
}) {
  const [listings, setListings] = useState([]);
  const [title, setTitle] = useState('');
  const [destination, setDestination] = useState('Lalibela');
  const [priceEtb, setPriceEtb] = useState('');
  const [summary, setSummary] = useState('');
  const [formError, setFormError] = useState('');

  const resolvedCategory =
    activeCategory || user?.businessCategory || 'Tourism Service';

  useEffect(() => {
    if (user?.id) {
      setListings(getProviderListings(user.id));
    }
  }, [user]);

  if (!user) return null;

  const handleAddListing = (e) => {
    e.preventDefault();
    setFormError('');
    if (!title.trim()) {
      setFormError('Enter a service or listing title.');
      return;
    }
    const updated = addProviderListing(user.id, {
      title: title.trim(),
      destination: destination.trim() || user.region || 'Ethiopia',
      priceEtb: priceEtb.trim() || 'Negotiable',
      summary: summary.trim(),
      category: resolvedCategory,
    });
    setListings(updated);
    setTitle('');
    setPriceEtb('');
    setSummary('');
  };

  const handleDelete = (listingId) => {
    const updated = deleteProviderListing(user.id, listingId);
    setListings(updated);
  };

  return (
    <div className="mot-form-card p-6 sm:p-8 space-y-6">
      {/* Saved Provider Profile Summary */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#00897b]">
            Saved Local Provider Session
          </p>
          <h2 className="mot-display text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            {user.organizationName || user.fullName}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {user.businessCategory} · {user.region}
          </p>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0 self-start"
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Log out</span>
        </button>
      </div>

      {/* Contact Metadata */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 bg-slate-50 rounded-xl p-4 border border-slate-200">
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-[#00897b] shrink-0" aria-hidden="true" />
          <span className="truncate">{user.fullName}</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-[#00897b] shrink-0" aria-hidden="true" />
          <span className="truncate">{user.email}</span>
        </div>
        {user.phone && (
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#00897b] shrink-0" aria-hidden="true" />
            <span>{user.phone}</span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#00897b] shrink-0" aria-hidden="true" />
          <span>{user.tourismLicenseNo ? `License: ${user.tourismLicenseNo}` : user.region}</span>
        </div>
      </div>

      {/* Add & View Saved Tourism Services (GoWise localStorage Preview) */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="mot-display text-base font-bold text-slate-900">
            Submit Listing · {resolvedCategory}
          </h3>
          {onBackToSubmissionTypes && (
            <button
              type="button"
              onClick={onBackToSubmissionTypes}
              className="text-xs font-semibold text-[#00897b] hover:underline cursor-pointer"
            >
              Change Submission Type
            </button>
          )}
        </div>
        <p className="text-xs text-slate-600 mt-0.5">
          Add services under <strong className="font-semibold">{resolvedCategory}</strong> and save them in local storage.
        </p>

        <form onSubmit={handleAddListing} className="mt-4 space-y-3 bg-slate-50/80 p-4 rounded-xl border border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="listing-title" className="mot-label">
                Service / Tour Title *
              </label>
              <input
                id="listing-title"
                type="text"
                className="mot-input"
                placeholder="e.g., 2-Day Lalibela Heritage Tour"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="listing-dest" className="mot-label">
                  Destination
                </label>
                <input
                  id="listing-dest"
                  type="text"
                  className="mot-input"
                  placeholder="Lalibela"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="listing-price" className="mot-label">
                  Price (ETB)
                </label>
                <input
                  id="listing-price"
                  type="text"
                  className="mot-input"
                  placeholder="e.g., 4,500 ETB"
                  value={priceEtb}
                  onChange={(e) => setPriceEtb(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="listing-summary" className="mot-label">
              Short Description
            </label>
            <input
              id="listing-summary"
              type="text"
              className="mot-input"
              placeholder="What travelers receive with this service..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>

          {formError && <div className="mot-error">{formError}</div>}

          <button type="submit" className="mot-btn-primary text-sm">
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Save Service Listing</span>
          </button>
        </form>

        {/* Saved Listings List */}
        <div className="mt-4 space-y-2.5">
          {listings.length === 0 ? (
            <p className="text-xs text-slate-500 py-3 text-center border border-dashed border-slate-300 rounded-lg">
              No saved listings yet. Add your first service above to see it persisted locally.
            </p>
          ) : (
            listings.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 p-3.5 rounded-xl border border-slate-200 bg-white"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-900">
                    <span>{item.title}</span>
                    <span className="text-xs font-medium text-[#00897b] tabular-nums">
                      · {item.priceEtb}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {item.destination} · {item.category}
                  </p>
                  {item.summary && (
                    <p className="text-xs text-slate-700 mt-1">{item.summary}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label={`Remove ${item.title}`}
                  className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50 shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="text-sm font-semibold text-[#00897b] hover:underline cursor-pointer"
        >
          Return to Homepage
        </button>
      </div>
    </div>
  );
}
