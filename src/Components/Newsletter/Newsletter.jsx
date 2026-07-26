import "./Newsletter.css";

function Newsletter() {
  return (
    <section className="newsletter">

      <h2>Subscribe To Our Newsletter</h2>

      <p>
        Get exclusive travel deals, offers and latest destinations directly in
        your inbox.
      </p>

      <div className="newsletter-box">

        <input
          type="email"
          placeholder="Enter your email"
        />

        <button>
          Subscribe
        </button>

      </div>

    </section>
  );
}

export default Newsletter;