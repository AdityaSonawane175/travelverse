import "./Loader.css";

function Loader() {
  return (
    <div className="loader">

      <div className="plane">
        ✈️
      </div>

      <h1>
        Travel<span>Verse</span>
      </h1>

      <p>Loading Amazing Destinations...</p>

      <div className="loading-bar">
        <span></span>
      </div>

    </div>
  );
}

export default Loader;