import { useState } from "react";
import { BrowserRouter, Routes, Route, Link, NavLink, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import HotelDetail from "./pages/HotelDetail";
import Explore from "./pages/Explore";
import Offers from "./pages/Offers";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? "text-primary" : "text-ink/70 hover:text-primary"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
      isActive ? "bg-primary/10 text-primary" : "text-ink/80 hover:bg-surface"
    }`;

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    navigate("/");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-1.5" onClick={closeMenu}>
          <span className="text-2xl font-display font-extrabold text-primary">Trip</span>
          <span className="text-2xl font-display font-extrabold text-ink">Nest</span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/hotels" className={linkClass}>Hotels</NavLink>
          <NavLink to="/explore" className={linkClass}>Explore</NavLink>
          <NavLink to="/offers" className={({ isActive }) =>
            `text-sm font-medium transition-colors flex items-center gap-1.5 ${
              isActive ? "text-primary" : "text-ink/70 hover:text-primary"
            }`
          }>
            Offers
            <span className="bg-accent text-ink text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
              NEW
            </span>
          </NavLink>
          {user && <NavLink to="/profile" className={linkClass}>Profile</NavLink>}
        </nav>

        <div className="flex items-center gap-3">
          {/* AUTH BUTTON (always visible) */}
          <div className="hidden sm:block">
            {user ? (
              <button
                onClick={handleLogout}
                className="text-sm font-semibold px-4 py-2 rounded-full border border-ink/15 text-ink hover:bg-surface transition-colors"
              >
                Log out
              </button>
            ) : (
              <Link
                to="/login"
                className="text-sm font-semibold px-5 py-2 rounded-full bg-primary text-white hover:bg-primaryDark transition-colors"
              >
                Log in
              </Link>
            )}
          </div>

          {/* HAMBURGER (mobile only) */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface text-ink"
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN PANEL */}
      {menuOpen && (
        <div className="md:hidden border-t border-ink/10 bg-white px-2 py-2">
          <NavLink to="/" className={mobileLinkClass} onClick={closeMenu}>Home</NavLink>
          <NavLink to="/hotels" className={mobileLinkClass} onClick={closeMenu}>Hotels</NavLink>
          <NavLink to="/explore" className={mobileLinkClass} onClick={closeMenu}>Explore</NavLink>
          <NavLink to="/offers" className={mobileLinkClass} onClick={closeMenu}>
            <span className="flex items-center gap-1.5">
              Offers
              <span className="bg-accent text-ink text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                NEW
              </span>
            </span>
          </NavLink>
          {user && (
            <NavLink to="/profile" className={mobileLinkClass} onClick={closeMenu}>
              Profile
            </NavLink>
          )}

          <div className="px-4 pt-2 pb-1 sm:hidden">
            {user ? (
              <button
                onClick={handleLogout}
                className="w-full text-sm font-semibold px-4 py-2.5 rounded-full border border-ink/15 text-ink hover:bg-surface transition-colors"
              >
                Log out
              </button>
            ) : (
              <Link
                to="/login"
                onClick={closeMenu}
                className="block text-center w-full text-sm font-semibold px-4 py-2.5 rounded-full bg-primary text-white hover:bg-primaryDark transition-colors"
              >
                Log in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-white/70 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <span className="text-xl font-display font-extrabold text-white">Trip</span>
            <span className="text-xl font-display font-extrabold text-primary">Nest</span>
          </div>
          <p className="text-sm max-w-xs">
            Find and book stays across India — from beach shacks to city high-rises.
          </p>
        </div>
        <div className="text-sm">
          <p>Frontend project — demo data via demohotelsapi.</p>
          <p className="mt-1">&copy; {new Date().getFullYear()} TripNest. For learning purposes.</p>
        </div>
      </div>
    </footer>
  );
}

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/hotels/:id" element={<HotelDetail />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  );
}
