import { Link } from "react-router-dom";
import { useState } from "react";
import {
    FaHeart,
    FaRegHeart,
    FaMapMarkerAlt,
    FaStar,
} from "react-icons/fa";
import "./HotelCard.css";

function HotelCard({ hotel }) {
    const [isFavorite, setIsFavorite] = useState(() => {
        const favorites =
            JSON.parse(localStorage.getItem("favorites")) || [];

        return favorites.some((item) => item.id === hotel.id);
    });

    const handleFavorite = () => {
        let favorites =
            JSON.parse(localStorage.getItem("favorites")) || [];

        if (isFavorite) {
            favorites = favorites.filter(
                (item) => item.id !== hotel.id
            );
        } else {
            favorites.push(hotel);
        }

        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );

        setIsFavorite(!isFavorite);
    };

    return (
        <div className="card">
            <div style={{ position: "relative" }}>
                <img src={hotel.thumbnail} alt={hotel.name} />

                <button
                    onClick={handleFavorite}
                    style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                        border: "none",
                        background: "white",
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        cursor: "pointer",
                        boxShadow: "0 2px 8px rgba(0,0,0,.25)",
                    }}
                >
                    {isFavorite ? (
                        <FaHeart color="red" />
                    ) : (
                        <FaRegHeart />
                    )}
                </button>
            </div>

            <h2>{hotel.name}</h2>

            <p>
                <FaMapMarkerAlt color="red" /> {hotel.location}
            </p>

            <p>
                <FaStar color="gold" /> {hotel.rating}
            </p>

            <p
                style={{
                    color: "#2563eb",
                    fontWeight: "bold",
                }}
            >
                ₹ {hotel.price}
            </p>

            <Link to={`/hotel/${hotel.id}`}>
                <button>View Details</button>
            </Link>
        </div>
    );
}

export default HotelCard;