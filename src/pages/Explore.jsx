import { useNavigate } from "react-router-dom";

const DESTINATIONS = [
  {
    name: "Jaipur",
    tag: "Heritage & forts",
    img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&q=80",
  },
  {
    name: "Goa",
    tag: "Beaches & nightlife",
    img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80",
  },
  {
    name: "Mumbai",
    tag: "City & culture",
    img: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=600&q=80",
  },
  {
    name: "Delhi",
    tag: "History & food",
    img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80",
  },
  {
    name: "Pune",
    tag: "Weekend getaways",
    img: "https://images.unsplash.com/photo-1580889240911-e5ec9f3b9f0b?w=600&q=80",
  },
  {
    name: "Udaipur",
    tag: "Lakes & palaces",
    img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=80",
  },
  {
    name: "Jodhpur",
    tag: "The Blue City",
    img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=80",
  },
  {
    name: "Bengaluru",
    tag: "Tech & cafes",
    img: "https://images.unsplash.com/photo-1600100397608-f34528bc5f9b?w=600&q=80",
  },
];

export default function Explore() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-display font-bold text-2xl md:text-3xl text-ink mb-2">
        Explore destinations
      </h1>
      <p className="text-muted text-sm mb-8 max-w-xl">
        Pick a city to see hotels, average nightly prices, and what each place
        is known for.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {DESTINATIONS.map((d) => (
          <button
            key={d.name}
            onClick={() => navigate(`/hotels?location=${encodeURIComponent(d.name)}`)}
            className="relative h-56 rounded-xl overflow-hidden group shadow-sm text-left"
          >
            <img
              src={d.img}
              alt={d.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white font-display font-semibold text-lg">{d.name}</p>
              <p className="text-white/80 text-xs mt-0.5">{d.tag}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
