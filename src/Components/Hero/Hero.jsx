import "./Hero.css";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero" data-aos="fade-up">
      <div className="overlay"></div>

      <div className="hero-content">
        <span className="tag">
          🌍 Explore • Dream • Discover
        </span>

        <h1>
          Discover The <span>World's</span>
          <br />
          Hidden Paradise
        </h1>

        <p>
          Luxury travel experiences, breathtaking destinations,
          and unforgettable adventures designed for every traveler.
        </p>

        <div className="hero-buttons">
          <button
            className="primary-btn"
            onClick={() => navigate("/destinations")}
          >
            Explore Now <FaArrowRight />
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/booking")}
          >
            Book Now
          </button>
        </div>

        <div className="hero-stats">
          <div>
            <h2>15K+</h2>
            <p>Happy Travelers</p>
          </div>

          <div>
            <h2>250+</h2>
            <p>Destinations</p>
          </div>

          <div>
            <h2>4.9★</h2>
            <p>Customer Rating</p>
          </div>
        </div>
      </div>

      <div className="floating-card card1">
        ✈️
        <div>
          <h4>250+</h4>
          <p>Destinations</p>
        </div>
      </div>

      <div className="floating-card card2">
        ⭐
        <div>
          <h4>4.9</h4>
          <p>Customer Rating</p>
        </div>
      </div>

      <div className="scroll-down">↓</div>
    </section>
  );
}

export default Hero;