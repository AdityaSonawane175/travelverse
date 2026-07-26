import "./Search.css";

function Search({ search, setSearch }) {
  return (
    <section className="search">

      <h2>Find Your Dream Destination</h2>

      <div className="search-box">

        <input
          type="text"
          placeholder="Search destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

    </section>
  );
}

export default Search;