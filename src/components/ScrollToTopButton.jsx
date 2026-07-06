import { useEffect, useState } from "react";

function ScrollToTopButton() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShow(window.scrollY > 300);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (!show) return null;

    return (
        <button
            onClick={() =>
                window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                })
            }
            style={{
                position: "fixed",
                bottom: "25px",
                right: "25px",
                width: "55px",
                height: "55px",
                borderRadius: "50%",
                border: "none",
                background: "#2563eb",
                color: "white",
                fontSize: "24px",
                cursor: "pointer",
                boxShadow: "0 5px 15px rgba(0,0,0,.3)",
                zIndex: 999,
            }}
        >
            ↑
        </button>
    );
}

export default ScrollToTopButton;