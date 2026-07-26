import "./About.css";
import { FaGlobeAsia, FaUsers, FaStar, FaPlaneDeparture } from "react-icons/fa";

function About() {
  return (
    <section className="about" data-aos="fade-up">

      <div className="about-left">
        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
          alt="TravelVerse"
        />
      </div>

      <div className="about-right">

        <span className="about-tag">ABOUT US</span>

        <h2>
          We Create <span>Unforgettable</span> Travel Experiences
        </h2>

        <p>
          TravelVerse helps thousands of travelers discover breathtaking
          destinations, luxury stays, exciting adventures and unforgettable
          memories across the globe.
        </p>

        <div className="about-box">

          <div>
            <FaGlobeAsia />
            <h3>100+</h3>
            <p>Destinations</p>
          </div>

          <div>
            <FaUsers />
            <h3>50K+</h3>
            <p>Happy Travelers</p>
          </div>

          <div>
            <FaStar />
            <h3>4.9</h3>
            <p>Customer Rating</p>
          </div>

          <div>
            <FaPlaneDeparture />
            <h3>24/7</h3>
            <p>Travel Support</p>
          </div>

        </div>

        <button>Explore More</button>

      </div>

    </section>
  );
}

export default About;