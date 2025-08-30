/**
 * Centralized moderation helpers.
 * For now, moderation endpoints operate directly in routes.
 * This file is reserved for future rule engines (toxicity checks, heuristics).
 */

export function sanitizeText(input: string) {
  // minimal sanitizer – expand later if needed
  return input.trim();
}

export function isSuspicious(_text: string): boolean {
  // placeholder for future ML/heuristics
  return false;
}
