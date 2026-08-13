import React, { useState } from "react";

const OCCASIONS = ["None", "Birthday", "Anniversary", "Business"];

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

/**
 * Pure, prop-driven form. It owns only its own field values and validation
 * state — the available times, the date-change dispatch, and the submit
 * behavior all live in Main, and are passed down as props.
 */
function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [form, setForm] = useState({
    date: todayISO(),
    time: "",
    guests: 2,
    occasion: OCCASIONS[0],
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleDateChange(e) {
    const newDate = e.target.value;
    updateField("date", newDate);
    updateField("time", "");
    dispatch({ type: "UPDATE_TIMES", date: newDate });
  }

  function validate(values) {
    const nextErrors = {};

    if (!values.date) nextErrors.date = "Choose a date.";
    if (!values.time) nextErrors.time = "Choose a time.";
    if (!values.guests || values.guests < 1) nextErrors.guests = "Party size must be at least 1.";
    if (values.guests > 12) nextErrors.guests = "For parties over 12, please call us directly.";
    if (!values.firstName.trim()) nextErrors.firstName = "First name is required.";
    if (!values.lastName.trim()) nextErrors.lastName = "Last name is required.";

    if (!values.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!values.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    } else if (!/^[\d\s\-().+]{7,}$/.test(values.phone)) {
      nextErrors.phone = "Enter a valid phone number.";
    }

    return nextErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitAttempted(true);
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      submitForm(form);
    }
  }

  function fieldError(field) {
    return submitAttempted && errors[field] ? errors[field] : null;
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Table reservation form">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem" }}>

        <div>
          <label htmlFor="res-date" style={labelStyle}>Date</label>
          <input
            id="res-date"
            type="date"
            required
            min={todayISO()}
            value={form.date}
            onChange={handleDateChange}
            aria-invalid={!!fieldError("date")}
            aria-describedby={fieldError("date") ? "res-date-error" : undefined}
            style={inputStyle}
          />
          {fieldError("date") && <p id="res-date-error" role="alert" style={errorStyle}>{fieldError("date")}</p>}
        </div>

        <div>
          <label htmlFor="res-time" style={labelStyle}>Time</label>
          <select
            id="res-time"
            required
            value={form.time}
            onChange={(e) => updateField("time", e.target.value)}
            aria-invalid={!!fieldError("time")}
            aria-describedby={fieldError("time") ? "res-time-error" : undefined}
            style={inputStyle}
          >
            <option value="" disabled>
              {availableTimes.length ? "Select a time" : "No times available"}
            </option>
            {availableTimes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {fieldError("time") && <p id="res-time-error" role="alert" style={errorStyle}>{fieldError("time")}</p>}
        </div>

        <div>
          <label htmlFor="res-guests" style={labelStyle}>Number of guests</label>
          <input
            id="res-guests"
            type="number"
            min="1"
            max="12"
            required
            value={form.guests}
            onChange={(e) => updateField("guests", Number(e.target.value))}
            aria-invalid={!!fieldError("guests")}
            aria-describedby={fieldError("guests") ? "res-guests-error" : undefined}
            style={inputStyle}
          />
          {fieldError("guests") && <p id="res-guests-error" role="alert" style={errorStyle}>{fieldError("guests")}</p>}
        </div>

        <div>
          <label htmlFor="res-occasion" style={labelStyle}>Occasion</label>
          <select
            id="res-occasion"
            value={form.occasion}
            onChange={(e) => updateField("occasion", e.target.value)}
            style={inputStyle}
          >
            {OCCASIONS.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="res-firstName" style={labelStyle}>First name</label>
          <input
            id="res-firstName"
            type="text"
            required
            autoComplete="given-name"
            value={form.firstName}
            onChange={(e) => updateField("firstName", e.target.value)}
            aria-invalid={!!fieldError("firstName")}
            aria-describedby={fieldError("firstName") ? "res-firstName-error" : undefined}
            style={inputStyle}
          />
          {fieldError("firstName") && <p id="res-firstName-error" role="alert" style={errorStyle}>{fieldError("firstName")}</p>}
        </div>

        <div>
          <label htmlFor="res-lastName" style={labelStyle}>Last name</label>
          <input
            id="res-lastName"
            type="text"
            required
            autoComplete="family-name"
            value={form.lastName}
            onChange={(e) => updateField("lastName", e.target.value)}
            aria-invalid={!!fieldError("lastName")}
            aria-describedby={fieldError("lastName") ? "res-lastName-error" : undefined}
            style={inputStyle}
          />
          {fieldError("lastName") && <p id="res-lastName-error" role="alert" style={errorStyle}>{fieldError("lastName")}</p>}
        </div>

        <div>
          <label htmlFor="res-email" style={labelStyle}>Email</label>
          <input
            id="res-email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={!!fieldError("email")}
            aria-describedby={fieldError("email") ? "res-email-error" : undefined}
            style={inputStyle}
          />
          {fieldError("email") && <p id="res-email-error" role="alert" style={errorStyle}>{fieldError("email")}</p>}
        </div>

        <div>
          <label htmlFor="res-phone" style={labelStyle}>Phone</label>
          <input
            id="res-phone"
            type="tel"
            required
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={!!fieldError("phone")}
            aria-describedby={fieldError("phone") ? "res-phone-error" : undefined}
            style={inputStyle}
          />
          {fieldError("phone") && <p id="res-phone-error" role="alert" style={errorStyle}>{fieldError("phone")}</p>}
        </div>
      </div>

      <button type="submit" className="btn" data-testid="submit-booking" style={{ marginTop: "1.75rem" }}>
        Reserve a table
      </button>
    </form>
  );
}

const labelStyle = { display: "block", fontWeight: 700, marginBottom: "0.4rem", fontSize: "0.9rem" };
const inputStyle = {
  width: "100%",
  padding: "0.65rem 0.75rem",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "1rem",
  fontFamily: "var(--font-body)",
};
const errorStyle = { color: "#b3261e", fontSize: "0.85rem", marginTop: "0.35rem" };

export default BookingForm;
