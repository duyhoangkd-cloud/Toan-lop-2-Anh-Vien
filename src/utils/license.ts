/**
 * Device-Bound 5-Day Trial & Permanent License Engine
 * - Persists a fixed random Device ID (HD-XXXXX) in localStorage on first run.
 * - Tracks 5-day (120 hours) trial window from first open.
 * - Derives permanent unlock keys strictly bound to the Device ID via a
 *   multi-round salted cryptographic hash/checksum: HDE-[DeviceID]-[Checksum].
 * - Zero shared/universal unlock keys exist: a key for one device will NEVER
 *   unlock another device.
 */

export const LICENSE_STORAGE_KEY = 'hde_device_license_v1';
export const TRIAL_DURATION_MS = 5 * 24 * 60 * 60 * 1000; // 5 days = 120 hours
export const ADMIN_PASSCODE = 'ADMIN0346';
export const ZALO_QR_IMAGE = '/assets/aistudio/image_cc32fb2c.png';

// Unambiguous alphabet (excludes 0/O/1/I to avoid parent typos over Zalo)
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// Private deterministic mixing salt (never displayed in UI)
const LICENSE_PEPPER = 'HD-EDU#L2!V2026$K9M4@P7Q2#LOCK';

export interface DeviceLicenseState {
  deviceId: string;
  trialStartedAt: number;
  trialExpiresAt: number;
  isUnlocked: boolean;
  unlockedKey?: string;
  unlockedAt?: number;
}

function generateRandomDeviceId(): string {
  const chars: string[] = [];
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(5);
    crypto.getRandomValues(buf);
    for (let i = 0; i < 5; i++) {
      chars.push(CODE_ALPHABET[buf[i] % CODE_ALPHABET.length]);
    }
  } else {
    for (let i = 0; i < 5; i++) {
      chars.push(CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)]);
    }
  }
  return `HD-${chars.join('')}`;
}

/** Normalize user-entered Device ID (accepts "HD-XXXXX" or raw "XXXXX") */
export function normalizeDeviceId(raw: string): string {
  const cleaned = raw.trim().toUpperCase().replace(/\s+/g, '');
  if (!cleaned) return '';
  if (cleaned.startsWith('HD-')) {
    return cleaned;
  }
  if (/^[A-Z0-9]{5}$/.test(cleaned)) {
    return `HD-${cleaned}`;
  }
  return cleaned;
}

export function isValidDeviceIdFormat(deviceId: string): boolean {
  return /^HD-[A-Z0-9]{5}$/.test(normalizeDeviceId(deviceId));
}

/**
 * Multi-round deterministic 64-bit-equivalent mixing hash producing a 6-char
 * verification signature bound strictly to `deviceId`.
 */
function computeDeviceSignature(normalizedDeviceId: string): string {
  const payload = `${LICENSE_PEPPER}::${normalizedDeviceId}::HDE_PERMANENT_V1`;

  let h1 = 0x811c9dc5; // FNV-1a offset basis
  let h2 = 0x9e3779b9; // Golden ratio prime
  let h3 = 0x243f6a88; // Pi hex constant

  for (let round = 0; round < 5; round++) {
    for (let i = 0; i < payload.length; i++) {
      const ch = payload.charCodeAt(i) + round * 31 + i * 17;
      h1 ^= ch;
      h1 = Math.imul(h1, 0x01000193) >>> 0;
      h2 = (Math.imul(h2 ^ ((h1 >>> 13) | (h1 << 19)), 0x85ebca6b) + ch) >>> 0;
      h3 = (Math.imul(h3 ^ ((h2 >>> 11) | (h2 << 21)), 0xc2b2ae35) ^ (h1 >>> 7)) >>> 0;
    }
    // Avalanche mixing between rounds
    h1 = (h1 ^ (h2 >>> 16) ^ (h3 << 5)) >>> 0;
    h2 = (h2 ^ (h3 >>> 13) ^ (h1 << 7)) >>> 0;
    h3 = (h3 ^ (h1 >>> 15) ^ (h2 << 3)) >>> 0;
  }

  const mix = [
    h1 & 0xff,
    (h1 >>> 8) & 0xff,
    (h1 >>> 16) & 0xff,
    h2 & 0xff,
    (h2 >>> 11) & 0xff,
    (h3 ^ (h2 >>> 21)) & 0xff,
  ];

  return mix
    .map((val, idx) => CODE_ALPHABET[(val + idx * 13 + ((h3 >>> (idx * 4)) & 0x1f)) % CODE_ALPHABET.length])
    .join('');
}

/**
 * Generates the permanent activation key strictly bound to `deviceId`.
 * Format: HDE-[DeviceID]-[6-char Checksum]  e.g. HDE-HD-7K9M4-9A3F2K
 */
export function generatePermanentKeyForDevice(rawDeviceId: string): string {
  const normalized = normalizeDeviceId(rawDeviceId);
  if (!isValidDeviceIdFormat(normalized)) {
    return '';
  }
  const checksum = computeDeviceSignature(normalized);
  return `HDE-${normalized}-${checksum}`;
}

/**
 * Strict verification: returns true ONLY if `rawKey` matches the exact
 * cryptographic key computed for `currentDeviceId`.
 */
export function verifyKeyForDevice(rawKey: string, currentDeviceId: string): boolean {
  const normalizedInput = rawKey.trim().toUpperCase().replace(/\s+/g, '');
  const expected = generatePermanentKeyForDevice(currentDeviceId);
  if (!expected || normalizedInput.length !== expected.length) {
    return false;
  }
  // Constant-time-style comparison
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= normalizedInput.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}

