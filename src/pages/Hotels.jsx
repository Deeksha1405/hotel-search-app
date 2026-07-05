import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { fetchHotels } from "../api/hotelApi";

const PAGE_SIZE = 9;

export default function Hotels() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [hotels, setHotels] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const search = searchParams.get("search") || "";
  const location = searchParams.get("location") || "";
  const maxPrice = searchParams.get("max_price") || "";
  const minRating = searchParams.get("min_rating") || "";
  const orderBy = searchParams.get("order_by") || "-rating";
  const page = Number(searchParams.get("page") || 1);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchHotels({
      search,
      location,
      max_price: maxPrice,
      min_rating: minRating,
      order_by: orderBy,
      limit: PAGE_SIZE,
      skip: (page - 1) * PAGE_SIZE,
    })
      .then((res) => {
        setHotels(res.data || []);
        setTotal(res.count ?? res.returned ?? 0);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [search, location, maxPrice, minRating, orderBy, page]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.set("page", "1");
    setSearchParams(next);
  };

  const goToPage = (p) => {
    const next = new URLSearchParams(searchParams);
    next.set("page", String(p));
    setSearchParams(next);
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="font-display font-bold text-2xl text-ink mb-1">
        {location ? `Hotels in ${location}` : "All Hotels"}
      </h1>
      <p className="text-muted text-sm mb-6">{total} properties found</p>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* FILTER SIDEBAR */}
        <aside className="lg:w-64 flex-shrink-0 bg-white rounded-xl shadow-sm p-5 h-fit">
          <h2 className="font-display font-semibold text-ink mb-4">Filters</h2>

          <div className="mb-5">
            <label className="text-sm font-medium text-ink block mb-1.5">Search</label>
            <input
              type="text"
              defaultValue={search}
              onKeyDown={(e) => e.key === "Enter" && updateParam("search", e.target.value)}
              onBlur={(e) => updateParam("search", e.target.value)}
              placeholder="Name or city"
              className="w-full border border-ink/15 rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="mb-5">
            <label className="text-sm font-medium text-ink block mb-1.5">City</label>
            <input
              type="text"
              defaultValue={location}
              onKeyDown={(e) => e.key === "Enter" && updateParam("location", e.target.value)}
              onBlur={(e) => updateParam("location", e.target.value)}
              placeholder="e.g. Jaipur"
              className="w-full border border-ink/15 rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="mb-5">
            <label className="text-sm font-medium text-ink block mb-1.5">
              Max price: {maxPrice ? `₹${Number(maxPrice).toLocaleString("en-IN")}` : "Any"}
            </label>
            <input
              type="range"
              min="1000"
              max="20000"
              step="500"
              defaultValue={maxPrice || 20000}
              onMouseUp={(e) => updateParam("max_price", e.target.value)}
              onTouchEnd={(e) => updateParam("max_price", e.target.value)}
              className="w-full accent-primary"
            />
          </div>

          <div className="mb-2">
            <label className="text-sm font-medium text-ink block mb-1.5">Minimum rating</label>
            <div className="flex gap-2 flex-wrap">
              {[0, 3, 3.5, 4, 4.5].map((r) => (
                <button
                  key={r}
                  onClick={() => updateParam("min_rating", r ? String(r) : "")}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
                    minRating === String(r) || (r === 0 && !minRating)
                      ? "bg-primary text-white border-primary"
                      : "border-ink/15 text-ink hover:border-primary"
                  }`}
                >
                  {r === 0 ? "Any" : `${r}+`}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* RESULTS */}
        <div className="flex-1">
          <div className="flex justify-end mb-4">
            <select
              value={orderBy}
              onChange={(e) => updateParam("order_by", e.target.value)}
              className="border border-ink/15 rounded-lg px-3 py-2 text-sm outline-none bg-white"
            >
              <option value="-rating">Rating: High to Low</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
            </select>
          </div>

          {error && (
            <div className="bg-white rounded-xl p-8 text-center">
              <p className="text-primary font-semibold mb-1">Something went wrong</p>
              <p className="text-muted text-sm">{error}</p>
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-56 rounded-xl bg-white animate-pulse" />
              ))}
            </div>
          ) : hotels.length === 0 ? (
            <div className="bg-white rounded-xl p-10 text-center">
              <p className="text-2xl mb-2">🏨</p>
              <p className="font-semibold text-ink">No hotels match your filters</p>
              <p className="text-muted text-sm mt-1">Try widening your price range or clearing filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {hotels.map((hotel) => (
                <Link
                  key={hotel.id}
                  to={`/hotels/${hotel.id}`}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col sm:flex-row group"
                >
                  <div className="relative sm:w-40 h-40 flex-shrink-0 overflow-hidden">
                    <img
                      src={hotel.thumbnail}
                      alt={hotel.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2 right-2 bg-accent text-ink font-bold text-xs px-2 py-0.5 rounded-full shadow">
                      ★ {hotel.rating}
                    </span>
                  </div>
                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="font-display font-semibold text-ink">{hotel.name}</h3>
                      <p className="text-muted text-sm">{hotel.location}</p>
                    </div>
                    <p className="font-semibold text-ink mt-2">
                      ₹{Number(hotel.price).toLocaleString("en-IN")}{" "}
                      <span className="text-muted text-xs font-normal">/ night</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* PAGINATION */}
          {!loading && totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button
                disabled={page <= 1}
                onClick={() => goToPage(page - 1)}
                className="px-3 py-2 rounded-lg border border-ink/15 text-sm disabled:opacity-40 hover:bg-white"
              >
                &larr; Prev
              </button>
              <span className="text-sm text-muted px-2">
                Page {page} of {totalPages}
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => goToPage(page + 1)}
                className="px-3 py-2 rounded-lg border border-ink/15 text-sm disabled:opacity-40 hover:bg-white"
              >
                Next &rarr;
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
