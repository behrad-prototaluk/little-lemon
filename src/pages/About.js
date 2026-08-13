import React from "react";
import brosCooking from "../assets/adrianymarco.jpg";

function About() {
  return (
    <main>
      <section
        style={{
          background: "var(--green)",
          color: "var(--offwhite)",
          padding: "2.5rem 0",
        }}
      >
        <div className="wrap">
          <h1 style={{ color: "var(--yellow)", fontSize: "2.75rem" }}>
            About &amp; contact
          </h1>
        </div>
      </section>

      <section
        className="wrap"
        style={{
          padding: "3rem 0",
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gap: "2.5rem",
        }}
      >
        <div>
          <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Our story</h2>
          <p style={{ marginBottom: "1rem" }}>
            Little Lemon was founded by brothers Mario and Adrian, two cousins
            who grew up cooking in their grandmother's kitchen in Rickmansworth.
            What started as a weekend pop-up for friends and neighbors slowly
            grew into a full restaurant, built one recipe at a time.
          </p>
          <p style={{ marginBottom: "1rem" }}>
            The menu still leans on the same ideas that kitchen was built on:
            simple ingredients, treated with care, served without pretense.
            Mario runs the kitchen; Adrian runs the front of house — and most
            nights, you'll find them both on the floor, checking in on tables.
          </p>
          <p>
            Today, Little Lemon seats around sixty guests across the main dining
            room and a small covered patio, and remains family-owned and
            independently run.
          </p>
        </div>

        <div>
          <img
            src={brosCooking}
            style={{
              height: "220px",
              borderRadius: "16px",
              background: "var(--lightgray)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--white)",
              fontSize: "0.85rem",
            }}
          />

          <h2 style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>
            Visit us
          </h2>
          <address
            style={{
              fontStyle: "normal",
              marginBottom: "1rem",
              lineHeight: 1.8,
            }}
          >
            123 Lemon Street
            <br />
            London C67 LR9
            <br />
            <a
              href="tel:+13125550148"
              style={{ color: "var(--green)", fontWeight: 700 }}
            >
              (020) 555-0148
            </a>
          </address>

          <h2 style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>
            Hours
          </h2>
          <dl style={{ margin: 0, fontSize: "0.95rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "0.35rem 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <dt>Tuesday&ndash;Sunday</dt>
              <dd style={{ margin: 0 }}>11am&ndash;10pm</dd>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "0.35rem 0",
              }}
            >
              <dt>Monday</dt>
              <dd style={{ margin: 0 }}>Closed</dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}

export default About;
