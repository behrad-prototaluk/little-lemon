import React from "react";

/**
 * A repeating lemon-wedge motif used as a section divider throughout the site.
 * This is the site's signature visual element, tying every page back to the brand.
 */
function CitrusDivider({ background = "var(--white)" }) {
  return (
    <div
      aria-hidden="true"
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "10px",
        padding: "1.5rem 0",
        background,
      }}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="22" height="22" viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="18" fill="var(--yellow)" opacity="0.9" />
          <path d="M20 4 L20 36 M4 20 L36 20 M9 9 L31 31 M31 9 L9 31" stroke="var(--white)" strokeWidth="2" />
          <circle cx="20" cy="20" r="18" fill="none" stroke="var(--green)" strokeWidth="1.5" />
        </svg>
      ))}
    </div>
  );
}

export default CitrusDivider;
