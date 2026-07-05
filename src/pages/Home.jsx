import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { fetchHotels } from "../api/hotelApi";

const DESTINATIONS = [
  { name: "Jaipur", img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400&q=80" },
  { name: "Goa", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&q=80" },
  { name: "Mumbai", img: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=400&q=80" },
  { name: "Delhi", img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&q=80" },
  { name: "Pune", img: "https://images.unsplash.com/photo-1580889240911-e5ec9f3b9f0b?w=400&q=80" },
  { name: "Udaipur", img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&q=80" },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHotels({ order_by: "-rating", limit: 6 })
      .then((res) => setFeatured(res.data || []))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(query ? `/hotels?search=${encodeURIComponent(query)}` : "/hotels");
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-primary to-primaryDark overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 pt-14 pb-24 relative z-10">
          <h1 className="text-white font-display font-extrabold text-3xl md:text-5xl leading-tight max-w-xl">
            Stays that feel like a story worth telling.
          </h1>
          <p className="text-white/85 mt-3 max-w-md text-sm md:text-base">
            Search 500+ hotels across India's most-loved cities and coastlines.
          </p>
        </div>

        {/* Search card overlapping hero */}
        <form
          onSubmit={handleSearch}
          className="relative z-20 max-w-4xl mx-auto -mt-14 mb-10 bg-white rounded-2xl shadow-xl px-4 md:px-6 py-4 flex flex-col md:flex-row gap-3 items-stretch"
        >
          <div className="flex-1 flex items-center gap-2 border md:border-none border-ink/10 rounded-xl px-3 py-2 md:py-0">
            <span className="text-primary text-lg">📍</span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by hotel name or city (e.g. Jaipur)"
              className="w-full outline-none text-sm md:text-base bg-transparent"
            />
          </div>
          <button
            type="submit"
            className="bg-primary hover:bg-primaryDark text-white font-semibold px-8 py-3 rounded-xl transition-colors"
          >
            Search Hotels
          </button>
        </form>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="max-w-6xl mx-auto px-4 mt-4">
        <h2 className="font-display font-bold text-xl text-ink mb-4">Popular destinations</h2>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {DESTINATIONS.map((d) => (
            <button
              key={d.name}
              onClick={() => navigate(`/hotels?location=${encodeURIComponent(d.name)}`)}
              className="relative flex-shrink-0 w-36 h-44 rounded-xl overflow-hidden group shadow-sm"
            >
              <img
                src={d.img}
                alt={d.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute bottom-3 left-0 right-0 text-white font-semibold text-sm">
                {d.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED HOTELS */}
      <section className="max-w-6xl mx-auto px-4 mt-12 mb-16">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-xl text-ink">Top rated stays</h2>
          <Link to="/hotels" className="text-secondary text-sm font-semibold hover:underline">
            View all &rarr;
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-64 rounded-xl bg-white animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((hotel) => (
              <Link
                key={hotel.id}
                to={`/hotels/${hotel.id}`}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={hotel.thumbnail}
                    alt={hotel.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 right-3 bg-accent text-ink font-bold text-xs px-2 py-1 rounded-full shadow">
                    ★ {hotel.rating}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-display font-semibold text-ink truncate">{hotel.name}</h3>
                  <p className="text-muted text-sm mt-0.5">{hotel.location}</p>
                  <p className="font-semibold text-ink mt-2">
                    ₹{Number(hotel.price).toLocaleString("en-IN")}{" "}
                    <span className="text-muted text-xs font-normal">/ night</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
