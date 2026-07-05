import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { fetchHotelById } from "../api/hotelApi";
import { useAuth } from "../context/AuthContext";

export default function HotelDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchHotelById(id)
      .then((data) => {
        setHotel(data);
        setActivePhoto(0);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleReserve = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    alert("This is a demo project — booking isn't wired up to a real backend yet.");
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="h-80 rounded-xl bg-white animate-pulse mb-6" />
        <div className="h-6 w-1/3 bg-white animate-pulse rounded mb-3" />
        <div className="h-4 w-1/4 bg-white animate-pulse rounded" />
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <p className="text-2xl mb-2">🧳</p>
        <p className="font-semibold text-ink">We couldn't find that hotel</p>
        <p className="text-muted text-sm mt-1 mb-4">{error}</p>
        <Link to="/hotels" className="text-secondary font-semibold hover:underline">
          &larr; Back to all hotels
        </Link>
      </div>
    );
  }

  const photos = hotel.photos?.length ? hotel.photos : [hotel.thumbnail];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link to="/hotels" className="text-secondary text-sm font-semibold hover:underline">
        &larr; Back to results
      </Link>

      {/* GALLERY */}
      <div className="mt-4">
        <div className="h-72 md:h-96 rounded-xl overflow-hidden">
          <img
            src={photos[activePhoto]}
            alt={hotel.name}
            className="w-full h-full object-cover"
          />
        </div>
        {photos.length > 1 && (
          <div className="flex gap-2 mt-2 overflow-x-auto no-scrollbar">
            {photos.map((p, i) => (
              <button
                key={i}
                onClick={() => setActivePhoto(i)}
                className={`w-20 h-16 flex-shrink-0 rounded-lg overflow-hidden border-2 ${
                  i === activePhoto ? "border-primary" : "border-transparent"
                }`}
              >
                <img src={p} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* INFO */}
      <div className="mt-8 flex flex-col md:flex-row gap-8">
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="font-display font-bold text-2xl text-ink">{hotel.name}</h1>
              <p className="text-muted mt-1">📍 {hotel.location}</p>
            </div>
            <span className="bg-accent text-ink font-bold text-sm px-3 py-1.5 rounded-full shadow flex-shrink-0">
              ★ {hotel.rating}
            </span>
          </div>

          <p className="text-ink/80 mt-6 leading-relaxed">{hotel.description}</p>
        </div>

        {/* BOOKING CARD */}
        <aside className="md:w-72 flex-shrink-0 bg-white rounded-xl shadow-sm p-5 h-fit sticky top-20">
          <p className="text-2xl font-display font-bold text-ink">
            ₹{Number(hotel.price).toLocaleString("en-IN")}
          </p>
          <p className="text-muted text-sm mb-4">per night, taxes included</p>
          <button
            onClick={handleReserve}
            className="w-full bg-primary hover:bg-primaryDark text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Reserve now
          </button>
          {!user && (
            <p className="text-xs text-muted text-center mt-2">
              You'll need to sign in to complete a reservation.
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
