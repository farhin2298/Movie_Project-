const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a movie title'],
    trim: true,
  },
  genre: {
    type: String,
    trim: true,
  },
  releaseYear: {
    type: Number,
    min: [1888, 'Release year cannot be before 1888'],
    max: [new Date().getFullYear() + 10, 'Release year cannot be in the far future'],
  },
  director: {
    type: String,
    trim: true,
  },
  rating: {
    type: Number,
    min: [0, 'Rating cannot be less than 0'],
    max: [10, 'Rating cannot be more than 10'],
  },
  description: {
    type: String,
    trim: true,
  },
  posterImageUrl: {
    type: String,
    trim: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Movie', movieSchema);

