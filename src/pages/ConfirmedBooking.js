import React from "react";
import { Link, useLocation, Navigate } from "react-router-dom";

function ConfirmedBooking() {
  const { state } = useLocation();

  if (!state) {
    return <Navigate to="/booking" replace />;
  }

  return (
    <main>
      <section className="wrap" style={{ padding: "4rem 0", maxWidth: "600px", textAlign: "center" }}>
        <div
          aria-hidden="true"
          style={{
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            border: "3px solid var(--green)",
            margin: "0 auto 1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24">
            <path d="M4 12 L10 18 L20 6" stroke="var(--green)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <h1 style={{ fontSize: "2.25rem", marginBottom: "0.75rem" }}>Booking confirmed, {state.firstName}!</h1>
        <p style={{ marginBottom: "2rem", color: "#555" }}>
          A confirmation has been sent to {state.email}.
        </p>

        <dl style={{ textAlign: "left", background: "var(--offwhite)", borderRadius: "12px", padding: "1.5rem", marginBottom: "2rem" }}>
          <Row label="Date" value={state.date} />
          <Row label="Time" value={state.time} />
          <Row label="Guests" value={state.guests} />
          <Row label="Occasion" value={state.occasion} />
        </dl>

        <Link to="/" className="btn">Back to home</Link>
      </section>
    </main>
  );
}

function Row({ label, value }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid #ddd" }}>
      <dt style={{ fontWeight: 700 }}>{label}</dt>
      <dd style={{ margin: 0 }}>{value}</dd>
    </div>
  );
}

export default ConfirmedBooking;
