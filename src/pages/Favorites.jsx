import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorites(savedFavorites);
  }, []);

  const removeFavorite = (id) => {
    const updatedFavorites = favorites.filter(
      (hotel) => hotel.id !== id
    );

    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    );

    setFavorites(updatedFavorites);
  };

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        ❤️ Favorite Hotels
      </h1>

      {favorites.length === 0 ? (
        <h2
          style={{
            textAlign: "center",
          }}
        >
          No Favorite Hotels Yet 💔
        </h2>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "center",
          }}
        >
          {favorites.map((hotel) => (
            <div
              key={hotel.id}
              style={{
                width: "300px",
                background: "white",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
              }}
            >
              <img
                src={hotel.thumbnail}
                alt={hotel.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                }}
              />

              <div
                style={{
                  padding: "15px",
                }}
              >
                <h2>{hotel.name}</h2>

                <p>📍 {hotel.location}</p>

                <p>⭐ {hotel.rating}</p>

                <p
                  style={{
                    fontWeight: "bold",
                    color: "#2563eb",
                  }}
                >
                  ₹ {hotel.price}
                </p>

                <Link to={`/hotel/${hotel.id}`}>
                  <button
                    style={{
                      width: "100%",
                      padding: "10px",
                      marginTop: "10px",
                      border: "none",
                      borderRadius: "8px",
                      background: "#2563eb",
                      color: "white",
                      cursor: "pointer",
                    }}
                  >
                    View Details
                  </button>
                </Link>

                <button
                  onClick={() => removeFavorite(hotel.id)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginTop: "10px",
                    border: "none",
                    borderRadius: "8px",
                    background: "#dc2626",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  Remove ❤️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;