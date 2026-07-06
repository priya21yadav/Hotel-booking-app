function Hero() {
    return (
        <div
            style={{
                minHeight: "70vh",
                background:
                    "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
                textAlign: "center",
                color: "white",
                padding: "20px",
            }}
        >
            <h1
                style={{
                    width: "100%",
                    maxWidth: "700px",
                    fontSize: "clamp(28px, 8vw, 54px)",
                    lineHeight: "1.2",
                    marginBottom: "15px",
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                }}
            >
                Find Your
                <br />
                Dream Hotel
            </h1>

            <p
                style={{
                    width: "100%",
                    maxWidth: "600px",
                    fontSize: "clamp(15px, 4vw, 22px)",
                    lineHeight: "1.6",
                    marginBottom: "30px",
                }}
            >
                Discover Luxury • Budget • Family • Business Hotels Across India
            </p>

            <button
                onClick={() =>
                    window.scrollTo({
                        top: 550,
                        behavior: "smooth",
                    })
                }
                style={{
                    padding: "14px 30px",
                    border: "none",
                    borderRadius: "10px",
                    background: "#2563eb",
                    color: "white",
                    fontSize: "18px",
                    fontWeight: "600",
                    cursor: "pointer",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
                }}
            >
                Explore Hotels →
            </button>
        </div>
    );
}

export default Hero;