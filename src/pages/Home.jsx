import { useEffect, useState } from "react";
import api from "../services/api";
import HotelCard from "../components/HotelCard";
import Loading from "../components/Loading";

function Home({ search, city, rating, sort }) {
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api
            .get("/hotels/")
            .then((res) => {
                setHotels(res.data.data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
    }, []);

    let filteredHotels = hotels.filter((hotel) => {
        const matchSearch = hotel.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchCity =
            city === "" || hotel.location === city;

        const matchRating =
            rating === "" || Number(hotel.rating) >= Number(rating);

        return matchSearch && matchCity && matchRating;
    });

    if (sort === "low") {
        filteredHotels.sort(
            (a, b) => Number(a.price) - Number(b.price)
        );
    }

    if (sort === "high") {
        filteredHotels.sort(
            (a, b) => Number(b.price) - Number(a.price)
        );
    }

    if (loading) {
        return <Loading />;
    }

    return (
        <div
            style={{
                padding: "20px",
                minHeight: "80vh",
            }}
        >
            <h2
                style={{
                    textAlign: "center",
                    marginBottom: "25px",
                }}
            >
                Hotels ({filteredHotels.length})
            </h2>

            {filteredHotels.length === 0 ? (
                <div
                    style={{
                        textAlign: "center",
                        marginTop: "80px",
                    }}
                >
                    <h2>😔 No Hotels Found</h2>
                    <p>Try changing search or filters.</p>
                </div>
            ) : (
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "center",
                        gap: "20px",
                    }}
                >
                    {filteredHotels.map((hotel) => (
                        <HotelCard
                            key={hotel.id}
                            hotel={hotel}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home;