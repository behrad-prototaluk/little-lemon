import React, { useReducer } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Booking from "./pages/Booking";
import ConfirmedBooking from "./pages/ConfirmedBooking";
import About from "./pages/About";
import { initializeTimes, updateTimes } from "./api/timesReducer";
import { submitAPI } from "./api/bookingApi";

function Main() {
  const [availableTimes, dispatch] = useReducer(updateTimes, undefined, initializeTimes);
  const navigate = useNavigate();

  function submitForm(formData) {
    const success = submitAPI(formData);
    if (success) {
      navigate("/booking-confirmed", { state: formData });
    }
    return success;
  }

  return (
    <div className="App">
      <a href="#main-content" className="sr-only">Skip to main content</a>
      <Nav />
      <div id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route
            path="/booking"
            element={
              <Booking
                availableTimes={availableTimes}
                dispatch={dispatch}
                submitForm={submitForm}
              />
            }
          />
          <Route path="/booking-confirmed" element={<ConfirmedBooking />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default Main;
