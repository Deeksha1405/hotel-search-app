import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 text-center">
      <div>
        <p className="text-5xl mb-3">🧭</p>
        <h1 className="font-display font-bold text-2xl text-ink">Lost your way?</h1>
        <p className="text-muted mt-1 mb-6">We couldn't find the page you're looking for.</p>
        <Link
          to="/"
          className="inline-block bg-primary hover:bg-primaryDark text-white font-semibold px-6 py-2.5 rounded-full transition-colors"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
