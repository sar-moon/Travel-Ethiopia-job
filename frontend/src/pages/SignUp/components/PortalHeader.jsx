import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
];

export default function PortalHeader({
  onNavigate = undefined,
  onLoginClick = undefined,
  onSignUpClick = undefined,
  currentUser = null,
  onAccountClick = undefined,
  onLogoutClick = undefined,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    if (onNavigate) onNavigate(link.id);
    setMobileOpen(false);
  };

  return (
    <header className="mot-header">
      <div className="mot-header-inner">
        {/* Zone 1: Clean single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, { id: 'home' })}
          className="mot-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          EthioTourism<span className="text-[#00897b]">Jobs</span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary portal navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link)}
              className="mot-nav-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center gap-4 shrink-0">
          {currentUser ? (
            <>
              <button
                type="button"
                onClick={onAccountClick}
                className="text-sm font-semibold text-slate-800 hover:text-[#00897b] whitespace-nowrap max-w-[180px] truncate cursor-pointer"
              >
                {currentUser.organizationName || currentUser.fullName}
              </button>

              <button
                type="button"
                onClick={onLogoutClick}
                className="mot-btn-header"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={onLoginClick}
                className="text-sm font-semibold text-slate-700 hover:text-[#00897b] whitespace-nowrap cursor-pointer"
              >
                Login
              </button>

              <button
                type="button"
                onClick={onSignUpClick}
                className="mot-btn-header"
              >
                Sign up
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link)}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-[#00897b]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
