/**
 * Safe Meta Pixel (fbq) event helpers.
 * Never pass raw PII (names, emails, phones, handles, or free-text briefs) in parameters.
 */

export function trackPixelStandard(eventName, params) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  if (params && Object.keys(params).length > 0) {
    window.fbq('track', eventName, params);
  } else {
    window.fbq('track', eventName);
  }
}

export function trackPixelCustom(eventName, params) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  if (params && Object.keys(params).length > 0) {
    window.fbq('trackCustom', eventName, params);
  } else {
    window.fbq('trackCustom', eventName);
  }
}
