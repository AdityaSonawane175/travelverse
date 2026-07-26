import "./Booking.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Booking() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    travelers: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  navigate("/payment");
};

  return (
    <section className="booking" data-aos="fade-up">

      <div className="booking-container">

        <div className="booking-left">

          <h5>BOOK YOUR TRIP</h5>

          <h1>Your Dream Vacation Starts Here ✈️</h1>

          <p>
            Fill out the booking form and our travel experts will
            contact you with the best package and exclusive offers.
          </p>

          <div className="booking-features">
            <div>✔ Best Price Guarantee</div>
            <div>✔ Premium Hotels</div>
            <div>✔ 24×7 Customer Support</div>
            <div>✔ Safe & Secure Payments</div>
          </div>

        </div>

        <form className="booking-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Mobile Number"
            onChange={handleChange}
            required
          />

          <select
            name="destination"
            onChange={handleChange}
            required
          >
            <option value="">Select Destination</option>
            <option>Paris</option>
            <option>Bali</option>
            <option>Swiss Alps</option>
            <option>Maldives</option>
            <option>Dubai</option>
          </select>

          <input
            type="number"
            name="travelers"
            placeholder="Number of Travelers"
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date"
            onChange={handleChange}
            required
          />

          <button type="submit">
            Confirm Booking
          </button>

        </form>

      </div>

    </section>
  );
}

export default Booking;