export function isAdminPasscode(rawInput: string): boolean {
  return rawInput.trim().toUpperCase() === ADMIN_PASSCODE;
}

export function loadLicenseState(): DeviceLicenseState {
  const now = Date.now();
  try {
    const raw = window.localStorage.getItem(LICENSE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DeviceLicenseState>;
      const deviceId =
        parsed.deviceId && isValidDeviceIdFormat(parsed.deviceId)
          ? normalizeDeviceId(parsed.deviceId)
          : generateRandomDeviceId();

      const trialStartedAt =
        typeof parsed.trialStartedAt === 'number' && Number.isFinite(parsed.trialStartedAt)
          ? parsed.trialStartedAt
          : now;

      const trialExpiresAt =
        typeof parsed.trialExpiresAt === 'number' && Number.isFinite(parsed.trialExpiresAt)
          ? parsed.trialExpiresAt
          : trialStartedAt + TRIAL_DURATION_MS;

      // Re-verify stored permanent key against this exact deviceId on every boot
      const validStoredKey =
        Boolean(parsed.isUnlocked) &&
        typeof parsed.unlockedKey === 'string' &&
        verifyKeyForDevice(parsed.unlockedKey, deviceId);

      const state: DeviceLicenseState = {
        deviceId,
        trialStartedAt,
        trialExpiresAt,
        isUnlocked: validStoredKey,
        unlockedKey: validStoredKey ? parsed.unlockedKey : undefined,
        unlockedAt: validStoredKey ? parsed.unlockedAt : undefined,
      };
      saveLicenseState(state);
      return state;
    }
  } catch {
    // Ignore storage read errors
  }

  const fresh: DeviceLicenseState = {
    deviceId: generateRandomDeviceId(),
    trialStartedAt: now,
    trialExpiresAt: now + TRIAL_DURATION_MS,
    isUnlocked: false,
  };
  saveLicenseState(fresh);
  return fresh;
}

export function saveLicenseState(state: DeviceLicenseState): void {
  try {
    window.localStorage.setItem(LICENSE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function getRemainingTrialMs(state: DeviceLicenseState, now = Date.now()): number {
  if (state.isUnlocked) return Infinity;
  return Math.max(0, state.trialExpiresAt - now);
}

/** Formats remaining ms as DD:HH:MM (e.g. 04:23:59) */
export function formatTrialCountdown(remainingMs: number): string {
  if (!Number.isFinite(remainingMs) || remainingMs <= 0) {
    return '00:00:00';
  }
  const totalMinutes = Math.floor(remainingMs / 60000);
  const days = Math.floor(totalMinutes / (24 * 60));
  const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
  const minutes = totalMinutes % 60;
  return `${String(days).padStart(2, '0')}:${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function unlockCurrentDevice(
  state: DeviceLicenseState,
  rawKey: string
): { success: boolean; next: DeviceLicenseState; error?: string } {
  const normalized = rawKey.trim().toUpperCase().replace(/\s+/g, '');
  if (!normalized) {
    return {
      success: false,
      next: state,
      error: 'Ba mẹ hãy nhập mã kích hoạt vào ô bên trên nhé!',
    };
  }
  if (!verifyKeyForDevice(normalized, state.deviceId)) {
    return {
      success: false,
      next: state,
      error: 'Mã kích hoạt không khớp với thiết bị này',
    };
  }
  const next: DeviceLicenseState = {
    ...state,
    isUnlocked: true,
    unlockedKey: normalized,
    unlockedAt: Date.now(),
  };
  saveLicenseState(next);
  return { success: true, next };
}

/* Admin quick-test state mutations */
export function adminSetRemainingMinutes(
  state: DeviceLicenseState,
  minutes: number
): DeviceLicenseState {
  const now = Date.now();
  const next: DeviceLicenseState = {
    ...state,
    isUnlocked: false,
    unlockedKey: undefined,
    unlockedAt: undefined,
    trialStartedAt: now - (TRIAL_DURATION_MS - minutes * 60 * 1000),
    trialExpiresAt: now + minutes * 60 * 1000,
  };
  saveLicenseState(next);
  return next;
}

export function adminResetFullTrial(state: DeviceLicenseState): DeviceLicenseState {
  const now = Date.now();
  const next: DeviceLicenseState = {
    ...state,
    isUnlocked: false,
    unlockedKey: undefined,
    unlockedAt: undefined,
    trialStartedAt: now,
    trialExpiresAt: now + TRIAL_DURATION_MS,
  };
  saveLicenseState(next);
  return next;
}

export function adminExpireTrialNow(state: DeviceLicenseState): DeviceLicenseState {
  const now = Date.now();
  const next: DeviceLicenseState = {
    ...state,
    isUnlocked: false,
    unlockedKey: undefined,
    unlockedAt: undefined,
    trialStartedAt: now - TRIAL_DURATION_MS - 60000,
    trialExpiresAt: now - 1000,
  };
  saveLicenseState(next);
  return next;
}

export function adminUnlockCurrentDevice(state: DeviceLicenseState): DeviceLicenseState {
  const key = generatePermanentKeyForDevice(state.deviceId);
  const next: DeviceLicenseState = {
    ...state,
    isUnlocked: true,
    unlockedKey: key,
    unlockedAt: Date.now(),
  };
  saveLicenseState(next);
  return next;
}
