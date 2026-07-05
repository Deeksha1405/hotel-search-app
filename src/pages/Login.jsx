import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { loginWithGoogle, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const from = location.state?.from || "/";

  if (user) {
    navigate(from, { replace: true });
    return null;
  }

  const handleGoogleLogin = async () => {
    setError(null);
    setBusy(true);
    try {
      await loginWithGoogle();
      navigate(from, { replace: true });
    } catch (err) {
      setError("Sign-in failed. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-sm p-8 text-center">
        <div className="flex items-center justify-center gap-1.5 mb-2">
          <span className="text-2xl font-display font-extrabold text-primary">Trip</span>
          <span className="text-2xl font-display font-extrabold text-ink">Nest</span>
        </div>
        <h1 className="font-display font-bold text-xl text-ink mt-4">Welcome back</h1>
        <p className="text-muted text-sm mt-1 mb-6">
          Sign in to save trips and manage your bookings.
        </p>

        <button
          onClick={handleGoogleLogin}
          disabled={busy}
          className="w-full flex items-center justify-center gap-3 border border-ink/15 rounded-xl py-3 font-semibold text-ink hover:bg-surface transition-colors disabled:opacity-60"
        >
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.1 8 3l5.7-5.7C34.6 6 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.4-.4-3.5z"/>
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.9 18.9 13 24 13c3.1 0 5.9 1.1 8 3l5.7-5.7C34.6 6 29.6 4 24 4 16 4 9.1 8.6 6.3 14.7z"/>
            <path fill="#4CAF50" d="M24 44c5.5 0 10.4-1.8 14-5.1l-6.5-5.4C29.6 35.4 26.9 36 24 36c-5.3 0-9.7-3.4-11.3-8l-6.6 5.1C9 39.4 15.9 44 24 44z"/>
            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4.1 5.5l6.5 5.4C41.5 35.9 44 30.5 44 24c0-1.2-.1-2.4-.4-3.5z"/>
          </svg>
          {busy ? "Signing in..." : "Continue with Google"}
        </button>

        {error && <p className="text-primary text-sm mt-3">{error}</p>}

        <p className="text-xs text-muted mt-6">
          You can still{" "}
          <Link to="/hotels" className="text-secondary font-semibold hover:underline">
            browse hotels
          </Link>{" "}
          without signing in.
        </p>
      </div>
    </div>
  );
}
