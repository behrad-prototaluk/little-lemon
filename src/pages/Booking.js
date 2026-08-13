import React from "react";
import BookingForm from "../components/BookingForm";

function Booking({ availableTimes, dispatch, submitForm }) {
  return (
    <main>
      <section style={{ background: "var(--green)", color: "var(--offwhite)", padding: "2.5rem 0" }}>
        <div className="wrap">
          <h1 style={{ color: "var(--yellow)", fontSize: "2.75rem" }}>Reserve a table</h1>
          <p style={{ maxWidth: "48ch" }}>
            Pick a date and time, tell us how many are joining you, and we'll
            hold your table.
          </p>
        </div>
      </section>

      <section className="wrap" style={{ padding: "2.5rem 0", maxWidth: "760px" }}>
        <BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />
      </section>
    </main>
  );
}

export default Booking;
