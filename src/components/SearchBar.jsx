function SearchBar({
    search,
    setSearch,
    city,
    setCity,
    rating,
    setRating,
    sort,
    setSort,
}) {
    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "15px",
                flexWrap: "wrap",
                padding: "20px",
                width: "100%",
            }}
        >
            <input
                type="text"
                placeholder="🔍 Search Hotels..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    flex: "1",
                    minWidth: "250px",
                    maxWidth: "350px",
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    fontSize: "16px",
                }}
            />

            <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                style={{
                    flex: "1",
                    minWidth: "180px",
                    maxWidth: "220px",
                    padding: "12px",
                    borderRadius: "8px",
                }}
            >
                <option value="">📍 All Cities</option>
                <option value="Delhi">Delhi</option>
                <option value="Noida">Noida</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Pune">Pune</option>
                <option value="Jaipur">Jaipur</option>
            </select>

            <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                style={{
                    flex: "1",
                    minWidth: "180px",
                    maxWidth: "220px",
                    padding: "12px",
                    borderRadius: "8px",
                }}
            >
                <option value="">⭐ All Ratings</option>
                <option value="4">⭐ 4+ Rating</option>
                <option value="4.5">⭐ 4.5+ Rating</option>
            </select>

            <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                style={{
                    flex: "1",
                    minWidth: "180px",
                    maxWidth: "220px",
                    padding: "12px",
                    borderRadius: "8px",
                }}
            >
                <option value="">💰 Sort Price</option>
                <option value="low">Low → High</option>
                <option value="high">High → Low</option>
            </select>
        </div>
    );
}

export default SearchBar;