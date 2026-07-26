import "./DestinationDetails.css";
import { useParams, Link } from "react-router-dom";

const destinations = {
  paris: {
    name: "Paris, France",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200",
    description:
      "Explore the Eiffel Tower, Louvre Museum, Seine River Cruise and romantic streets of Paris.",
    days: "7 Days",
    price: "₹80,000",
    rating: "⭐⭐⭐⭐⭐ (4.9)",
  },

  bali: {
    name: "Bali, Indonesia",
    image:
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=1200",
    description:
      "Enjoy tropical beaches, waterfalls, temples and adventurous activities in Bali.",
    days: "5 Days",
    price: "₹45,000",
    rating: "⭐⭐⭐⭐⭐ (4.8)",
  },

  swiss: {
    name: "Swiss Alps",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200",
    description:
      "Visit beautiful snowy mountains, lakes, cable cars and scenic train journeys.",
    days: "6 Days",
    price: "₹60,000",
    rating: "⭐⭐⭐⭐⭐ (4.9)",
  },
};

function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations[id];

  if (!destination) {
    return <h2>Destination Not Found</h2>;
  }

  return (
    <section className="details">

      <img src={destination.image} alt={destination.name} />

      <div className="details-content">

        <h1>{destination.name}</h1>

        <p>{destination.description}</p>

        <h3>{destination.days}</h3>

        <h4>{destination.rating}</h4>

        <h2>{destination.price}</h2>

        <Link to="/booking">
          <button>Book Now</button>
        </Link>

      </div>

    </section>
  );
}

export default DestinationDetails;