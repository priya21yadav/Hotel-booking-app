import {
  FaFacebook,
  FaInstagram,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      style={{
        marginTop: "60px",
        background: "#0f172a",
        color: "white",
        padding: "50px 20px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "35px",
        }}
      >
        <div>
          <h2>🏨 Hotel Booking</h2>

          <p
            style={{
              marginTop: "15px",
              lineHeight: "28px",
              color: "#d1d5db",
            }}
          >
            Discover the best hotels across India with
            modern search, filtering, favorites and booking
            experience.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>

          <p style={{ marginTop: "15px" }}>🏠 Home</p>
          <p>ℹ About</p>
          <p>📞 Contact</p>
          <p>❤️ Favorites</p>
        </div>

        <div>
          <h3>Contact</h3>

          <p style={{ marginTop: "15px" }}>
            <FaPhone /> +91 9876543210
          </p>

          <p style={{ marginTop: "12px" }}>
            <FaEnvelope /> support@hotelbooking.com
          </p>

          <p style={{ marginTop: "12px" }}>
            <FaMapMarkerAlt /> New Delhi, India
          </p>
        </div>

        <div>
          <h3>Follow Us</h3>

          <div
            style={{
              display: "flex",
              gap: "20px",
              fontSize: "28px",
              marginTop: "20px",
              cursor: "pointer",
            }}
          >
            <FaFacebook />
            <FaInstagram />
            <FaGithub />
          </div>
        </div>
      </div>

      <hr
        style={{
          margin: "35px 0 20px",
          borderColor: "#334155",
        }}
      />

      <p
        style={{
          textAlign: "center",
          color: "#cbd5e1",
        }}
      >
        © 2026 Hotel Booking App | Built with React ❤️
      </p>
    </footer>
  );
}

export default Footer;