import { useState, useEffect } from "react";
import axios from "axios";
import "./app.css";

const API_URL = "https://www.omdbapi.com/?apikey=3e0ec76b";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [myList, setMyList] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [activeSection, setActiveSection] = useState("home");

  const fetchMovies = async (query = "batman") => {
    const res = await axios.get(`${API_URL}&s=${query}`);
    setMovies(res.data.Search || []);
  };

  const fetchTopRated = async () => {
    // Example: fetch some popular titles
    const queries = ["inception", "interstellar", "dark knight", "godfather"];
    let results = [];
    for (let q of queries) {
      const res = await axios.get(`${API_URL}&t=${q}`);
      if (res.data && res.data.Response !== "False") {
        results.push(res.data);
      }
    }
    setTopRated(results);
  };

  useEffect(() => {
    fetchMovies();
    fetchTopRated();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchMovies(search);
  };

  const addToList = (movie) => {
    if (!myList.find((m) => m.imdbID === movie.imdbID)) {
      setMyList([...myList, movie]);
    }
  };

  const removeFromList = (id) => {
    setMyList(myList.filter((m) => m.imdbID !== id));
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white font-poppins">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-[#121212] border-b border-gray-700">
        <h1 className="text-red-600 font-bold text-xl">The Movie</h1>

        <ul className="flex space-x-6 text-gray-300">
          <li
            onClick={() => setActiveSection("home")}
            className={`cursor-pointer hover:text-red-500 ${
              activeSection === "home" ? "text-red-500" : ""
            }`}
          >
            Home
          </li>
          <li
            onClick={() => setActiveSection("toprated")}
            className={`cursor-pointer hover:text-red-500 ${
              activeSection === "toprated" ? "text-red-500" : ""
            }`}
          >
            Top Rated
          </li>
          <li
            onClick={() => setActiveSection("mylist")}
            className={`cursor-pointer hover:text-red-500 ${
              activeSection === "mylist" ? "text-red-500" : ""
            }`}
          >
            My List
          </li>
        </ul>

        {/* Always visible search box */}
        <form onSubmit={handleSearch} className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-2 rounded-md text-white w-40 transition-all duration-300 bg-[#0f0f0f] border border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-400"
          />
          {/* Professional search icon */}
          <button type="submit" className="text-gray-400 hover:text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1116.65 16.65z"
              />
            </svg>
          </button>
        </form>
      </nav>

      {/* Sections */}
      {activeSection === "home" && (
        <section className="px-8 py-6">
          <h2 className="text-3xl font-semibold mb-4">MOVIES</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {movies.map((movie) => (
              <div
                key={movie.imdbID}
                className="relative bg-[#1a1a1a] rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300"
              >
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-full h-72 object-cover"
                />
                <div
                  onClick={() => addToList(movie)}
                  className="absolute top-2 right-2 bg-black bg-opacity-60 text-white rounded-full w-6 h-6 flex items-center justify-center cursor-pointer hover:bg-red-600"
                >
                  +
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-semibold truncate">{movie.Title}</h3>
                  <p className="text-xs text-gray-400">{movie.Year}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeSection === "toprated" && (
        <section className="px-8 py-6">
          <h2 className="text-3xl font-semibold mb-4">TOP RATED MOVIES</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {topRated.map((movie) => (
              <div
                key={movie.imdbID}
                className="relative bg-[#1a1a1a] rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300"
              >
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-full h-72 object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-black bg-opacity-70 text-red-500 font-bold rounded-full px-2 py-1 border border-red-500 text-xs">
                  ⭐ {movie.imdbRating}
                </div>
                <div
                  onClick={() => addToList(movie)}
                  className="absolute top-2 right-2 bg-black bg-opacity-60 text-white rounded-full w-6 h-6 flex items-center justify-center cursor-pointer hover:bg-red-600"
                >
                  +
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-semibold truncate">{movie.Title}</h3>
                  <p className="text-xs text-gray-400">{movie.Year}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeSection === "mylist" && (
        <section className="px-8 py-6 border-t border-gray-700">
          <h2 className="text-3xl font-semibold mb-4">MY LIST ({myList.length})</h2>
          {myList.length === 0 ? (
            <p className="text-gray-400">No movies added yet.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {myList.map((movie) => (
                <div
                  key={movie.imdbID}
                  className="relative bg-[#1a1a1a] rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300"
                >
                  <img
                    src={movie.Poster}
                    alt={movie.Title}
                    className="w-full h-72 object-cover"
                  />
                  <div
                    onClick={() => removeFromList(movie.imdbID)}
                    className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center cursor-pointer hover:bg-red-700"
                  >
                    ×
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-semibold truncate">{movie.Title}</h3>
                    <p className="text-xs text-gray-400">{movie.Year}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default App;
