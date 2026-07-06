function About() {
    return (
        <div
            style={{
                maxWidth: "1000px",
                margin: "40px auto",
                padding: "30px",
                textAlign: "center",
            }}
        >
            <h1
                style={{
                    fontSize: "42px",
                    marginBottom: "20px",
                    color: "#2563eb",
                }}
            >
                About Hotel Booking
            </h1>

            <p
                style={{
                    fontSize: "19px",
                    lineHeight: "34px",
                    color: "#555",
                }}
            >
                Hotel Booking is a modern React application that helps users
                discover luxury, business and budget hotels across India.
                Users can search hotels, filter by city and rating, sort by
                price, save favorites, view hotel details and experience a
                clean, responsive interface inspired by modern booking
                platforms.
            </p>

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "25px",
                    flexWrap: "wrap",
                    marginTop: "50px",
                }}
            >
                <div
                    style={{
                        width: "220px",
                        padding: "25px",
                        borderRadius: "15px",
                        boxShadow: "0 6px 20px rgba(0,0,0,.12)",
                    }}
                >
                    <h2>🏨</h2>
                    <h3>100+ Hotels</h3>
                </div>

                <div
                    style={{
                        width: "220px",
                        padding: "25px",
                        borderRadius: "15px",
                        boxShadow: "0 6px 20px rgba(0,0,0,.12)",
                    }}
                >
                    <h2>😊</h2>
                    <h3>Happy Users</h3>
                </div>

                <div
                    style={{
                        width: "220px",
                        padding: "25px",
                        borderRadius: "15px",
                        boxShadow: "0 6px 20px rgba(0,0,0,.12)",
                    }}
                >
                    <h2>⭐</h2>
                    <h3>Top Rated</h3>
                </div>
            </div>
        </div>
    );
}

export default About;