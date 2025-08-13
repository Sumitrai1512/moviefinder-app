import { useEffect, useState } from "react";
import { fetchPopular, searchMovies } from "./MovieApi.jsx"; 
import Loader from "./Loader.jsx";

export default function MovieSearch() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const loadMovies = async () => {
      try {
        setLoading(true);
        setError("");
        if (query.trim() === "") {
          const popular = await fetchPopular();
          setMovies(popular);
        } else {
          const results = await searchMovies(query);
          setMovies(results);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      loadMovies();
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <div className="movie-search">
      <input
        type="text"
        placeholder="Search for movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <Loader />}
      {error && <p className="error">{error}</p>}

      <div className="movie-grid">
        {!loading &&
          !error &&
          movies.map((movie) => (
            <div key={movie.id} className="movie-card">
              {movie.poster ? (
                <img src={movie.poster} alt={movie.title} />
              ) : (
                <div className="no-poster">No Poster</div>
              )}
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.year}</p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
