function Loading() {
    return (
        <div
            style={{
                height: "60vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
            }}
        >
            <div
                style={{
                    width: "60px",
                    height: "60px",
                    border: "6px solid #e5e7eb",
                    borderTop: "6px solid #2563eb",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite",
                }}
            ></div>

            <h2 style={{ marginTop: "20px" }}>
                Loading Hotels...
            </h2>
        </div>
    );
}

export default Loading;