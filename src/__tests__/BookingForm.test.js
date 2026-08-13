import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookingForm from "../components/BookingForm";
import { initializeTimes, updateTimes } from "../api/timesReducer";

function renderForm(overrides = {}) {
  const props = {
    availableTimes: ["17:00", "18:00", "19:00"],
    dispatch: jest.fn(),
    submitForm: jest.fn(),
    ...overrides,
  };
  render(<BookingForm {...props} />);
  return props;
}

test("renders the Reserve a table button", () => {
  renderForm();
  const submitButton = screen.getByTestId("submit-booking");
  expect(submitButton).toBeInTheDocument();
  expect(submitButton).toHaveTextContent("Reserve a table");
});

test("renders all required fields", () => {
  renderForm();
  expect(screen.getByLabelText("Date")).toBeInTheDocument();
  expect(screen.getByLabelText("Time")).toBeInTheDocument();
  expect(screen.getByLabelText("Number of guests")).toBeInTheDocument();
  expect(screen.getByLabelText("First name")).toBeInTheDocument();
  expect(screen.getByLabelText("Last name")).toBeInTheDocument();
  expect(screen.getByLabelText("Email")).toBeInTheDocument();
  expect(screen.getByLabelText("Phone")).toBeInTheDocument();
});

test("renders the available times passed in via props", () => {
  renderForm({ availableTimes: ["17:00", "20:00"] });
  const options = screen.getByLabelText("Time").querySelectorAll("option");
  const values = Array.from(options).map((o) => o.value);
  expect(values).toContain("17:00");
  expect(values).toContain("20:00");
});

test("calls dispatch with UPDATE_TIMES when the date changes", async () => {
  const user = userEvent.setup();
  const { dispatch } = renderForm();

  const dateInput = screen.getByLabelText("Date");
  await user.clear(dateInput);
  await user.type(dateInput, "2026-08-20");

  expect(dispatch).toHaveBeenCalledWith(
    expect.objectContaining({ type: "UPDATE_TIMES", date: "2026-08-20" })
  );
});

test("shows validation errors when submitted empty", async () => {
  const user = userEvent.setup();
  renderForm();

  await user.click(screen.getByTestId("submit-booking"));

  expect(await screen.findByText("Choose a time.")).toBeInTheDocument();
  expect(screen.getByText("First name is required.")).toBeInTheDocument();
  expect(screen.getByText("Last name is required.")).toBeInTheDocument();
  expect(screen.getByText("Email is required.")).toBeInTheDocument();
  expect(screen.getByText("Phone number is required.")).toBeInTheDocument();
});

test("calls submitForm with form data once all fields are valid", async () => {
  const user = userEvent.setup();
  const { submitForm } = renderForm();

  await user.selectOptions(screen.getByLabelText("Time"), "18:00");
  await user.clear(screen.getByLabelText("Number of guests"));
  await user.type(screen.getByLabelText("Number of guests"), "4");
  await user.type(screen.getByLabelText("First name"), "Priya");
  await user.type(screen.getByLabelText("Last name"), "Nandan");
  await user.type(screen.getByLabelText("Email"), "priya@example.com");
  await user.type(screen.getByLabelText("Phone"), "312-555-0148");

  await user.click(screen.getByTestId("submit-booking"));

  expect(submitForm).toHaveBeenCalledWith(
    expect.objectContaining({
      firstName: "Priya",
      lastName: "Nandan",
      email: "priya@example.com",
      guests: 4,
      time: "18:00",
    })
  );
});

test("updateTimes reducer returns a new list of times for UPDATE_TIMES action", () => {
  const initialTimes = initializeTimes();
  expect(Array.isArray(initialTimes)).toBe(true);

  const result = updateTimes(initialTimes, { type: "UPDATE_TIMES", date: "2026-08-17" });
  expect(Array.isArray(result)).toBe(true);
});
