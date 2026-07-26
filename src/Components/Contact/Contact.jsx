import "./Contact.css";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" data-aos="fade-up">

      <div className="contact-title">
        <span>CONTACT US</span>
        <h2>Let's Plan Your Next Adventure</h2>
        <p>We're here to help you create unforgettable travel memories.</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <div className="info-card">
            <FaMapMarkerAlt />
            <div>
              <h3>Location</h3>
              <p>Pune, Maharashtra, India</p>
            </div>
          </div>

          <div className="info-card">
            <FaPhoneAlt />
            <div>
              <h3>Phone</h3>
              <p>+91 9876543210</p>
            </div>
          </div>

          <div className="info-card">
            <FaEnvelope />
            <div>
              <h3>Email</h3>
              <p>travelverse@gmail.com</p>
            </div>
          </div>

          <div className="info-card">
            <FaClock />
            <div>
              <h3>Working Hours</h3>
              <p>Mon - Sat : 9 AM - 7 PM</p>
            </div>
          </div>

        </div>

        <form className="contact-form">

          <input type="text" placeholder="Full Name" />

          <input type="email" placeholder="Email Address" />

          <input type="text" placeholder="Destination" />

          <textarea
            rows="6"
            placeholder="Tell us about your dream trip..."
          ></textarea>

          <button>
            <FaPaperPlane />
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;