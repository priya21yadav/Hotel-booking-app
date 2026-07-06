function BookingModal({ hotel, onClose }) {
    if (!hotel) return null;

    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,.6)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 9999,
            }}
        >
            <div
                style={{
                    background: "white",
                    padding: "25px",
                    borderRadius: "12px",
                    width: "90%",
                    maxWidth: "420px",
                }}
            >
                <h2>Book {hotel.name}</h2>

                <input
                    type="text"
                    placeholder="Your Name"
                    style={{
                        width: "100%",
                        padding: "10px",
                        margin: "10px 0",
                    }}
                />

                <input
                    type="email"
                    placeholder="Email"
                    style={{
                        width: "100%",
                        padding: "10px",
                        margin: "10px 0",
                    }}
                />

                <input
                    type="date"
                    style={{
                        width: "100%",
                        padding: "10px",
                        margin: "10px 0",
                    }}
                />

                <button
                    onClick={() => {
                        alert("Booking Successful 🎉");
                        onClose();
                    }}
                    style={{
                        width: "100%",
                        padding: "12px",
                        background: "#2563eb",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                        marginTop: "10px",
                    }}
                >
                    Confirm Booking
                </button>

                <button
                    onClick={onClose}
                    style={{
                        width: "100%",
                        padding: "12px",
                        marginTop: "10px",
                        background: "red",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                    }}
                >
                    Cancel
                </button>
            </div>
        </div>
    );
}

export default BookingModal;