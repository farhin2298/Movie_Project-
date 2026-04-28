import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getMovieById, deleteMovie } from '../services/api';
import './MovieDetails.css';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchMovie();
  }, [id]);

  const fetchMovie = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getMovieById(id);
      setMovie(response.data.data);
    } catch (err) {
      setError('Failed to fetch movie. Please try again.');
      console.error('Error fetching movie:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this movie? This action cannot be undone.')) {
      try {
        setDeleting(true);
        await deleteMovie(id);
        navigate('/');
      } catch (err) {
        setError('Failed to delete movie. Please try again.');
        console.error('Error deleting movie:', err);
        setDeleting(false);
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading movie details...</div>;
  }

  if (error && !movie) {
    return (
      <div className="container">
        <div className="error">{error}</div>
        <Link to="/" className="btn btn-primary">Go Back to Home</Link>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container">
        <div className="error">Movie not found</div>
        <Link to="/" className="btn btn-primary">Go Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="movie-details">
        <Link to="/" className="back-link">← Back to Movie List</Link>
        
        {error && <div className="error">{error}</div>}

        <div className="movie-details-content">
          {movie.posterImageUrl && (
            <div className="movie-details-poster">
              <img src={movie.posterImageUrl} alt={movie.title} />
            </div>
          )}
          
          <div className="movie-details-info">
            <h1>{movie.title}</h1>
            
            <div className="movie-details-meta">
              {movie.genre && (
                <div className="meta-item">
                  <strong>Genre:</strong> {movie.genre}
                </div>
              )}
              {movie.releaseYear && (
                <div className="meta-item">
                  <strong>Release Year:</strong> {movie.releaseYear}
                </div>
              )}
              {movie.director && (
                <div className="meta-item">
                  <strong>Director:</strong> {movie.director}
                </div>
              )}
              {movie.rating && (
                <div className="meta-item">
                  <strong>Rating:</strong> ⭐ {movie.rating}/10
                </div>
              )}
            </div>

            {movie.description && (
              <div className="movie-description">
                <h2>Description</h2>
                <p>{movie.description}</p>
              </div>
            )}

            <div className="movie-details-actions">
              <Link to={`/edit/${movie._id}`} className="btn btn-success">
                Edit Movie
              </Link>
              <button
                onClick={handleDelete}
                className="btn btn-danger"
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete Movie'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;

