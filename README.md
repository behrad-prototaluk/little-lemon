# Little Lemon

A React app for the Little Lemon restaurant capstone: home page, menu, table
reservation connected to the booking API, and an about/contact page.

## Setup

```bash
npm install
npm start
```

## Connecting the real booking API

`src/api/bookingApi.js` prefers `window.fetchAPI` / `window.submitAPI` (the
globals defined by Coursera's provided API script) and automatically falls
back to a local mock if that script isn't present yet.

To wire in the real API:
1. Add the `<script>` tag Coursera provides for the exercise to
   `public/index.html`, before the closing `</body>` tag (or anywhere it
   loads before the React bundle runs).
2. That's it — `bookingApi.js` detects `window.fetchAPI`/`window.submitAPI`
   automatically and stops using the mock. No other code changes needed.

## Tests

```bash
npm test
```

Covers BookingForm rendering, the date-change dispatch, empty-submit
validation, successful submission calling `submitForm`, and the
`updateTimes` reducer.

## Architecture (matches the Advanced React exercise spec)

- `src/Main.js` — top-level component. Holds `availableTimes`/`dispatch` via
  `useReducer(updateTimes, undefined, initializeTimes)`, and defines
  `submitForm(formData)`, which calls `submitAPI` and navigates to
  `/booking-confirmed` on success.
- `src/pages/Booking.js` — thin wrapper, passes `availableTimes`, `dispatch`,
  and `submitForm` down to `BookingForm` as props.
- `src/components/BookingForm.js` — pure, prop-driven form. Owns only its
  own field values and validation state; calls `dispatch` on date change and
  `submitForm` on valid submit. No internal API calls.
- `src/pages/ConfirmedBooking.js` — booking confirmation page, reads the
  submitted form data from router state.
- `src/api/timesReducer.js` — `initializeTimes` / `updateTimes`, both backed
  by `fetchAPI`.
- `src/api/bookingApi.js` — the `window.fetchAPI`/`window.submitAPI` bridge
  described above.
