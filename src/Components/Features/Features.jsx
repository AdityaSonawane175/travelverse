import "./Features.css";

function Features() {
  return (
    <section className="features">

      <h2>Why TravelVerse?</h2>

      <div className="feature-container">

        <div className="feature-card">
          <div className="icon">✈️</div>
          <h3>Easy Booking</h3>
          <p>Book your dream vacation in just a few clicks.</p>
        </div>

        <div className="feature-card">
          <div className="icon">🌍</div>
          <h3>100+ Destinations</h3>
          <p>Explore the world's most beautiful locations.</p>
        </div>

        <div className="feature-card">
          <div className="icon">⭐</div>
          <h3>Top Rated</h3>
          <p>Thousands of happy travelers trust us.</p>
        </div>

        <div className="feature-card">
          <div className="icon">💰</div>
          <h3>Best Price</h3>
          <p>Affordable packages with premium experience.</p>
        </div>

      </div>

    </section>
  );
}

export default Features;