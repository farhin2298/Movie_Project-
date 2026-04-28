import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getMovieById, updateMovie } from '../services/api';
import './MovieForm.css';

const EditMovie = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    releaseYear: '',
    director: '',
    rating: '',
    description: '',
    posterImageUrl: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMovie();
  }, [id]);

  const fetchMovie = async () => {
    try {
      setFetching(true);
      setError('');
      const response = await getMovieById(id);
      const movie = response.data.data;
      setFormData({
        title: movie.title || '',
        genre: movie.genre || '',
        releaseYear: movie.releaseYear || '',
        director: movie.director || '',
        rating: movie.rating || '',
        description: movie.description || '',
        posterImageUrl: movie.posterImageUrl || '',
      });
    } catch (err) {
      setError('Failed to fetch movie. Please try again.');
      console.error('Error fetching movie:', err);
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (formData.releaseYear && (isNaN(formData.releaseYear) || formData.releaseYear < 1888)) {
      newErrors.releaseYear = 'Please enter a valid release year (1888 or later)';
    }

    if (formData.rating && (isNaN(formData.rating) || formData.rating < 0 || formData.rating > 10)) {
      newErrors.rating = 'Rating must be between 0 and 10';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      const movieData = {
        ...formData,
        releaseYear: formData.releaseYear ? parseInt(formData.releaseYear) : undefined,
        rating: formData.rating ? parseFloat(formData.rating) : undefined,
      };

      await updateMovie(id, movieData);
      navigate(`/movie/${id}`);
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        const errorMsg = Array.isArray(err.response.data.error)
          ? err.response.data.error.join(', ')
          : err.response.data.error;
        setError(errorMsg);
      } else {
        setError('Failed to update movie. Please try again.');
      }
      console.error('Error updating movie:', err);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="loading">Loading movie...</div>;
  }

  return (
    <div className="container">
      <div className="form-container">
        <h1>Edit Movie</h1>
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter movie title"
            />
            {errors.title && <div className="error-message">{errors.title}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="genre">Genre</label>
            <input
              type="text"
              id="genre"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              placeholder="e.g., Action, Drama, Comedy"
            />
          </div>

          <div className="form-group">
            <label htmlFor="releaseYear">Release Year</label>
            <input
              type="number"
              id="releaseYear"
              name="releaseYear"
              value={formData.releaseYear}
              onChange={handleChange}
              placeholder="e.g., 2023"
              min="1888"
            />
            {errors.releaseYear && <div className="error-message">{errors.releaseYear}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="director">Director</label>
            <input
              type="text"
              id="director"
              name="director"
              value={formData.director}
              onChange={handleChange}
              placeholder="Enter director's name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="rating">Rating (0-10)</label>
            <input
              type="number"
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              placeholder="e.g., 8.5"
              min="0"
              max="10"
              step="0.1"
            />
            {errors.rating && <div className="error-message">{errors.rating}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter movie description"
            />
          </div>

          <div className="form-group">
            <label htmlFor="posterImageUrl">Poster Image URL</label>
            <input
              type="url"
              id="posterImageUrl"
              name="posterImageUrl"
              value={formData.posterImageUrl}
              onChange={handleChange}
              placeholder="https://example.com/poster.jpg"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Updating...' : 'Update Movie'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate(`/movie/${id}`)}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditMovie;

