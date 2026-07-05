import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center bg-white rounded-2xl shadow-sm p-10 max-w-sm">
          <p className="text-2xl mb-2">🔒</p>
          <h1 className="font-display font-bold text-xl text-ink">You're not signed in</h1>
          <p className="text-muted text-sm mt-1 mb-5">
            Sign in with Google to view your profile.
          </p>
          <Link
            to="/login"
            state={{ from: "/profile" }}
            className="inline-block bg-primary hover:bg-primaryDark text-white font-semibold px-6 py-2.5 rounded-full transition-colors"
          >
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <div className="flex items-center gap-4">
          <img
            src={user.photoURL || "https://api.dicebear.com/7.x/initials/svg?seed=" + user.displayName}
            alt={user.displayName}
            className="w-20 h-20 rounded-full object-cover border-4 border-surface"
          />
          <div>
            <h1 className="font-display font-bold text-xl text-ink">{user.displayName}</h1>
            <p className="text-muted text-sm">{user.email}</p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="bg-surface rounded-xl p-4">
            <p className="text-muted text-xs">Account</p>
            <p className="font-semibold text-ink mt-1">Google</p>
          </div>
          <div className="bg-surface rounded-xl p-4">
            <p className="text-muted text-xs">Saved trips</p>
            <p className="font-semibold text-ink mt-1">0</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="mt-8 w-full border border-ink/15 text-ink font-semibold py-3 rounded-xl hover:bg-surface transition-colors"
        >
          Log out
        </button>
      </div>
    </div>
  );
}
