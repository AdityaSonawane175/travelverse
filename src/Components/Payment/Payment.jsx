import "./Payment.css";
import { useNavigate } from "react-router-dom";
import { FaCreditCard, FaLock } from "react-icons/fa";
import { useState } from "react";

function Payment() {
  const navigate = useNavigate();

  const [payment, setPayment] = useState({
    name: "",
    card: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (e) => {
    setPayment({
      ...payment,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  navigate("/success");
};
  return (
    <section className="payment">
      <div className="payment-box">

        <h1>
          <FaLock /> Secure Payment
        </h1>

        <p>Complete your booking securely.</p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Card Holder Name"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="card"
            placeholder="Card Number"
            maxLength="16"
            onChange={handleChange}
            required
          />

          <div className="row">
            <input
              type="text"
              name="expiry"
              placeholder="MM/YY"
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="cvv"
              placeholder="CVV"
              maxLength="3"
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit">
            <FaCreditCard /> Pay ₹49,999
          </button>

        </form>

      </div>
    </section>
  );
}

export default Payment;