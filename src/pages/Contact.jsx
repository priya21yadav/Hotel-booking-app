function Contact() {
    return (
        <div style={{ padding: "40px" }}>
            <h1>Contact Us</h1>

            <br />

            <input
                type="text"
                placeholder="Your Name"
                style={{ width: "300px", padding: "10px" }}
            />

            <br /><br />

            <input
                type="email"
                placeholder="Your Email"
                style={{ width: "300px", padding: "10px" }}
            />

            <br /><br />

            <textarea
                rows="5"
                placeholder="Message"
                style={{ width: "300px", padding: "10px" }}
            ></textarea>

            <br /><br />

            <button
                style={{
                    padding: "12px 25px",
                    cursor: "pointer",
                }}
            >
                Send Message
            </button>
        </div>
    );
}

export default Contact;