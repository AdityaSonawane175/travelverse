import "./Packages.css";
import { FaStar, FaClock, FaArrowRight } from "react-icons/fa";

const packages = [
  {
    title: "Luxury Europe Tour",
    price: "₹89,999",
    days: "7 Days",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Bali Paradise",
    price: "₹49,999",
    days: "6 Days",
    image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Swiss Adventure",
    price: "₹79,999",
    days: "8 Days",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Dubai Luxury",
    price: "₹54,999",
    days: "5 Days",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Maldives Honeymoon",
    price: "₹74,999",
    days: "6 Days",
    image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Kashmir Escape",
    price: "₹29,999",
    days: "5 Days",
    image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
  },
];

function Packages() {
  return (
    <section className="packages" data-aos="fade-up">

      <div className="package-heading">
        <span>BEST OFFERS</span>
        <h2>Trending Travel Packages</h2>
        <p>
          Handpicked luxury tours designed for unforgettable experiences.
        </p>
      </div>

      <div className="package-grid">
        {packages.map((item, index) => (
          <div className="package-card" key={index}>

            <img src={item.image} alt={item.title} />

            <div className="package-content">

              <div className="top">
                <span><FaClock /> {item.days}</span>
                <span><FaStar /> 4.9</span>
              </div>

              <h3>{item.title}</h3>

              <p>
                Luxury hotel • Flights Included • Free Breakfast • Local Guide
              </p>

              <div className="bottom">
                <h4>{item.price}</h4>

                <button>
                  Book Now <FaArrowRight />
                </button>
              </div>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Packages;