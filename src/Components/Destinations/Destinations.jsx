import "./Destinations.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import { FaStar, FaHeart, FaRegHeart, FaMapMarkerAlt } from "react-icons/fa";

const destinations = [
  {
    id: "paris",
    name: "Paris",
    country: "France",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    description: "Romantic streets, Eiffel Tower and unforgettable memories.",
    rating: "4.9",
    price: "₹49,999",
    days: "7 Days",
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    image:
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=1200&q=80",
    description: "Luxury beaches, temples and tropical paradise.",
    rating: "4.8",
    price: "₹39,999",
    days: "6 Days",
  },
  {
    id: "switzerland",
    name: "Swiss Alps",
    country: "Switzerland",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    description: "Snow mountains, lakes and breathtaking landscapes.",
    rating: "5.0",
    price: "₹89,999",
    days: "8 Days",
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "UAE",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    description: "Luxury shopping, skyscrapers and desert safari.",
    rating: "4.8",
    price: "₹44,999",
    days: "5 Days",
  },
  {
    id: "maldives",
    name: "Maldives",
    country: "Maldives",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80",
    description: "Crystal clear water and luxury overwater villas.",
    rating: "5.0",
    price: "₹74,999",
    days: "6 Days",
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80",
    description: "Modern city life mixed with ancient traditions.",
    rating: "4.9",
    price: "₹79,999",
    days: "7 Days",
  },
  {
    id: "venice",
    name: "Venice",
    country: "Italy",
    image:
      "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=1200&q=80",
    description: "Beautiful canals and romantic gondola rides.",
    rating: "4.8",
    price: "₹64,999",
    days: "6 Days",
  },
  {
    id: "kashmir",
    name: "Kashmir",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
    description: "Paradise on earth with valleys and snowy peaks.",
    rating: "4.9",
    price: "₹29,999",
    days: "5 Days",
  },
];

function Destinations({ search = "" }) {
  const [favorites, setFavorites] = useState([]);

  const filtered = destinations.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((item) => item !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
<section className="destinations" data-aos="fade-up">   
     <div className="section-title">
        <span>POPULAR DESTINATIONS</span>
        <h2>Choose Your Dream Destination</h2>
        <p>
          Discover the world's most beautiful places with premium travel
          experiences.
        </p>
      </div>

      <div className="destination-grid">
        {filtered.map((item) => (
          <div className="destination-card" key={item.id}>
            <div className="image-box">
              <img src={item.image} alt={item.name} />

              <div
                className="heart"
                onClick={() => toggleFavorite(item.id)}
              >
                {favorites.includes(item.id) ? (
                  <FaHeart />
                ) : (
                  <FaRegHeart />
                )}
              </div>

              <div className="image-overlay">
                <span>
                  <FaMapMarkerAlt /> {item.country}
                </span>
              </div>
            </div>

            <div className="destination-content">
              <div className="rating-row">
                <span>
                  <FaStar /> {item.rating}
                </span>

                <span>{item.days}</span>
              </div>

              <h3>{item.name}</h3>

              <p>{item.description}</p>

              <div className="bottom-row">
                <h4>{item.price}</h4>

                <Link to={`/destination/${item.id}`}>
                  <button>Explore →</button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Destinations;