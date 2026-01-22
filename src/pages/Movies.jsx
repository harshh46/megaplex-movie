import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import "./Movies.css";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("batman");
  const [loading, setLoading] = useState(false);

  const MOVIES_PER_PAGE = 8;
  const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

  useEffect(() => {
    fetchMovies(searchText, page);
  }, [page]);

  const fetchMovies = async (text, apiPage) => {
    try {
      setLoading(true);
      setError("");
      setMovies([]);

      const response = await fetch(
        `https://www.omdbapi.com/?s=${text}&page=${apiPage}&apikey=${API_KEY}`,
      );

      const data = await response.json();

      if (data.Response === "False") {
        setError(data.Error);
        return;
      }

      setMovies(data.Search.slice(0, MOVIES_PER_PAGE));
    } catch (err) {
      setError("Failed to fetch movies");
    } finally {
      setTimeout(() => setLoading(false), 500);
    }
  };

  const handleSearch = (text) => {
    if (!text.trim()) return;

    setSearchText(text);
    setPage(1);
    fetchMovies(text, 1);
  };

  return (
    <>
      <Navbar onSearch={handleSearch} />

      <div className="movies-container">
        {loading && <p className="loader">Loading movies...</p>}

        {error && !loading && <p className="error">{error}</p>}

        {!loading && !error && (
          <div className="movies-grid">
            {movies.map((movie) => (
              <div className="movie-card" key={movie.imdbID}>
                <img
                  src={
                    movie.Poster !== "N/A"
                      ? movie.Poster
                      : "https://via.placeholder.com/300x450"
                  }
                  alt={movie.Title}
                />
                <h3>{movie.Title}</h3>
                <p>
                  <b>Year:</b> {movie.Year}
                </p>
                <p>
                  <b>Type:</b> {movie.Type}
                </p>
              </div>
            ))}
          </div>
        )}

        {!loading && movies.length > 0 && (
          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              Prev
            </button>

            <span>Page {page}</span>

            <button onClick={() => setPage(page + 1)}>Next</button>
          </div>
        )}
      </div>
    </>
  );
};

export default Movies;
