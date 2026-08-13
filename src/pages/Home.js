import React from "react";
import { Link } from "react-router-dom";
import CitrusDivider from "../components/CitrusDivider";
import menuData from "../data/menuData";
import testimonials from "../data/testimonialsData";
import itsumi from "../assets/Bruschetta.jpg";
import brosCooking from "../assets/adrianymarco.jpg";

function Home() {
  return (
    <main>
      <section
        aria-label="Introduction"
        style={{
          background: "var(--green)",
          color: "var(--offwhite)",
          padding: "4rem 0",
        }}
      >
        <div
          className="wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: "2rem",
            alignItems: "center",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4rem)",
                color: "var(--yellow)",
              }}
            >
              Little Lemon
            </h1>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.5rem",
                margin: "0.5rem 0 1.5rem",
              }}
            >
              London
            </p>
            <p style={{ maxWidth: "42ch", marginBottom: "2rem" }}>
              A family-owned Mediterranean kitchen serving traditional recipes
              with a modern twist, in a room built for long, unhurried dinners.
            </p>
            <Link to="/booking" className="btn">
              Reserve a table
            </Link>
          </div>
          <div>
            <img
              src={itsumi}
              style={{
                height: "300px",
                borderRadius: "16px",
                background: "var(--darkgray)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--offwhite)",
                fontSize: "0.85rem",
              }}
            />
          </div>
        </div>
      </section>

      <CitrusDivider />

      <section
        aria-labelledby="highlights-heading"
        style={{ padding: "1rem 0 3rem" }}
      >
        <div className="wrap">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: "1.5rem",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <h2 id="highlights-heading" style={{ fontSize: "2.25rem" }}>
              This week's specials
            </h2>
            <Link
              to="/menu"
              className="btn"
              style={{
                background: "transparent",
                border: "2px solid var(--darkgray)",
              }}
            >
              View full menu
            </Link>
          </div>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {menuData.Specials.map((item) => (
              <li
                key={item.id}
                style={{
                  background: "var(--offwhite)",
                  borderRadius: "12px",
                  padding: "1.25rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "0.5rem",
                  }}
                >
                  <h3 style={{ fontSize: "1.4rem" }}>{item.name}</h3>
                  <span style={{ color: "var(--green)", fontWeight: 700 }}>
                    {item.price}
                  </span>
                </div>
                <p style={{ fontSize: "0.9rem", color: "#555" }}>
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="about-heading"
        style={{ background: "var(--offwhite)", padding: "3rem 0" }}
      >
        <div
          className="wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
            alignItems: "center",
          }}
        >
          <div>
            <h2
              id="about-heading"
              style={{ fontSize: "2.25rem", marginBottom: "1rem" }}
            >
              Our story
            </h2>
            <p style={{ maxWidth: "48ch" }}>
              Founded by Mario and Adrian, Little Lemon began as a small family
              table before growing into the neighborhood spot it is today —
              still built around the same recipes, just with more chairs.
            </p>
            <Link
              to="/about"
              style={{
                display: "inline-block",
                marginTop: "1rem",
                fontWeight: 700,
                color: "var(--green)",
              }}
            >
              Read more about us &rarr;
            </Link>
          </div>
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
        </div>
      </section>

      <section
        aria-labelledby="testimonials-heading"
        style={{ padding: "3rem 0" }}
      >
        <div className="wrap">
          <h2
            id="testimonials-heading"
            style={{ fontSize: "2.25rem", marginBottom: "1.5rem" }}
          >
            What guests are saying
          </h2>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {testimonials.map((t) => (
              <li
                key={t.id}
                style={{
                  border: "1px solid #e5e5e5",
                  borderRadius: "12px",
                  padding: "1.25rem",
                }}
              >
                <div
                  aria-label={`${t.rating} out of 5 stars`}
                  style={{ color: "var(--yellow)", marginBottom: "0.5rem" }}
                >
                  {"★".repeat(t.rating)}
                  {"☆".repeat(5 - t.rating)}
                </div>
                <p style={{ fontStyle: "italic", marginBottom: "0.75rem" }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p style={{ fontWeight: 700, fontSize: "0.9rem" }}>{t.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

export default Home;
