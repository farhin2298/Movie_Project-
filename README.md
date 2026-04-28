# Movie Management System

A full-stack Movie Management System built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring complete CRUD functionality, search, and sort capabilities.

## 🎬 Features

### Backend (Node.js + Express + MongoDB)
- ✅ RESTful API with Express.js
- ✅ MongoDB database with Mongoose ODM
- ✅ Complete CRUD operations (Create, Read, Update, Delete)
- ✅ Movie schema with all required fields
- ✅ Proper error handling and status codes
- ✅ CORS enabled for frontend communication
- ✅ Environment variables with dotenv

### Frontend (React.js + Vite)
- ✅ Clean and responsive UI
- ✅ Vite for fast development and building
- ✅ React Router for navigation
- ✅ Axios for API calls
- ✅ Movie List page with all movies
- ✅ Add Movie form with validation
- ✅ Edit Movie form
- ✅ Movie Details page
- ✅ Search functionality (by title)
- ✅ Sort functionality (by release year or rating)
- ✅ Loading states and error messages
- ✅ Form validation

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd "movie project"
```

### 2. Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
# Windows
copy .env.example .env

# Linux/Mac
cp .env.example .env
```

4. Update the `.env` file with your MongoDB connection string:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/movie-management
```

   **Note:** If you're using MongoDB Atlas, your connection string will look like:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/movie-management
   ```

5. Make sure MongoDB is running on your system (if using local MongoDB).

6. Start the backend server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

### 3. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the Vite development server:
```bash
npm run dev
```

The frontend will automatically open in your browser at `http://localhost:3000`

## 📁 Project Structure

```
movie project/
│
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection configuration
│   ├── models/
│   │   └── Movie.js           # Movie schema/model
│   ├── routes/
│   │   └── movieRoutes.js     # API routes for movies
│   ├── .env                   # Environment variables (create this)
│   ├── .env.example           # Example environment variables
│   ├── .gitignore
│   ├── package.json
│   └── server.js              # Express server entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js      # Navigation component
    │   │   ├── Navbar.css
    │   │   ├── MovieList.js   # Movie list with search/sort
    │   │   ├── MovieList.css
    │   │   ├── AddMovie.js    # Add movie form
    │   │   ├── EditMovie.js   # Edit movie form
    │   │   ├── MovieDetails.js # Movie details page
    │   │   ├── MovieDetails.css
    │   │   └── MovieForm.css  # Shared form styles
    │   ├── services/
    │   │   └── api.js         # Axios API service
    │   ├── App.js             # Main App component
    │   ├── App.css
    │   ├── index.js           # React entry point
    │   └── index.css          # Global styles
    ├── package.json
    └── .gitignore
```

## 🎯 API Endpoints

### Base URL: `http://localhost:5000/api/movies`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/movies` | Get all movies |
| GET | `/api/movies/:id` | Get a single movie by ID |
| POST | `/api/movies` | Create a new movie |
| PUT | `/api/movies/:id` | Update a movie |
| DELETE | `/api/movies/:id` | Delete a movie |

### Request/Response Examples

#### Create Movie (POST)
```json
{
  "title": "The Matrix",
  "genre": "Sci-Fi",
  "releaseYear": 1999,
  "director": "Wachowski Brothers",
  "rating": 8.7,
  "description": "A computer hacker learns about the true nature of reality.",
  "posterImageUrl": "https://example.com/matrix-poster.jpg"
}
```

#### Get All Movies (GET)
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

## 🎨 Movie Schema

```javascript
{
  title: String (required),
  genre: String,
  releaseYear: Number,
  director: String,
  rating: Number (0-10),
  description: String,
  posterImageUrl: String,
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## 🔧 Available Scripts

### Backend
- `npm start` - Start the server
- `npm run dev` - Start the server with nodemon (auto-reload)

### Frontend
- `npm run dev` - Start the Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🌟 Usage

1. **View All Movies**: Navigate to the home page to see all movies in your collection.

2. **Add a Movie**: Click "Add Movie" in the navigation or on the home page, fill in the form, and submit.

3. **View Movie Details**: Click "View Details" on any movie card to see full information.

4. **Edit a Movie**: Click "Edit" on a movie card or from the details page to modify movie information.

5. **Delete a Movie**: Click "Delete" on a movie card or from the details page (with confirmation).

6. **Search Movies**: Use the search box on the home page to filter movies by title.

7. **Sort Movies**: Use the sort dropdown to sort movies by release year or rating (ascending/descending).

## 🛠️ Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- cors

### Frontend
- React.js
- React Router DOM
- Axios
- CSS3

## 📝 Notes

- The frontend is configured to proxy API requests to `http://localhost:5000` during development (configured in `vite.config.js`).
- Make sure MongoDB is running before starting the backend server.
- The project uses Vite for fast development and optimized production builds.
- All form fields except "Title" are optional.
- Poster Image URL should be a valid URL pointing to an image.
- Rating must be between 0 and 10.
- Release Year must be 1888 or later.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📄 License

This project is open source and available under the MIT License.

---

**Happy Movie Managing! 🎬🍿**

