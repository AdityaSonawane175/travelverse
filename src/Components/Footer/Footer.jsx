import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer" data-aos="fade-up">

      <div className="footer-container">

        {/* Company */}
        <div className="footer-box">
          <h2>
            Travel<span>Verse</span>
          </h2>

          <p>
            Explore breathtaking destinations with luxury travel experiences.
            Your dream vacation starts here.
          </p>

          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/destinations">Destinations</a>
          <a href="/packages">Packages</a>
          <a href="/gallery">Gallery</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>

        {/* Contact */}
        <div className="footer-box">
          <h3>Contact Us</h3>

          <p><FaMapMarkerAlt /> Mumbai, Maharashtra</p>
          <p><FaPhoneAlt /> +91 9876543210</p>
          <p><FaEnvelope /> travelverse@gmail.com</p>
        </div>

        {/* Newsletter */}
        <div className="footer-box">
          <h3>Newsletter</h3>

          <p>
            Subscribe to get the latest travel deals and updates.
          </p>

          <div className="newsletter">
            <input
              type="email"
              placeholder="Enter your email"
            />

            <button>
              <FaPaperPlane />
            </button>
          </div>
        </div>

      </div>

      <hr />

      <div className="footer-bottom">
        <p>
          © 2026 <strong>TravelVerse</strong>. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;