import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookingForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    guests: 1,
    occasion: "None",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.date || !formData.time) {
      setError("Please fill in all required fields.");
      return;
    }

    setError("");
    navigate("/confirmation", { state: formData });
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit} aria-label="Booking Form">
      {error && <p className="error">{error}</p>}

      <label htmlFor="name">Name *</label>
      <input
        type="text"
        id="name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        aria-required="true"
      />

      <label htmlFor="date">Date *</label>
      <input
        type="date"
        id="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        aria-required="true"
      />

      <label htmlFor="time">Time *</label>
      <input
        type="time"
        id="time"
        name="time"
        value={formData.time}
        onChange={handleChange}
        aria-required="true"
      />

      <label htmlFor="guests">Number of Guests</label>
      <input
        type="number"
        id="guests"
        name="guests"
        value={formData.guests}
        min="1"
        max="10"
        onChange={handleChange}
      />

      <label htmlFor="occasion">Occasion</label>
      <select id="occasion" name="occasion" value={formData.occasion} onChange={handleChange}>
        <option>None</option>
        <option>Birthday</option>
        <option>Anniversary</option>
      </select>

      <button type="submit" className="btn">Book Table</button>
    </form>
  );
}

export default BookingForm;
