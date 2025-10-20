import React from "react";
import { useLocation, Link } from "react-router-dom";

function BookingConfirmation() {
  const { state } = useLocation();

  return (
    <section className="confirmation">
      <h2>Thank You, {state?.name}!</h2>
      <p>Your table has been booked for <strong>{state?.guests}</strong> guests on <strong>{state?.date}</strong> at <strong>{state?.time}</strong>.</p>
      <p>Occasion: {state?.occasion}</p>
      <Link to="/" className="btn">Back to Home</Link>
    </section>
  );
}

export default BookingConfirmation;
