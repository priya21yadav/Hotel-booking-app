import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import BookingModal from "../components/BookingModal";
import "./HotelDetails.css";

function HotelDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [hotel, setHotel] = useState(null);
    const [showBooking, setShowBooking] = useState(false);

    useEffect(() => {
        api
            .get("/hotels/")
            .then((res) => {
                const foundHotel = res.data.data.find(
                    (item) => item.id === Number(id)
                );
                setHotel(foundHotel);
            })
            .catch((err) => console.log(err));
    }, [id]);

    if (!hotel) {
        return (
            <h2
                style={{
                    textAlign: "center",
                    marginTop: "100px",
                }}
            >
                Loading...
            </h2>
        );
    }

    const amenityStyle = {
        background: "#f8fafc",
        padding: "18px",
        borderRadius: "12px",
        textAlign: "center",
        fontWeight: "600",
        boxShadow: "0 4px 12px rgba(0,0,0,.12)",
    };

    return (
        <>
            <div className="details-container">
                <button
                    className="back-btn"
                    onClick={() => navigate("/")}
                >
                    ← Back
                </button>

                <img
                    src={hotel.thumbnail}
                    alt={hotel.name}
                    className="main-image"
                />

                <h1 className="hotel-title">{hotel.name}</h1>

                <h3>📍 {hotel.location}</h3>

                <h3>⭐ {hotel.rating}</h3>

                <h2 className="price">₹ {hotel.price}</h2>

                <p
                    style={{
                        lineHeight: "30px",
                        fontSize: "18px",
                        marginTop: "20px",
                    }}
                >
                    {hotel.description}
                </p>

                <button
                    className="book-btn"
                    onClick={() => setShowBooking(true)}
                >
                    🏨 Book Now
                </button>

                <h2 style={{ marginTop: "40px" }}>
                    Hotel Amenities
                </h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit,minmax(220px,1fr))",
                        gap: "20px",
                        marginTop: "20px",
                    }}
                >
                    <div style={amenityStyle}>📶 Free WiFi</div>
                    <div style={amenityStyle}>🏊 Swimming Pool</div>
                    <div style={amenityStyle}>🚗 Free Parking</div>
                    <div style={amenityStyle}>🍽 Restaurant</div>
                    <div style={amenityStyle}>❄ Air Conditioning</div>
                    <div style={amenityStyle}>🛎 Room Service</div>
                    <div style={amenityStyle}>🏋 Gym</div>
                    <div style={amenityStyle}>☕ Free Breakfast</div>
                </div>

                <h2 style={{ marginTop: "45px" }}>
                    More Photos
                </h2>

                <div className="gallery">
                    {hotel.photos.map((photo, index) => (
                        <img
                            key={index}
                            src={photo}
                            alt={`Hotel ${index + 1}`}
                        />
                    ))}
                </div>
            </div>

            {showBooking && (
                <BookingModal
                    hotel={hotel}
                    onClose={() => setShowBooking(false)}
                />
            )}
        </>
    );
}

export default HotelDetails;