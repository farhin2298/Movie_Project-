import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMovies, deleteMovie } from '../services/api';
import './MovieList.css';

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    fetchMovies();
  }, []);

  useEffect(() => {
    let result = movies;

    // Search filter
    if (searchTerm) {
      result = result.filter(movie =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort
    if (sortBy === 'year-asc') {
      result = [...result].sort((a, b) => (a.releaseYear || 0) - (b.releaseYear || 0));
    } else if (sortBy === 'year-desc') {
      result = [...result].sort((a, b) => (b.releaseYear || 0) - (a.releaseYear || 0));
    } else if (sortBy === 'rating-asc') {
      result = [...result].sort((a, b) => (a.rating || 0) - (b.rating || 0));
    } else if (sortBy === 'rating-desc') {
      result = [...result].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    setFilteredMovies(result);
  }, [movies, searchTerm, sortBy]);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getMovies();
      setMovies(response.data.data);
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      try {
        await deleteMovie(id);
        setMovies(movies.filter(movie => movie._id !== id));
      } catch (err) {
        setError('Failed to delete movie. Please try again.');
        console.error('Error deleting movie:', err);
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading movies...</div>;
  }

  return (
    <div className="container">
      <div className="movie-list-header">
        <h1>Movie Collection</h1>
        <Link to="/add" className="btn btn-primary">
          Add New Movie
        </Link>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="sort-box">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="">Sort by...</option>
            <option value="year-asc">Year (Ascending)</option>
            <option value="year-desc">Year (Descending)</option>
            <option value="rating-asc">Rating (Ascending)</option>
            <option value="rating-desc">Rating (Descending)</option>
          </select>
        </div>
      </div>

      <div className="movie-count">
        {filteredMovies.length} movie{filteredMovies.length !== 1 ? 's' : ''} found
      </div>

      {filteredMovies.length === 0 ? (
        <div className="no-movies">
          <p>No movies found.</p>
          <Link to="/add" className="btn btn-primary">
            Add Your First Movie
          </Link>
        </div>
      ) : (
        <div className="movie-grid">
          {filteredMovies.map((movie) => (
            <div key={movie._id} className="movie-card">
              {movie.posterImageUrl && (
                <div className="movie-poster">
                  <img src={movie.posterImageUrl} alt={movie.title} />
                </div>
              )}
              <div className="movie-info">
                <h2>{movie.title}</h2>
                {movie.director && <p className="director">Director: {movie.director}</p>}
                {movie.genre && <p className="genre">{movie.genre}</p>}
                <div className="movie-meta">
                  {movie.releaseYear && <span>📅 {movie.releaseYear}</span>}
                  {movie.rating && <span>⭐ {movie.rating}/10</span>}
                </div>
                <div className="movie-actions">
                  <Link to={`/movie/${movie._id}`} className="btn btn-secondary">
                    View Details
                  </Link>
                  <Link to={`/edit/${movie._id}`} className="btn btn-success">
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(movie._id)}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MovieList;

