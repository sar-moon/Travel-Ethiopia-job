/**
 * Frontend Authentication & Provider Persistence Service.
 * Uses localStorage so all portal UI flows (Sign Up, Login, Google preview,
 * Provider Listings, and Destination selection) work and persist locally,
 * while remaining compatible with a separate backend via VITE_API_BASE_URL.
 */

const STORAGE_KEYS = {
  USERS: 'mot_et_users_v1',
  SESSION: 'mot_et_session_v1',
  LISTINGS: 'mot_et_listings_v1',
  DESTINATION: 'mot_et_destination_v1',
};

const API_BASE_URL = (
  import.meta.env?.VITE_API_BASE_URL || '/api'
).replace(/\/+$/, '');

export function getAuthApiUrl(endpoint) {
  const normalized = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${API_BASE_URL}${normalized}`;
}

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

function sanitizeUser(userRecord) {
  if (!userRecord) return null;
  const { password: _removed, ...safeUser } = userRecord;
  return safeUser;
}

export function getSavedDestinationId() {
  try {
    return window.localStorage.getItem(STORAGE_KEYS.DESTINATION) || undefined;
  } catch {
    return undefined;
  }
}

export function saveDestinationId(destinationId) {
  try {
    if (destinationId) {
      window.localStorage.setItem(STORAGE_KEYS.DESTINATION, destinationId);
    }
  } catch {
    // Ignore storage errors
  }
}

export function getCurrentUserSession() {
  return readStorage(STORAGE_KEYS.SESSION, null);
}

export function logoutUserSession() {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.SESSION);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Register a tourism provider account (tries backend if available, persists in localStorage).
 * @param {Object} registrationPayload
 */
export async function registerUserAccount(registrationPayload) {
  const url = getAuthApiUrl('/auth/register');

  // Optional remote backend call if a separate API server is running
  try {
    const response = await fetch(url, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registrationPayload),
    });
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await response.json();
      if (!response.ok) {
        return {
          ok: false,
          backendConnected: true,
          message: data?.message || `Registration failed (${response.status})`,
        };
      }
      const sessionUser = sanitizeUser(data?.user || registrationPayload);
      writeStorage(STORAGE_KEYS.SESSION, sessionUser);
      return {
        ok: true,
        backendConnected: true,
        user: sessionUser,
        message: data?.message || 'Account registered successfully.',
      };
    }
  } catch {
    // Fall back to localStorage persistence when backend is not mounted
  }

  const users = readStorage(STORAGE_KEYS.USERS, []);
  const normalizedEmail = registrationPayload.email.trim().toLowerCase();
  const existing = users.find(
    (u) => (u.email || '').toLowerCase() === normalizedEmail
  );

  if (existing) {
    return {
      ok: false,
      backendConnected: false,
      message:
        'An account with this email is already saved. Please log in instead.',
    };
  }

  const newUser = {
    id: `provider_${Date.now()}`,
    authProvider: 'email',
    createdAt: new Date().toISOString(),
    ...registrationPayload,
    email: normalizedEmail,
  };

  users.push(newUser);
  writeStorage(STORAGE_KEYS.USERS, users);

  const safeSession = sanitizeUser(newUser);
  writeStorage(STORAGE_KEYS.SESSION, safeSession);

  return {
    ok: true,
    backendConnected: false,
    user: safeSession,
    message: 'Account registered and saved locally in browser storage.',
  };
}

/**
 * Log in using email and password stored in localStorage (or remote backend).
 */
export async function loginUserAccount({ email, password }) {
  const normalizedEmail = (email || '').trim().toLowerCase();
  const url = getAuthApiUrl('/auth/login');

  try {
    const response = await fetch(url, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: normalizedEmail, password }),
    });
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await response.json();
      if (!response.ok) {
        return {
          ok: false,
          message: data?.message || 'Invalid email or password.',
        };
      }
      const sessionUser = sanitizeUser(data?.user || { email: normalizedEmail });
      writeStorage(STORAGE_KEYS.SESSION, sessionUser);
      return {
        ok: true,
        user: sessionUser,
        message: 'Logged in successfully.',
      };
    }
  } catch {
    // Fall back to localStorage login
  }

  const users = readStorage(STORAGE_KEYS.USERS, []);
  const matched = users.find(
    (u) => (u.email || '').toLowerCase() === normalizedEmail
  );

  if (!matched || matched.password !== password) {
    return {
      ok: false,
      message:
        users.length === 0
          ? 'No account found in local storage yet. Please Sign Up with Email first.'
          : 'Invalid email or password.',
    };
  }

  const safeSession = sanitizeUser(matched);
  writeStorage(STORAGE_KEYS.SESSION, safeSession);

  return {
    ok: true,
    user: safeSession,
    message: 'Logged in from local storage.',
  };
}

/**
 * Continue with Google: uses backend OAuth if present, otherwise creates/restores
 * a local preview Google provider session in localStorage so all UI states are viewable.
 */
export async function initiateGoogleAuth(selectedCategory = undefined) {
  const url = getAuthApiUrl('/auth/google');

  try {
    const response = await fetch(url, {
      method: 'GET',
      credentials: 'include',
      headers: { Accept: 'application/json' },
    });
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await response.json();
      if (response.ok && data?.authUrl) {
        window.location.assign(data.authUrl);
        return {
          ok: true,
          backendConnected: true,
          message: 'Redirecting to Google authentication...',
        };
      }
    }
  } catch {
    // Continue with localStorage preview session when backend is absent
  }

  const users = readStorage(STORAGE_KEYS.USERS, []);
  let googleUser = users.find((u) => u.authProvider === 'google');

  if (!googleUser) {
    googleUser = {
      id: 'provider_google_local',
      role: 'employer',
      authProvider: 'google',
      organizationName: 'Ethiopian Heritage Explorer',
      fullName: 'Abebe Tadesse',
      email: 'ethiopia.provider@gmail.com',
      phone: '+251 91 100 2030',
      region: 'Addis Ababa',
      businessCategory: selectedCategory || 'Tour Guides',
      tourismLicenseNo: 'MOT-ET-LOCAL-01',
      createdAt: new Date().toISOString(),
    };
    users.push(googleUser);
    writeStorage(STORAGE_KEYS.USERS, users);
  } else if (selectedCategory) {
    googleUser = { ...googleUser, businessCategory: selectedCategory };
    const updated = users.map((u) =>
      u.id === googleUser.id ? googleUser : u
    );
    writeStorage(STORAGE_KEYS.USERS, updated);
  }

  const safeSession = sanitizeUser(googleUser);
  writeStorage(STORAGE_KEYS.SESSION, safeSession);

  return {
    ok: true,
    backendConnected: false,
    user: safeSession,
    message: 'Signed in locally with Google preview profile.',
  };
}

/**
 * LocalStorage helpers for Provider Listings so the signed-in UI can add & view services.
 */
export function getProviderListings(userId) {
  const all = readStorage(STORAGE_KEYS.LISTINGS, []);
  if (!userId) return all;
  return all.filter((item) => item.ownerId === userId);
}

export function addProviderListing(userId, listing) {
  const all = readStorage(STORAGE_KEYS.LISTINGS, []);
  const newItem = {
    id: `listing_${Date.now()}`,
    ownerId: userId,
    createdAt: new Date().toISOString(),
    ...listing,
  };
  const next = [newItem, ...all];
  writeStorage(STORAGE_KEYS.LISTINGS, next);
  return next.filter((item) => item.ownerId === userId);
}

export function deleteProviderListing(userId, listingId) {
  const all = readStorage(STORAGE_KEYS.LISTINGS, []);
  const next = all.filter((item) => item.id !== listingId);
  writeStorage(STORAGE_KEYS.LISTINGS, next);
  return next.filter((item) => item.ownerId === userId);
}
