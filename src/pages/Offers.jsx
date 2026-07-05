import { useNavigate } from "react-router-dom";

const OFFERS = [
  {
    code: "FIRSTSTAY",
    title: "20% off your first booking",
    detail: "New to TripNest? Get 20% off, up to ₹1,500, on your first stay.",
    color: "bg-primary",
  },
  {
    code: "WEEKEND10",
    title: "10% off weekend getaways",
    detail: "Book Friday–Sunday stays and save 10% automatically at checkout.",
    color: "bg-secondary",
  },
  {
    code: "GOA500",
    title: "Flat ₹500 off in Goa",
    detail: "Valid on any Goa property above ₹5,000 per night.",
    color: "bg-teal-600",
  },
  {
    code: "RATED5",
    title: "Free breakfast on 4.5★+ stays",
    detail: "Book a top-rated hotel and complimentary breakfast is on us.",
    color: "bg-amber-500",
  },
];

export default function Offers() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center gap-2 mb-2">
        <h1 className="font-display font-bold text-2xl md:text-3xl text-ink">Offers</h1>
        <span className="bg-accent text-ink text-xs font-bold px-2 py-1 rounded-full">NEW</span>
      </div>
      <p className="text-muted text-sm mb-8 max-w-xl">
        Demo offers for this project — codes are illustrative and aren't wired
        up to real checkout logic.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {OFFERS.map((o) => (
          <div
            key={o.code}
            className="bg-white rounded-xl shadow-sm p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display font-semibold text-ink">{o.title}</h3>
              </div>
              <p className="text-muted text-sm mt-2">{o.detail}</p>
            </div>

            <div className="flex items-center justify-between mt-5">
              <span
                className={`${o.color} text-white text-xs font-bold px-3 py-1.5 rounded-lg tracking-wide`}
              >
                {o.code}
              </span>
              <button
                onClick={() => navigate("/hotels")}
                className="text-secondary text-sm font-semibold hover:underline"
              >
                Browse hotels &rarr;
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
