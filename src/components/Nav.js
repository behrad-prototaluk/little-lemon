import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import littleLemonLogo from "../assets/LittleLemonLogo.jpg";

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/menu", label: "Menu" },
  { to: "/booking", label: "Reserve a table" },
  { to: "/about", label: "About & contact" },
];

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        background: "var(--white)",
        borderBottom: "1px solid #e5e5e5",
        position: "sticky",
        top: 0,
        zIndex: 20,
      }}
    >
      <div
        className="wrap"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "72px",
        }}
      >
        <NavLink
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none",
          }}
          aria-label="Little Lemon home"
        >
          <img
            src={littleLemonLogo}
            style={{
              height: "50px",
            }}
          />
        </NavLink>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          style={{
            display: "none",
            background: "none",
            border: "none",
            padding: "8px",
          }}
          className="nav-toggle"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
            {open ? (
              <path
                d="M6 6 L18 18 M18 6 L6 18"
                stroke="var(--darkgray)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M3 6h18 M3 12h18 M3 18h18"
                stroke="var(--darkgray)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>

        <nav
          aria-label="Primary"
          id="primary-navigation"
          className={`primary-nav ${open ? "primary-nav--open" : ""}`}
        >
          <ul
            style={{
              display: "flex",
              gap: "1.75rem",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  onClick={() => setOpen(false)}
                  style={({ isActive }) => ({
                    textDecoration: "none",
                    fontWeight: 700,
                    color: isActive ? "var(--green)" : "var(--darkgray)",
                    borderBottom: isActive
                      ? "2px solid var(--yellow)"
                      : "2px solid transparent",
                    paddingBottom: "4px",
                  })}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <style>{`
        @media (max-width: 760px) {
          .nav-toggle { display: block !important; }
          .primary-nav {
            display: none;
            position: absolute;
            top: 72px;
            left: 0;
            right: 0;
            background: var(--white);
            border-bottom: 1px solid #e5e5e5;
            padding: 1rem 1.5rem 1.5rem;
          }
          .primary-nav--open { display: block; }
          .primary-nav ul { flex-direction: column; gap: 1rem !important; }
        }
      `}</style>
    </header>
  );
}

export default Nav;
