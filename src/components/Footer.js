import React from "react";
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <footer
      style={{
        background: "var(--green)",
        color: "var(--offwhite)",
        padding: "3rem 0",
      }}
    >
      <div
        className="wrap"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "2rem",
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "var(--yellow)",
              marginBottom: "0.5rem",
            }}
          >
            Little Lemon
          </p>
          <p
            style={{
              fontSize: "0.9rem",
              color: "var(--offwhite)",
              opacity: 0.85,
            }}
          >
            Family-owned Mediterranean cooking in the heart of London.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <p style={{ fontWeight: 700, marginBottom: "0.75rem" }}>Site</p>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "grid",
              gap: "0.5rem",
              fontSize: "0.9rem",
            }}
          >
            <li>
              <NavLink
                to="/"
                style={{ textDecoration: "none", color: "var(--offwhite)" }}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/menu"
                style={{ textDecoration: "none", color: "var(--offwhite)" }}
              >
                Menu
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/booking"
                style={{ textDecoration: "none", color: "var(--offwhite)" }}
              >
                Reserve a table
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                style={{ textDecoration: "none", color: "var(--offwhite)" }}
              >
                About &amp; contact
              </NavLink>
            </li>
          </ul>
        </nav>

        <div>
          <p style={{ fontWeight: 700, marginBottom: "0.75rem" }}>Visit</p>
          <address
            style={{ fontStyle: "normal", fontSize: "0.9rem", lineHeight: 1.8 }}
          >
            123 Lemon Street
            <br />
            London C67 LR9
            <br />
            (020) 555-0148
          </address>
        </div>

        <div>
          <p style={{ fontWeight: 700, marginBottom: "0.75rem" }}>Hours</p>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.8 }}>
            Tue&ndash;Sun: 11am&ndash;10pm
            <br />
            Mon: Closed
          </p>
        </div>
      </div>

      <div
        className="wrap"
        style={{
          marginTop: "2rem",
          paddingTop: "1.5rem",
          borderTop: "1px solid rgba(255,255,255,0.15)",
          fontSize: "0.8rem",
          opacity: 0.75,
        }}
      >
        &copy; {new Date().getFullYear()} Little Lemon. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
