import "./Testimonials.css";
import { FaStar } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    name: "Aarav Sharma",
    country: "India",
    review:
      "TravelVerse made my vacation unforgettable. Everything was perfectly organized. The hotels, transport and guides exceeded my expectations.",
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: 2,
    name: "Emily Johnson",
    country: "United States",
    review:
      "Absolutely amazing experience! Premium hotels, smooth booking and wonderful customer support from start to finish.",
    image: "https://i.pravatar.cc/150?img=32",
  },
  {
    id: 3,
    name: "Luca Rossi",
    country: "Italy",
    review:
      "One of the best travel companies I've ever used. Highly recommended for luxury vacations and family trips.",
    image: "https://i.pravatar.cc/150?img=15",
  },
];

function Testimonials() {
  return (
    <section className="testimonials" data-aos="fade-up">
      <div className="testimonial-title">
        <span>TESTIMONIALS</span>
        <h2>What Our Travelers Say</h2>
        <p>Real stories from happy travelers around the world.</p>
      </div>

      <div className="testimonial-grid">
        {reviews.map((item) => (
          <div className="testimonial-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>

            <p>"{item.review}"</p>

            <h3>{item.name}</h3>

            <span>{item.country}</span>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Testimonials;