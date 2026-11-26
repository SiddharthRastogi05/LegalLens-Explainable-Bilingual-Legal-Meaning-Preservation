/**
 * LegalLens — Security & Privacy Safeguards
 * Enterprise-grade client-side sanitization, CSV formula injection defense,
 * payload bounds verification, and researcher session management.
 */

// Maximum permissible characters per single legal clause to prevent DOM/memory exhaustion
export const MAX_CLAUSE_LENGTH = 5000;
export const MAX_BATCH_ROWS = 500;

/**
 * Defends against CSV / DDE Formula Injection Attacks.
 * Spreadsheets (Excel, Google Sheets, LibreOffice) interpret cells starting with
 * '=', '+', '-', '@', '\t', '\r' as executable command formulas.
 */
export function sanitizeCsvField(val: string | number | undefined | null): string {
  if (val === null || val === undefined) return '';
  const str = String(val).trim();
  if (str.length > 0 && /^[=+\-@\t\r]/.test(str)) {
    return `'${str}`;
  }
  return str;
}

/**
 * Sanitizes plain text inputs by stripping malicious script injections,
 * collapsing abnormal Unicode directional control characters, and trimming.
 */
export function sanitizeLegalTextInput(input: string): string {
  if (!input) return '';
  // Truncate to maximum permissible boundary
  let sanitized = input.slice(0, MAX_CLAUSE_LENGTH);
  // Strip control and bidirectional override characters that can obfuscate legal text
  sanitized = sanitized.replace(/[\u202A-\u202E\u2066-\u2069]/g, '');
  // Escape HTML tag angle brackets to ensure pure plain-text safety
  sanitized = sanitized.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return sanitized;
}

export interface ResearcherSession {
  researcherId: string;
  name: string;
  institution: string;
  role: 'Principal Researcher' | 'Legal Reviewer' | 'Academic Evaluator' | 'Guest Reviewer';
  apiKey: string;
  sessionStartedAt: string;
  airgapMode: boolean; // Zero data egress guarantee
}

const SESSION_STORAGE_KEY = 'legallens_researcher_session_v1';

export function getStoredSession(): ResearcherSession {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // Fall back to default academic session
  }

  const defaultSession: ResearcherSession = {
    researcherId: 'BEN-NLP-346',
    name: 'CSET 346 Research Scholar',
    institution: 'Bennett University',
    role: 'Academic Evaluator',
    apiKey: 'll_live_' + Math.random().toString(36).substring(2, 12),
    sessionStartedAt: new Date().toISOString(),
    airgapMode: true,
  };

  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(defaultSession));
  } catch {
    // Ignore
  }

  return defaultSession;
}

export function saveStoredSession(session: ResearcherSession): void {
  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Storage quota or restriction
  }
}

export function generateNewApiKey(): string {
  return 'll_key_' + Array.from(crypto.getRandomValues(new Uint8Array(16)))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
