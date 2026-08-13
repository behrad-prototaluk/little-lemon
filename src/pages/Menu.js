import React, { useState } from "react";
import menuData from "../data/menuData";

const categories = Object.keys(menuData);

function Menu() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <main>
      <section style={{ background: "var(--green)", color: "var(--offwhite)", padding: "2.5rem 0" }}>
        <div className="wrap">
          <h1 style={{ color: "var(--yellow)", fontSize: "2.75rem" }}>Menu</h1>
          <p style={{ maxWidth: "48ch" }}>Traditional Mediterranean dishes, made fresh daily.</p>
        </div>
      </section>

      <section className="wrap" style={{ padding: "2rem 0" }} aria-label="Menu categories">
        <div role="tablist" aria-label="Menu categories" style={{ display: "flex", gap: "0.75rem", marginBottom: "2rem", flexWrap: "wrap" }}>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              id={`tab-${category}`}
              aria-controls={`panel-${category}`}
              onClick={() => setActiveCategory(category)}
              style={{
                border: "2px solid var(--green)",
                background: activeCategory === category ? "var(--green)" : "transparent",
                color: activeCategory === category ? "var(--offwhite)" : "var(--green)",
                borderRadius: "999px",
                padding: "0.5rem 1.25rem",
                fontWeight: 700,
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {categories.map((category) => (
          <div
            key={category}
            id={`panel-${category}`}
            role="tabpanel"
            aria-labelledby={`tab-${category}`}
            hidden={activeCategory !== category}
          >
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1rem" }}>
              {menuData[category].map((item) => (
                <li
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "1rem",
                    borderBottom: "1px dashed #ccc",
                    paddingBottom: "1rem",
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: "1.4rem" }}>{item.name}</h3>
                    <p style={{ fontSize: "0.9rem", color: "#555", maxWidth: "50ch" }}>{item.description}</p>
                  </div>
                  <span style={{ fontWeight: 700, color: "var(--green)", whiteSpace: "nowrap" }}>{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
}

export default Menu;
