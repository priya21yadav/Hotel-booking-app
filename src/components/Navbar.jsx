import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa";

function Navbar({ darkMode, setDarkMode }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [mobile, setMobile] = useState(window.innerWidth < 768);

    const location = useLocation();

    useEffect(() => {
        const resize = () => {
            setMobile(window.innerWidth < 768);

            if (window.innerWidth >= 768) {
                setMenuOpen(false);
            }
        };

        window.addEventListener("resize", resize);

        return () => window.removeEventListener("resize", resize);
    }, []);

    const linkStyle = (path) => ({
        color: location.pathname === path ? "#fde047" : "white",
        textDecoration: "none",
        fontSize: "17px",
        fontWeight: "600",
        transition: "0.3s",
    });

    return (
        <nav
            style={{
                background: darkMode
                    ? "linear-gradient(90deg,#111827,#1f2937)"
                    : "linear-gradient(90deg,#2563eb,#1d4ed8)",
                color: "white",
                padding: "15px 25px",
                position: "sticky",
                top: 0,
                zIndex: 1000,
                boxShadow: "0 4px 15px rgba(0,0,0,.2)",
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Link
                    to="/"
                    style={{
                        color: "white",
                        textDecoration: "none",
                    }}
                >
                    <h2>🏨 Hotel Booking</h2>
                </Link>

                {!mobile && (
                    <div
                        style={{
                            display: "flex",
                            gap: "30px",
                            alignItems: "center",
                        }}
                    >
                        <Link to="/" style={linkStyle("/")}>
                            Home
                        </Link>

                        <Link to="/about" style={linkStyle("/about")}>
                            About
                        </Link>

                        <Link to="/contact" style={linkStyle("/contact")}>
                            Contact
                        </Link>

                        <Link to="/favorites" style={linkStyle("/favorites")}>
                            ❤️ Favorites
                        </Link>
                    </div>
                )}

                <div
                    style={{
                        display: "flex",
                        gap: "15px",
                        alignItems: "center",
                    }}
                >
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        style={{
                            width: "42px",
                            height: "42px",
                            borderRadius: "50%",
                            border: "none",
                            cursor: "pointer",
                            background: "white",
                            boxShadow: "0 3px 10px rgba(0,0,0,.2)",
                        }}
                    >
                        {darkMode ? <FaSun color="#f59e0b" /> : <FaMoon />}
                    </button>

                    {mobile && (
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            style={{
                                border: "none",
                                background: "transparent",
                                color: "white",
                                fontSize: "26px",
                                cursor: "pointer",
                            }}
                        >
                            {menuOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    )}
                </div>
            </div>

            {mobile && menuOpen && (
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "18px",
                        marginTop: "20px",
                    }}
                >
                    <Link to="/" style={linkStyle("/")}>
                        Home
                    </Link>

                    <Link to="/about" style={linkStyle("/about")}>
                        About
                    </Link>

                    <Link to="/contact" style={linkStyle("/contact")}>
                        Contact
                    </Link>

                    <Link to="/favorites" style={linkStyle("/favorites")}>
                        ❤️ Favorites
                    </Link>
                </div>
            )}
        </nav>
    );
}

export default Navbar;