import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home">
      <h2>Welcome to Little Lemon Restaurant</h2>
      <p>Book a table easily using our online reservation system.</p>
      <Link to="/booking" className="btn">Book Now</Link>
    </section>
  );
}

export default Home;
