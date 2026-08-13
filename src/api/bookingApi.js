/**
 * Bridges to the API JavaScript file loaded via a <script> tag in index.html
 * (per the exercise's Step 1: Set up the API library).
 *
 * Once that script is added, it defines window.fetchAPI and window.submitAPI
 * globally, and these wrappers use them automatically. Until then, a local
 * mock with the same signatures is used, so the app keeps working.
 */

const ALL_TIMES = ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];

function mockFetch(date) {
  const day = new Date(date).getDay();
  if (Number.isNaN(day)) return [...ALL_TIMES];
  if (day === 1) return [];
  if (day === 5 || day === 6) return ALL_TIMES.filter((_, i) => i % 2 === 0);
  return [...ALL_TIMES];
}

function mockSubmit() {
  return true;
}

export function fetchAPI(date) {
  if (typeof window !== "undefined" && typeof window.fetchAPI === "function") {
    return window.fetchAPI(date);
  }
  return mockFetch(date);
}

export function submitAPI(formData) {
  if (typeof window !== "undefined" && typeof window.submitAPI === "function") {
    return window.submitAPI(formData);
  }
  return mockSubmit(formData);
}
