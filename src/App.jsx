import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import Footer from "./components/Footer";
import ScrollToTopButton from "./components/ScrollToTopButton";

import Home from "./pages/Home";
import HotelDetails from "./pages/HotelDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Favorites from "./pages/Favorites";

function App() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [rating, setRating] = useState("");
  const [sort, setSort] = useState("");

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />

              <SearchBar
                search={search}
                setSearch={setSearch}
                city={city}
                setCity={setCity}
                rating={rating}
                setRating={setRating}
                sort={sort}
                setSort={setSort}
              />

              <Home
                search={search}
                city={city}
                rating={rating}
                sort={sort}
              />
            </>
          }
        />

        <Route path="/hotel/:id" element={<HotelDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>

      <Footer />
      <ScrollToTopButton />
    </>
  );
}

export default App;