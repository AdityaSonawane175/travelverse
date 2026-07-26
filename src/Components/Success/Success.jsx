import "./Success.css";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

function Success() {
  return (
    <section className="success">
      <div className="success-card">

        <FaCheckCircle className="success-icon" />

        <h1>Payment Successful!</h1>

        <p>
          Your booking has been confirmed.
          <br />
          Thank you for choosing <b>TravelVerse</b>.
        </p>

        <Link to="/">
          <button>Back To Home</button>
        </Link>

      </div>
    </section>
  );
}

export default Success;